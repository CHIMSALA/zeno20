# ZENO20 local website prototype

A responsive product catalogue prototype for ZENO20. It has product categories, product search, fixed TSh prices, WhatsApp inquiry links, and a basic local product editor.

## Run locally

### Option A — Python (if installed)
1. Open a terminal in this folder.
2. Run: `python -m http.server 8000`
3. Open: `http://localhost:8000`

### Option B — VS Code
Install the **Live Server** extension, open this folder, right-click `index.html`, and choose **Open with Live Server**.

## Before using it

1. Open `app.js`.
2. Replace `255700000000` in `WHATSAPP_NUMBER` with your real WhatsApp number, using country code and digits only (no `+`, spaces, or leading local zero).
3. Replace the sample/demo products with your actual products using the **Admin** link at the bottom of the website.
4. Add image URLs for product photos when creating or editing products.

## Important prototype limitations

- Products are saved in browser `localStorage` on this device only. They do not sync to another phone or computer.
- The Admin link is not password-protected. This is a local development prototype, not ready for public deployment as an admin system.
- Before publishing, add a secure server-side admin login and database, validate product images and data, and configure backups.
- The product prices and products included are examples only, not real offers or confirmed stock.
- Shipping is not included in product prices; the page explains that cargo charges are quoted separately after measurement.
- The domain can be connected later by deploying the finished site to a hosting provider and pointing the domain's DNS records to that host.
