#!/usr/bin/env bash
set -Eeuo pipefail

site_dir=${DEPLOY_SITE_DIR:-/srv/joyafleet/joyafleet_public_site}
state_dir=${DEPLOY_STATE_DIR:-/srv/joyafleet/.deploy}
repository=${DEPLOY_REPOSITORY:-https://github.com/andersonalz/joyafleet_public_site.git}
branch=${DEPLOY_BRANCH:-develop}
service=${DEPLOY_SERVICE:-joyafleet-frontend.service}
local_url=${DEPLOY_LOCAL_URL:-http://127.0.0.1:3000/}
public_url=${DEPLOY_CHECK_URL-https://joyafleet.com/}

usage() {
  printf '%s\n' 'Usage: deploy.sh [deploy|rollback]' 'See deploy.md for configuration.'
}

fail() {
  printf '%s\n' "$*" >&2
  exit 1
}

action=${1:-deploy}
(( $# <= 1 )) || fail 'Expected at most one argument.'
case "$action" in
  -h|--help) usage; exit 0 ;;
  deploy|rollback) ;;
  *) usage >&2; exit 2 ;;
esac

for tool in systemctl flock curl; do
  command -v "$tool" >/dev/null || fail "Missing tool: $tool"
done

site_dir=$(cd "$site_dir" && pwd -P)
live="$site_dir/.next/standalone"
baseline="$site_dir/.next/.standalone-before-deploy"
mkdir -p "$state_dir/releases"
state_dir=$(cd "$state_dir" && pwd -P)
exec 9>"$state_dir/deploy.lock"
flock -n 9 || fail 'Another deployment is running.'

working_dir=$(systemctl show "$service" -p WorkingDirectory --value)
[[ "$working_dir" == "$live" ]] || fail "Unexpected WorkingDirectory: $working_dir"
[[ -s "$live/server.js" ]] || fail "Missing live server: $live/server.js"

current=$live
if [[ -L "$live" ]]; then current=$(readlink -f "$live"); fi

check_url() {
  local url=$1 status attempt
  for ((attempt=1; attempt<=15; attempt++)); do
    if status=$(curl --silent --max-time 4 --output /dev/null \
      --write-out '%{http_code}' "$url") && [[ "$status" == 200 ]]; then
      printf '%s returned HTTP %s\n' "$url" "$status"
      return 0
    fi
    if (( attempt < 15 )); then sleep 2; fi
  done
  printf 'Health check failed for %s (HTTP %s)\n' "$url" "${status:-000}" >&2
  return 1
}

point_live_at() {
  local target=$1 staging
  staging=$(mktemp -d "$site_dir/.next/.deploy-link.XXXXXXXX") || return
  if ! ln -s "$target" "$staging/standalone" ||
    ! mv -Tf "$staging/standalone" "$live"; then
    printf 'Could not activate %s. Staging directory: %s\n' "$target" "$staging" >&2
    return 1
  fi
  rmdir "$staging" || true
}

restart_and_check() {
  systemctl restart "$service" &&
    check_url "$local_url" &&
    systemctl is-active --quiet "$service"
}

if [[ "$action" == rollback ]]; then
  [[ -s "$state_dir/previous" ]] || fail 'No previous release is recorded.'
  IFS= read -r target < "$state_dir/previous"
  [[ -s "$target/server.js" ]] || fail "Previous release is missing: $target"
else
  for tool in /usr/bin/node npm git tar; do
    command -v "$tool" >/dev/null || fail "Missing tool: $tool"
  done
  [[ $(/usr/bin/node -p 'process.versions.node.split(".")[0]') == 22 ]] ||
    fail 'Expected Node.js 22 at /usr/bin/node.'
  [[ $(node -p 'process.execPath') -ef /usr/bin/node ]] ||
    fail 'Put the Node.js installation used by systemd first in PATH.'

  git check-ref-format --branch "$branch" >/dev/null
  git_dir="$state_dir/repository.git"
  if [[ ! -d "$git_dir" ]]; then git init --bare "$git_dir"; fi
  GIT_TERMINAL_PROMPT=0 git --git-dir="$git_dir" fetch --no-tags "$repository" "refs/heads/$branch"
  revision=$(git --git-dir="$git_dir" rev-parse 'FETCH_HEAD^{commit}')
  release=$(mktemp -d "$state_dir/releases/${revision:0:12}.XXXXXXXX")
  git --git-dir="$git_dir" archive "$revision" | tar -xf - -C "$release"
  printf '%s\n' "$revision" > "$release/.deploy-revision"
  for env_file in .env .env.local .env.production .env.production.local; do
    if [[ -f "$site_dir/$env_file" ]]; then
      install -m 600 "$site_dir/$env_file" "$release/$env_file"
    fi
  done
  printf 'Building %s from %s\n' "$revision" "$branch"
  (
    cd "$release"
    npm ci --include=dev
    npm run build
  )
  target="$release/.next/standalone"
  [[ -s "$target/server.js" && -d "$target/.next/static" && -d "$target/public" ]] ||
    fail 'The standalone build is incomplete.'
fi

if [[ "$target" == "$current" ]]; then
  fail "The requested release is already selected: $target"
fi

printf '%s\n' "$current" > "$state_dir/previous.new"
if [[ "$current" == "$live" ]]; then
  [[ ! -e "$baseline" && ! -L "$baseline" ]] || fail "Baseline already exists: $baseline"
  printf '%s\n' "$baseline" > "$state_dir/previous.new"
  mv -T "$live" "$baseline"
  current=$baseline
  if ! point_live_at "$target"; then
    mv -T "$baseline" "$live"
    fail 'Activation failed. The original directory was restored.'
  fi
else
  point_live_at "$target"
fi

if ! restart_and_check || { [[ -n "$public_url" ]] && ! check_url "$public_url"; }; then
  journalctl -u "$service" -n 40 --no-pager >&2 || true
  printf 'Restoring %s\n' "$current" >&2
  if ! point_live_at "$current" || ! restart_and_check; then
    fail "Automatic restore failed. Inspect $service and $live."
  fi
  fail 'Deployment failed. The prior release passed the local health check.'
fi

mv -Tf "$state_dir/previous.new" "$state_dir/previous"
printf 'Active release: %s\n' "$target"
