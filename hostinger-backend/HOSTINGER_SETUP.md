# Rajvee Cab — Hostinger Deployment & Cutover Guide

This folder contains the PHP 8+ & MySQL backend ready for Hostinger shared/cloud hosting (`public_html/`).

## Folder Mapping on Hostinger (`public_html/`)
1. Static Frontend (`out/` from `npm run build` in Next.js) -> upload contents directly into `public_html/`.
   - Includes `public_html/admin/index.html` (Admin Dashboard).
2. Backend API (`hostinger-backend/api/`) -> upload folder into `public_html/api/`.
   - Results in:
     - `https://rajveecab.in/api/auth.php`
     - `https://rajveecab.in/api/settings.php`
     - `https://rajveecab.in/api/leads.php`
     - `https://rajveecab.in/api/drivers.php`

## Database Setup Steps in Hostinger hPanel
1. Go to **Hostinger hPanel -> Databases -> Management** and create a MySQL database + user.
2. Open **phpMyAdmin** and import `hostinger-backend/database/schema.sql`.
3. Edit `public_html/api/config.php` and set `DB_NAME`, `DB_USER`, `DB_PASS`, and optionally `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` for instant inquiry alerts.
4. Log in to `https://rajveecab.in/admin/` using default credentials (`admin` / `rajvee@2026`), then change your password immediately under **Settings & Security**.

## Domain & Phone Number Cutover Checklist (When Ready to Go Live)
1. Update `src/config/site.js`:
   - `domain: 'https://rajveecab.in'`
   - `phoneE164`, `phoneDisplay`, `phoneShort`, `whatsappDigits` with your new number.
2. Also update `public/llms.txt`, `public/llms-full.txt`, and add `public/CNAME` if hosting frontend on GitHub Pages.
3. Update `site_settings` in `/admin/` anytime without rebuilding Next.js to dynamically override visible phone & WhatsApp links!
