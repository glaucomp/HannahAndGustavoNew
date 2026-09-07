# Hannah & Gustavo

Wedding website for **Hannah and Gustavo** — 24 April 2027 in Noosa, Queensland, Australia.

This is a [Hostinger Horizons](https://www.hostinger.com/horizons) project: a Vite + React site with [PocketBase](https://pocketbase.io) for RSVPs. Guests can read the schedule, venue, dress palette, and submit an RSVP.

Source: [github.com/glaucomp/HannahAndGustavo](https://github.com/glaucomp/HannahAndGustavo).

## Prerequisites

- Node.js 22 (see `.nvmrc`)
- The PocketBase binary at `apps/pocketbase/pocketbase` (Linux x86_64, included in this repo)

## Local development

```bash
npm install
npm run dev:local
```

This starts:

- **Website** — http://localhost:3000
- **PocketBase** — http://127.0.0.1:8090 (local data in `apps/pocketbase/pb_data_local`)

Default PocketBase superuser for local mode:

- Email: `admin@local.test`
- Password: `localdev1234`

`npm run dev` is the same stack using the production-style PocketBase data directory (`pb_data`) and expects `PB_ENCRYPTION_KEY` to be set.

## Production-style commands

```bash
npm run build          # builds the site into dist/apps/web
npm run start          # serves PocketBase on 0.0.0.0:8090 (expects /data and PB_ENCRYPTION_KEY)
```

On Hostinger, `.htaccess` serves `dist/apps/web` as the public site and blocks source paths.

## Layout

```
apps/web/          React + Vite + Tailwind frontend
apps/pocketbase/   PocketBase binary, migrations, hooks, and data
dist/apps/web/     Production build output
```
