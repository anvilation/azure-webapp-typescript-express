# azure-webapp-typescript-express
Simple Express App built for Azure Web App using TypeScript

Used as part of Medium post Node, TypeScript, Azure Web Apps — what could go wrong. A lessons learnt guide
https://levelup.gitconnected.com/node-typescript-azure-web-apps-what-could-go-wrong-a-lessons-learnt-guide-2def97a59f1f

## Requirements

- Node.js 22 or later
- npm 10 or later

## Getting started

```sh
npm install
npm run dev      # run from source with ts-node, restarting on changes
npm run build    # lint (eslint --fix) then compile TypeScript to dist/
node dist/index.js
```

## Scripts

| Script          | What it does                                            |
| --------------- | ------------------------------------------------------- |
| `npm run dev`   | Runs `src/index.ts` with ts-node under nodemon          |
| `npm run lint`  | Lints `src/` with ESLint (config in `eslint.config.mjs`) |
| `npm run build` | Lints with auto-fix, then compiles to `dist/` with `tsc` |

## Configuration

Set with environment variables (on Azure, as App Service application settings):

| Variable   | Default        | Purpose                                         |
| ---------- | -------------- | ----------------------------------------------- |
| `PORT`     | `3000`         | Port to listen on (Azure/iisnode sets this)     |
| `JWTKEY`   | `complexKey`   | Secret used to sign and verify JWTs             |
| `LOGLEVEL` | `info`         | Winston log level                               |
| `LOGDIR`   | `./log`        | Directory for `server.log` and `error.log`      |
| `ENV`      | `development`  | Set to `production` to enable CORS              |

Always set `JWTKEY` to a strong secret outside local development.

## Endpoints

| Method | Path                  | Auth          | Description                                    |
| ------ | --------------------- | ------------- | ---------------------------------------------- |
| GET    | `/`                   | none          | Hello world                                    |
| POST   | `/login`              | none          | Body `{ "user": "...", "pass": "..." }`, returns `{ "token": "..." }` |
| GET    | `/routewauth`         | JWT           | Example route requiring a valid token          |
| GET    | `/routewacurrentuser` | JWT           | Example route that resolves the current user   |

Send the token from `/login` in the `Authorization` header. The username and
password in `src/controller/auth.controller.ts` are hard-coded for illustration
only; do not use them in a real application.

## Deployment (Azure App Service, Windows)

1. In the App Service's **Configuration**, set the application setting
   `WEBSITE_NODE_DEFAULT_VERSION` to `~22` (or `~24`). Azure then supplies a
   supported, patched Node runtime; the project no longer bundles its own
   `node.exe`.
2. Set `JWTKEY` (and any other variables above) as application settings.
3. Run `npm run build` and deploy the contents of `dist/` together with
   `package.json`, production `node_modules` (`npm ci --omit=dev`) and
   `azure/web.config` at the site root, so that iisnode finds `index.js`.

## Security maintenance

Dependencies are monitored by Dependabot. Run `npm audit` to check locally.
`package.json` uses `overrides` to pin some transitive packages (`glob`,
`minimatch`) to patched versions; remove these once `routing-controllers` and
`nodemon` ship releases that depend on fixed versions.
