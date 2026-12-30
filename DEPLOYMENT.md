# Deployment guide — Mahoor Food V2

## 1. Recommended hosting

The site is a standard Next.js Node application with a persistent SQLite database and local image uploads. The simplest production home is a small VPS (Ubuntu 22.04/24.04, 2 vCPU / 2–4 GB RAM) behind Nginx. Vercel/serverless is **not** recommended for this build because SQLite and `public/uploads` require a persistent filesystem (unless you migrate the data layer to PostgreSQL/S3 first).

## 2. Server preparation

```bash
# as a deploy user
sudo apt update && sudo apt install -y nginx git curl
# install Node 22 LTS (example with nvm)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
source ~/.nvm/nvm.sh && nvm install 22 && nvm use 22
```

## 3. Application install

```bash
git clone <your-repository-url> /var/www/mahoor-food-v2
cd /var/www/mahoor-food-v2
npm ci
cp .env.example .env
nano .env
```

Set at minimum:

```env
NEXT_PUBLIC_SITE_URL=https://mahoorfood.com
ADMIN_EMAIL=your-admin-email
ADMIN_PASSWORD=a-long-random-password
AUTH_SECRET=a-long-random-secret-at-least-32-characters
DATABASE_PATH=./data/mahoor.db
```

```bash
npm run build
npm run start -- -p 3000
```

On first request the app creates `data/mahoor.db` and seeds 63 products, 5 pages, 5 insights and the admin user from `.env`.

## 4. Process manager (systemd)

Create `/etc/systemd/system/mahoor.service`:

```ini
[Unit]
Description=Mahoor Food V2
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/mahoor-food-v2
Environment=NODE_ENV=production
EnvironmentFile=/var/www/mahoor-food-v2/.env
ExecStart=/usr/bin/npm run start -- -p 3000
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

```bash
sudo chown -R www-data:www-data /var/www/mahoor-food-v2
sudo systemctl daemon-reload
sudo systemctl enable --now mahoor
```

## 5. Nginx reverse proxy + HTTPS

```nginx
server {
    listen 80;
    server_name mahoorfood.com www.mahoorfood.com;

    client_max_body_size 12M;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable the site, then issue TLS (Certbot):

```bash
sudo ln -s /etc/nginx/sites-available/mahoor /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d mahoorfood.com -d www.mahoorfood.com
```

Add HSTS after confirming HTTPS works:

```nginx
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "SAMEORIGIN" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
```

## 6. Backups

Back up these two paths on a schedule (daily recommended):

- `data/mahoor.db` (use `sqlite3 data/mahoor.db ".backup 'backup.db'"` for a consistent copy)
- `public/uploads/` (CMS image uploads)

Example cron (daily at 02:30):

```cron
30 2 * * * cd /var/www/mahoor-food-v2 && sqlite3 data/mahoor.db ".backup '/var/backups/mahoor-$(date +\%F).db'" && tar czf /var/backups/mahoor-uploads-$(date +\%F).tgz public/uploads
```

## 7. Updating the site

```bash
cd /var/www/mahoor-food-v2
git pull
npm ci
npm run build
sudo systemctl restart mahoor
```

## 8. Email notifications (optional next step)

RFQs and messages are currently stored in SQLite and shown in `/admin`. To send email:
1. Add an SMTP/transactional provider (Resend, Postmark, Mailgun, etc.) and API key to `.env`.
2. Call the provider from `app/api/rfq/route.ts` and `app/api/contact/route.ts` after `createRfq` / `createMessage`.
3. Keep the database record as the source of truth.

## 9. Production checklist

- [ ] Change `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `AUTH_SECRET` before first launch.
- [ ] Point `NEXT_PUBLIC_SITE_URL` to `https://mahoorfood.com`.
- [ ] Verify `/admin` requires login and is excluded in `robots.txt`.
- [ ] Confirm `sitemap.xml` and canonical/hreflang URLs use the production domain.
- [ ] Test RFQ + contact forms and view them in `/admin`.
- [ ] Set up database/uploads backups.
- [ ] Submit `https://mahoorfood.com/sitemap.xml` in Google Search Console.
- [ ] Complete the open items in `CLIENT_CONFIRMATION.md` before publishing claims.
