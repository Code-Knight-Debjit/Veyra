# VEYRA

Full-service digital agency site. React 19 + Vite frontend, Django REST Framework
backend.

See `CLAUDE.md` for the project brief, `PRODUCT.md` for the content/product spec,
and `DESIGN.md` for the visual design system (rendered live at `/style-guide`).

## Structure

- `frontend/` — React 19, Vite, React Router 7, Tailwind CSS v4. Deploys to
  Cloudflare Pages.
- `backend/` — Django REST Framework, serving projects, testimonials, and contact
  form intake. Deploys to Render.

## Local development

**Backend**

```
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

**Frontend**

```
cd frontend
npm install
npm run dev
```

Copy `.env.example` to `.env` in each directory and fill in values before running.

## Deployment

**Backend → Render**

1. New Blueprint from this repo (or a Web Service pointed at `backend/`) — `render.yaml`
   defines the service and a managed Postgres database.
2. Set the secret env vars listed in `render.yaml` (`EMAIL_HOST`, `EMAIL_HOST_USER`,
   `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL`, `CONTACT_NOTIFY_TO`) in the Render
   dashboard.
3. Once the service has a hostname (or a custom API domain is attached), update
   `ALLOWED_HOSTS` to match.

**Frontend → Cloudflare Pages**

1. Connect this repo, set the build directory to `frontend/`.
2. Build command `npm run build`, output directory `dist`.
3. Set `VITE_API_BASE_URL` to the deployed Render backend URL as a build-time
   environment variable.
4. `public/_redirects` handles SPA deep-linking — no extra Pages config needed.
5. Point `veyra.works` at the Pages project as a custom domain.
