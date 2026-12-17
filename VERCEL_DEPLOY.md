# Kalptree Vercel deployment

## Important architecture note
This repository contains a React/Vite frontend and a Django REST backend. Deploy the **frontend** to Vercel. Django needs a separate Python-capable host with a persistent PostgreSQL database and persistent media storage; do not deploy its SQLite database or uploaded product images as Vercel function files.

## Deploy the frontend
1. Push this complete project folder to GitHub.
2. In Vercel, import the GitHub repository.
3. Keep the Vercel **Root Directory** as the repository root (`./`). The root `vercel.json` already runs the frontend build and publishes `frontend/dist`.
4. Add this Environment Variable in Vercel → Project → Settings → Environment Variables:
   - Name: `VITE_API_URL`
   - Value: `https://YOUR-DJANGO-API-DOMAIN/api`
   Use the real public Django API base URL; do not use `127.0.0.1` or `localhost` in production.
5. Redeploy after adding or changing the environment variable.

The rewrite in `vercel.json` supports React Router routes such as `/shop`, `/cart`, and `/product/...` on refresh.

## Django backend production settings
Configure these on the backend host (not as frontend secrets):
- `DJANGO_SECRET_KEY`: a long, random secret.
- `DEBUG=False`
- `ALLOWED_HOSTS`: backend hostname(s), comma-separated.
- `CORS_ALLOWED_ORIGINS`: the exact deployed frontend origin, e.g. `https://your-store.vercel.app`.
- `DATABASE_URL`: Neon PostgreSQL connection URL. Use the **Pooled connection** string from Neon for normal application traffic. Put the complete URL in the backend host's environment-variable settings; do not put it in the React/Vercel frontend variables or commit it to GitHub.

### Connect Neon
1. In Neon, open your project and select **Connect**.
2. Select the database and role, then copy the **Pooled connection** string (the hostname usually contains `-pooler`).
3. On your Django backend host, create an environment variable named `DATABASE_URL` and paste the connection string there. Keep `sslmode=require` in the URL. Do not paste the password into source files.
4. If a real database password has been shared in chat, rotate it in Neon and use the newly generated password in the backend host's environment variable.
5. Deploy/restart the Django backend so it reads the new variable.

The backend is configured to use PostgreSQL whenever `DATABASE_URL` is set, with SSL enabled. If it is empty, local development falls back to SQLite.

Run migrations on the backend host after setting `DATABASE_URL`:
```bash
python manage.py migrate
```
Create the admin user on the backend host:
```bash
python manage.py createsuperuser
```

Product images uploaded in Django Admin must be served from persistent media storage (for example, an object-storage/CDN service). Vercel's frontend deployment does not host Django uploads.

## Local development
Frontend:
```bash
cd frontend
npm install
npm run dev
```
Backend:
```bash
cd backend
python -m venv .venv
# activate the virtual environment, then:
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
Set `frontend/.env` to `VITE_API_URL=http://127.0.0.1:8000/api` for local development.
