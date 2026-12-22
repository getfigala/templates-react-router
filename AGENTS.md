# Agent notes

- React Router 8 framework mode: routes in app/routes.ts, loaders run on the server; started with `react-router-serve`.
- Add a database: `[databases.db]` in figala.toml and read `process.env.DATABASE_URL` in a loader or action.
- Deployed on Figala; `figala.toml` is the configuration. Health: `GET /health` answers 200.
- Never commit secrets or `.env` files; set variables with `figala env set` (secrets are encrypted).
- Deploy: push to the default branch. Logs: `figala logs`; status: `figala status`.
