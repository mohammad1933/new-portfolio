# Tariq Haddad Portfolio

Responsive React portfolio with a password-protected content dashboard and a local SQLite database.

## Requirements

- Node.js 22 or newer
- npm

## Run locally

Install dependencies with `npm install`, then start the API and Vite together with `npm run dev`. Open the URL printed by Vite (currently `http://localhost:5174`).

The API uses port `3001`; Vite proxies `/api` requests to it. SQLite data is stored in `data/portfolio.sqlite` and is ignored by Git. Set `DATABASE_PATH` to use a different database file.

## Dashboard

- Open `/admin/login`.
- First-run username: `mohammad`
- First-run password: `mohammad`
- Change the default credentials from **Account settings** as soon as possible.
- Edit public profile, hero, about, skills, approach, contact details, and footer under **Site content**.
- Create, edit, feature, and delete projects under **Projects**. Each project includes its own case-study content and screenshots.

Passwords are hashed with bcrypt. Admin sessions use random, server-side SQLite-backed tokens in HttpOnly, SameSite cookies. In production, serve the app over HTTPS so the session cookie is Secure.

## Production

Run `npm run build`, set `NODE_ENV=production`, then run `npm start`. The Express server serves `dist` and the API from the same origin. Persist `data/portfolio.sqlite` and back it up with the deployment.

## Checks

- `npm run lint`
- `npm run build`
