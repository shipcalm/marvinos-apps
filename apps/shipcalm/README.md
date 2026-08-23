# ShipCalm — hello-world app service (vanity hostname example)

The first consumer of **vanity hostnames** (app-services Phase 10, D10-6): a
zero-dependency owner-hosted web service marked `"default": true` in its
manifest, so it serves on the **app's own slug**:

| Instance | URL |
|---|---|
| dev | `https://shipcalm--dev.marvinos.app` |
| prod | `https://shipcalm.marvinos.app` |

## Layout

```
shipcalm/
└── services/
    └── web/
        ├── service-manifest.json   # kind web, hostingModel owner, default: true
        ├── server.js               # GET / → greeting, GET /health → ok (public)
        └── package.json
```

`GET /` requires MarvinOS auth (the edge proxy handles login and injects
`x-marvin-user-id` / `x-marvin-org-id`, which the greeting echoes back);
`GET /health` is public (`auth.publicPaths`).

## Publish & deploy (create-app CLI)

Uses `apps/marvinos/skills/create-app/scripts/create-app-cli.js`
(needs `MARVINOS_APOLLO_URL` + `MARVINOS_USER_TOKEN`).

1. **Create the app** with slug `shipcalm` (globally unique — the slug IS the
   vanity hostname) and set its `deploymentPath` to where this directory lives
   in your org's configured git repo (convention: `apps/shipcalm`).

2. **Copy this service in** — or scaffold a fresh one and edit it:

   ```bash
   node apps/marvinos/skills/create-app/scripts/create-app-cli.js \
     scaffold-service <app-dir> web --hosting owner --default
   ```

   (`--default` writes `"default": true` into the manifest; it requires
   `--hosting owner`.)

3. **Commit + push** the service under the app's `deploymentPath` in the org
   repo (dev instance deploys from its `APP_SERVICE_DEPLOY_BRANCH`; pushing to
   `main` is promotion to production).

4. **Publish** — validates the manifest, reserves the slug, and auto-builds the
   owner install:

   ```bash
   node apps/marvinos/skills/create-app/scripts/create-app-cli.js publish <appId> --dir <app-dir>
   ```

5. **Check readiness**, then open the URL:

   ```bash
   node apps/marvinos/skills/create-app/scripts/create-app-cli.js status <appInstallationId>
   curl https://shipcalm--dev.marvinos.app/health   # → ok
   ```

## Vanity hostname rules (recap)

- `"default": true` → `<app-slug>.marvinos.app` (owner-hosted only, ≤1 per app).
- `"serviceSlug": "<slug>"` → `<slug>.marvinos.app` (owner-hosted only, globally
  unique, reserved at publish).
- Dev instance appends `--dev`; prod is clean.
- `per_install` services keep the standard generated hostname scheme.
