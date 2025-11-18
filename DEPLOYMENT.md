# Portfolio Deployment Guide

Portfolio website Anda siap untuk di-deploy! Panduan ini menjelaskan cara mendeploy website ke berbagai platform.

## 📋 Pre-Deployment Checklist

- [x] Build berhasil tanpa error
- [x] Dark mode berfungsi dengan sempurna
- [x] Semua halaman responsive
- [x] Contact form berfungsi
- [x] Animasi smooth dan performa optimal
- [x] SEO-friendly structure

## 🚀 Deployment Options

### 1. **Vercel (Recommended - Easiest)**

Vercel adalah platform terbaik untuk Next.js dan gratis untuk project personal.

**Steps:**

1. Push kode ke GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git push origin main
   ```

2. Visit [vercel.com](https://vercel.com) dan signup

3. Import project dari GitHub

4. Vercel akan auto-detect Next.js dan deploy secara otomatis

5. Domain custom (optional):
   - Di Vercel dashboard, go to Settings > Domains
   - Tambahkan domain Anda

**Keuntungan:**
- Zero configuration
- Automatic deployments pada setiap push ke main branch
- Free SSL certificate
- Unlimited bandwidth
- Environment variables support
- Built-in analytics

### 2. **Netlify**

Alternative yang baik dengan fitur similar.

**Steps:**

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Login ke Netlify:
   ```bash
   netlify login
   ```

3. Deploy:
   ```bash
   npm run build
   netlify deploy --prod
   ```

### 3. **Railway**

Platform yang user-friendly dengan free tier yang generous.

**Steps:**

1. Push ke GitHub

2. Visit [railway.app](https://railway.app)

3. Connect GitHub account

4. Select repository dan deploy

### 4. **Self-Hosted (VPS)**

Jika ingin full control dengan hosting sendiri.

**Requirements:**
- Node.js 18+
- npm atau yarn
- Linux VPS (Ubuntu 20.04+)

**Steps:**

1. Setup server:
   ```bash
   # SSH ke server
   ssh root@your_server_ip
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # Install PM2 (process manager)
   npm install -g pm2
   ```

2. Clone dan setup project:
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   npm install
   npm run build
   ```

3. Setup PM2:
   ```bash
   pm2 start "npm start" --name "portfolio"
   pm2 startup
   pm2 save
   ```

4. Setup Nginx reverse proxy:
   ```bash
   sudo apt install nginx
   ```

   Edit `/etc/nginx/sites-available/default`:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

5. SSL dengan Let's Encrypt:
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

## 🔧 Environment Variables

Jika menggunakan backend atau API, setup env variables:

1. Create `.env.local`:
   ```
   NEXT_PUBLIC_API_URL=https://api.yourdomain.com
   API_SECRET_KEY=your_secret_key
   ```

2. Di Vercel/Netlify, add di dashboard:
   - Settings > Environment Variables

## 🎯 Post-Deployment

### 1. **SEO Optimization**

- Update `next.config.ts` untuk sitemap:
  ```typescript
  // next.config.ts
  export default {
    // ... existing config
    async redirects() {
      return []
    },
  }
  ```

- Create `public/sitemap.xml`:
  ```xml
  <?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
      <loc>https://yourdomain.com</loc>
      <priority>1.0</priority>
    </url>
    <url>
      <loc>https://yourdomain.com/projects</loc>
      <priority>0.8</priority>
    </url>
    <url>
      <loc>https://yourdomain.com/contact</loc>
      <priority>0.7</priority>
    </url>
  </urlset>
  ```

### 2. **Analytics**

Add Google Analytics:

```typescript
// Tambahkan di layout.tsx
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
></script>
<script
  dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'GA_MEASUREMENT_ID');
    `,
  }}
></script>
```

### 3. **Performance Monitoring**

- Vercel: Built-in Web Vitals
- Netlify: Built-in Analytics
- Manual: Use [web-vitals](https://github.com/GoogleChromeLabs/web-vitals)

## 📝 Updating Content

Setelah deploy, update konten di:

1. **Projects** - `src/app/projects/page.tsx`
   - Add/remove projects
   - Update descriptions & technologies

2. **Skills** - `src/app/page.tsx`
   - Update skill levels
   - Add new technologies

3. **Contact Info** - `src/app/contact/page.tsx`
   - Update email dan social links

4. **Social Links** - Update di:
   - `src/app/page.tsx` (hero section)
   - `src/components/layout/Footer.tsx`
   - `src/components/layout/Navbar.tsx`

## 🔄 Continuous Deployment

Dengan Vercel/Netlify, setiap push ke main branch akan auto-deploy.

```bash
git add .
git commit -m "Update portfolio"
git push origin main
# Akan auto-deploy dalam 1-2 menit
```

## 🐛 Troubleshooting

### Build Error
```bash
# Clear cache dan rebuild
rm -rf .next
npm run build
```

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Environment Variables Not Working
- Vercel/Netlify: Restart deployment setelah update env
- Self-hosted: Restart PM2 process

```bash
pm2 restart portfolio
```

## 📊 Monitoring

Setup monitoring untuk uptime:

1. **Vercel**: Built-in status dashboard
2. **Pingdom**: Free uptime monitoring
3. **UptimeRobot**: Free service monitoring

## 🎉 Success!

Portfolio Anda sudah live! Beberapa tips:

1. Test semua pages dan features
2. Check responsiveness di mobile
3. Test dark mode toggle
4. Verify contact form works
5. Monitor analytics untuk user behavior
6. Update projects regularly

## 💡 Advanced Features (Optional)

### Blog Section
```bash
npm install contentlayer
```

### Comments on Projects
Integrate dengan Disqus atau Utterances

### CMS Integration
- Strapi
- Sanity
- Contentful

## 🆘 Need Help?

- Next.js Docs: https://nextjs.org/docs
- Framer Motion: https://www.framer.com/motion
- Tailwind CSS: https://tailwindcss.com/docs

---

**Happy deploying! 🚀**
