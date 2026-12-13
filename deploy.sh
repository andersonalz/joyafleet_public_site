#!/usr/bin/env bash
set -Eeuo pipefail

fail() { printf '%s\n' "$*" >&2; exit 1; }

if [[ $# == 1 && ( $1 == --help || $1 == -h ) ]]; then
  printf '%s\n' 'Usage: deploy.sh' 'See deploy.md for server configuration and first deployment.'
  exit 0
fi
[[ $# == 0 ]] || fail 'Usage: deploy.sh'

root_dir=${DEPLOY_ROOT_DIR:-/srv/joyafleet}
state_dir=${DEPLOY_STATE_DIR:-$root_dir/.compose-deploy}
env_file=${DEPLOY_ENV_FILE:-/etc/joyafleet/compose.env}
frontend_repository=${DEPLOY_FRONTEND_REPOSITORY:-https://github.com/andersonalz/joyafleet_public_site.git}
backend_repository=${DEPLOY_BACKEND_REPOSITORY:-https://github.com/andersonalz/joyafleet-backend.git}
frontend_branch=${DEPLOY_FRONTEND_BRANCH:-develop}
backend_branch=${DEPLOY_BACKEND_BRANCH:-main}
project=${DEPLOY_COMPOSE_PROJECT:-joyafleet}
legacy_service=${DEPLOY_LEGACY_SERVICE:-joyafleet-frontend.service}
public_url=${DEPLOY_CHECK_URL-https://joyafleet.com/}

for tool in git docker flock; do
  command -v "$tool" >/dev/null || fail "Missing tool: $tool"
done
if [[ -n $public_url ]]; then command -v curl >/dev/null || fail 'Missing tool: curl'; fi
[[ -r $env_file ]] || fail "Missing readable environment file: $env_file"
docker compose version >/dev/null
docker info --format '{{.ServerVersion}}' >/dev/null
mkdir -p "$state_dir"
state_dir=$(cd "$state_dir" && pwd -P)
exec 9>"$state_dir/deploy.lock"
flock -n 9 || fail 'Another deployment is running.'

restore_legacy=false
if command -v systemctl >/dev/null && systemctl is-active --quiet "$legacy_service"; then
  [[ ${DEPLOY_REPLACE_SYSTEMD:-0} == 1 ]] ||
    fail "The legacy service $legacy_service is active. Set DEPLOY_REPLACE_SYSTEMD=1 for the first cutover."
  restore_legacy=true
fi

update_checkout() {
  local directory=$1 repository=$2 branch=$3
  git check-ref-format --branch "$branch" >/dev/null
  if [[ ! -e $directory ]]; then
    GIT_TERMINAL_PROMPT=0 git clone --single-branch --branch "$branch" "$repository" "$directory"
    return
  fi
  [[ -d $directory/.git ]] || fail "Expected a checkout at $directory"
  [[ -z $(git -C "$directory" status --porcelain) ]] || fail "Checkout has local changes: $directory"
  [[ $(git -C "$directory" config --get remote.origin.url) == "$repository" ]] ||
    fail "Checkout has a different origin: $directory"
  [[ $(git -C "$directory" branch --show-current) == "$branch" ]] ||
    fail "Checkout is on a different branch: $directory"
  GIT_TERMINAL_PROMPT=0 git -C "$directory" fetch --no-tags origin "refs/heads/$branch"
  git -C "$directory" merge --ff-only FETCH_HEAD
  [[ $(git -C "$directory" rev-parse HEAD) == "$(git -C "$directory" rev-parse FETCH_HEAD)" ]] ||
    fail "Checkout differs from origin: $directory"
}

frontend="$root_dir/frontend"
backend="$root_dir/backend"
printf 'Frontend checkout %s\nBackend checkout  %s\n' "$frontend" "$backend"
update_checkout "$frontend" "$frontend_repository" "$frontend_branch"
update_checkout "$backend" "$backend_repository" "$backend_branch"
frontend_revision=$(git -C "$frontend" rev-parse HEAD)
backend_revision=$(git -C "$backend" rev-parse HEAD)
export JOYAFLEET_FRONTEND_TAG=$frontend_revision JOYAFLEET_BACKEND_TAG=$backend_revision

compose=(docker compose --project-name "$project" --env-file "$env_file"
  -f "$frontend/compose.yaml" -f "$frontend/compose.cms.yaml")
"${compose[@]}" config --quiet
"${compose[@]}" build --pull web api
"${compose[@]}" up -d --wait --wait-timeout 120 db
"${compose[@]}" run --rm --no-deps cms-init

# Free the existing Nginx upstream port only after the builds and migration.
if [[ $restore_legacy == true ]]; then systemctl stop "$legacy_service"; fi

start_services() {
  "${compose[@]}" up -d --no-deps --no-build --wait --wait-timeout 120 api web || return 1
  if [[ -n $public_url ]]; then
    curl --fail --location --silent --show-error --retry 5 --retry-connrefused --max-time 10 --output /dev/null "$public_url" || return 1
  fi
}

if ! start_services; then
  "${compose[@]}" logs --tail 60 api web >&2 || true
  if [[ $restore_legacy == true ]]; then
    "${compose[@]}" stop web || true
    systemctl start "$legacy_service" || fail "Could not restart $legacy_service"
  fi
  fail 'Deployment health check failed.'
fi

"${compose[@]}" ps
printf 'Frontend %s\nBackend  %s\n' "$JOYAFLEET_FRONTEND_TAG" "$JOYAFLEET_BACKEND_TAG"
if [[ $restore_legacy == true ]]; then
  printf 'Cutover complete. Disable %s before the next reboot.\n' "$legacy_service"
fi
