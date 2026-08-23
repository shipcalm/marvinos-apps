# ShipCalm × MarvinOS apps

Source repo for ShipCalm's MarvinOS apps (app-services). Each app lives at
`apps/<app-slug>/` with its hosted services under `apps/<app-slug>/services/<name>/`
(the app's `deploymentPath` on MarvinOS points at `apps/<app-slug>`).

| App | Services | URL |
|---|---|---|
| `shipcalm` | `web` (default, owner-hosted) | shipcalm.marvinos.app (prod) / shipcalm--dev.marvinos.app (dev) |
