# azure-webapp-typescript-express
Simple Express App built for Azure Web App using TypeScript

Used as part of Medium post Node, TypeScript, Azure Web Apps — what could go wrong. A lessons learnt guide
https://levelup.gitconnected.com/node-typescript-azure-web-apps-what-could-go-wrong-a-lessons-learnt-guide-2def97a59f1f

## Deployment

Requires Node.js 22 or later. On Azure App Service (Windows) set the app setting
`WEBSITE_NODE_DEFAULT_VERSION` to `~22` (or `~24`) so the platform supplies a
supported, patched Node runtime.
