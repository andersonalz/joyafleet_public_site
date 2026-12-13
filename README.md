# Joya Fleet

The Next.js site serves English at the existing URLs and Persian under `/fa`. NestJS and PostgreSQL provide content management, media, and demo requests.

## Local development

Requirements: Node.js 22 and npm.

This repository contains the Next.js app, its standalone Compose configuration, and the frontend deployment script. For the optional combined Compose setup, check out the NestJS repository as `../backend`.

```bash
npm ci
npm run dev
```

The app is available at `http://localhost:3000`.

### Connect to the CMS

Follow the backend repository's setup instructions. In this repository, copy `.env.example` to `.env`, set `JOYAFLEET_BACKEND_URL=http://127.0.0.1:4000` and start Next.js. Open `/admin` to sign in and `/fa` to view the Persian site.

The page editor creates custom pages at `/pages/<slug>` in English and `/fa/pages/<slug>` in Persian. Use the same slug when creating a translation. Each language appears publicly and enters the sitemap after it is published.

## Run with Docker Compose

```bash
docker compose up --build -d
```

Then open `http://localhost:3000`. To stop the service:

```bash
docker compose down
```

`NEXT_PUBLIC_SITE_URL` is embedded in the client bundle during the image build. If the canonical URL is different, set it before building the image. `PORT` controls the host port only.

PowerShell example:

```powershell
$env:NEXT_PUBLIC_SITE_URL = "https://example.com"
$env:PORT = "8080"
docker compose up --build -d
```

## Run with Docker directly

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://joyafleet.com -t joyafleet-frontend .
docker run --rm -p 3000:3000 -e NEXT_PUBLIC_SITE_URL=https://joyafleet.com joyafleet-frontend
```

The production container runs the Next.js standalone server as an unprivileged user and exposes port `3000`.

## Run the site and CMS with Docker Compose

With the backend checked out at `../backend`, set `POSTGRES_PASSWORD` and `JOYAFLEET_ADMIN_PASSWORD_HASH` as described in its README.

```bash
docker compose -f compose.yaml -f compose.cms.yaml build web api
docker compose -f compose.yaml -f compose.cms.yaml up -d --wait
```

The initialization service applies migrations and imports the sample bilingual articles before the API starts. The web service is the entry point on the configured host port. PostgreSQL and the API use the Compose network. The `joya-postgres` and `joya-media` named volumes hold the database and uploaded files. Back up both volumes as part of the same deployment.

For server updates and the one-time migration from systemd, see [deploy.md](deploy.md).

To stop the stack, use `docker compose -f compose.yaml -f compose.cms.yaml down`. The named volumes retain content between runs.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```
