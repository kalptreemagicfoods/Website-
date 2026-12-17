# KALPTREE — Premium E-commerce Store

A redesigned full-stack storefront built with React + Vite and Django REST Framework.

## What's included
- A premium, shopping-first natural wellness storefront with a compact photographic hero, category filters, dynamic product cards, quick add-to-bag, subtle motion and responsive layouts.
- React frontend with Home, Shop, Product Details, Cart, Checkout and Order Confirmation.
- Django Admin product management with image preview, SKU, category, selling price, MRP, auto-calculated discount, stock and visibility.
- Products are fetched dynamically from the database. **No demo products, titles, prices, images or discount values are preloaded.**
- A product appears on the storefront only after it is created in Django Admin and marked active.
- Customer login/register is not included.
- Guest order requests are stored in the admin panel.
- PostgreSQL-ready configuration; SQLite works locally for quick setup.
- Razorpay is intentionally not integrated yet.

## Requirements
- Python 3.11+
- Node.js 20+
- npm

## 1. Backend setup (Windows PowerShell)
```powershell
cd backend
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
Admin: http://127.0.0.1:8000/admin/  
API: http://127.0.0.1:8000/api/

The database starts with **zero products**. There is no seed command to run.

### Neon PostgreSQL
For production, create a Neon project and copy its **Pooled connection** string. Set it as `DATABASE_URL` in `backend/.env` for local testing, or as a secret environment variable on your Django backend host. Keep `sslmode=require` in the URL and never commit the real connection string to GitHub. Run `python manage.py migrate` after setting it.

Leave `DATABASE_URL` empty to use SQLite for local-only development. See [VERCEL_DEPLOY.md](./VERCEL_DEPLOY.md) for the Neon setup steps.

## 2. Add your first product
1. Sign in at `http://127.0.0.1:8000/admin/` using the Django superuser.
2. Open **Products → Products → Add Product**.
3. Enter the product title, SKU, category (optional), description and short description.
4. Enter the **selling price** and optional **MRP**. If MRP is greater than selling price, discount percentage is calculated automatically and shown in the admin and storefront. You do not enter the discount manually.
5. Enter available stock and pack size.
6. Upload a product image (required), add image alt text, then keep **Is active** enabled to publish it.
7. Save. The product title, uploaded image, price and discount appear dynamically on the website. If no active product exists, the storefront shows an intentional empty collection state instead of fake product cards.

The MRP must be equal to or higher than the selling price. Leave MRP blank if you do not want to show a discount.

## 3. Frontend setup
Open a second terminal:
```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```
Open http://localhost:5173

## Orders
Customers do not create accounts. Checkout collects contact and delivery details and creates an order request visible in Django Admin under **Orders**. This version does not collect online payment. Payment status stays pending; Razorpay can be added later with server-side order creation, signature verification and webhooks.

Stock is checked and reserved/decremented when an order request is created. Shipping is currently set to zero and must be configured to your actual delivery policy before launch.

## Production checklist
- Replace `DJANGO_SECRET_KEY`; set `DEBUG=False`, `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS` and PostgreSQL `DATABASE_URL`.
- Configure HTTPS, backups, static/media hosting, email/SMS notifications and shipping rules.
- Review exact ingredients, product descriptions, nutrition facts, usage instructions, warnings and legal labels against your actual packaging. Remove any unverified health or medical claims.
- Add Razorpay later with server-side verification and webhook handling before accepting prepaid orders.


## V5 Storefront redesign

The homepage is now designed as a product-first online store rather than a brand-story landing page. The shopping experience leads with a compact promotional hero, dynamic category navigation, and a product grid near the top of the page. The longer brand/editorial section has been moved below the shopping area. Product cards continue to load only from the Django API; no sample products or prices are hardcoded.


## V6 storefront refinement

The V6 experience is tailored to Kalptree's natural superfood and botanical-powder category. The home page opens with a focused retail hero, store-benefit strip, category filter chips and a product grid immediately near the top. Product cards include live prices, MRP/discount, pack size, stock state and quick add-to-bag actions. The brand/story content sits below the shopping experience. The shop listing uses a shorter retail banner and a four-column desktop / two-column mobile product grid. All product data and product images continue to come from Django Admin through the API; no sample products or prices are seeded.

## Vercel deployment
See [VERCEL_DEPLOY.md](./VERCEL_DEPLOY.md). Deploy the React/Vite frontend to Vercel and host the Django REST backend separately with PostgreSQL and persistent media storage. The root `vercel.json` is configured to build `frontend/` and serve the SPA routes.
