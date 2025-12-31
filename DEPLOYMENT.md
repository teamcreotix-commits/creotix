# How to Deploy Creotix.in Website

This guide covers deploying your Next.js website to various hosting platforms.

## Option 1: Vercel (Recommended - Easiest)

Vercel is created by the Next.js team and offers the easiest deployment experience.

### Steps:

1. **Push your code to GitHub/GitLab/Bitbucket**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repository-url>
   git push -u origin main
   ```

2. **Sign up/Login to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with your GitHub account (recommended)

3. **Import your project**
   - Click "New Project"
   - Import your Git repository
   - Vercel will auto-detect Next.js settings

4. **Configure Environment Variables**
   - Go to Project Settings → Environment Variables
   - Add these variables:
     - `EMAIL_USER` = `teamcreotix@gmail.com`
     - `GMAIL_APP_PASSWORD` = `ywfdfozkkbpbmuvd`
   - Make sure to add them for "Production", "Preview", and "Development"

5. **Deploy**
   - Click "Deploy"
   - Vercel will automatically build and deploy your site
   - You'll get a URL like: `your-project.vercel.app`
   - Your site will auto-deploy on every git push

6. **Custom Domain (Optional)**
   - Go to Project Settings → Domains
   - Add your custom domain (e.g., `creotix.in`)
   - Follow DNS configuration instructions

---

## Option 2: Netlify

### Steps:

1. **Push code to Git repository** (same as step 1 above)

2. **Sign up/Login to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Sign up with GitHub

3. **New site from Git**
   - Click "Add new site" → "Import an existing project"
   - Connect your repository

4. **Build settings**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Actually, for Next.js on Netlify, use: `@netlify/plugin-nextjs` plugin
   - Or set:
     - Build command: `npm run build`
     - Publish directory: `.next`

5. **Environment Variables**
   - Go to Site Settings → Environment Variables
   - Add:
     - `EMAIL_USER` = `teamcreotix@gmail.com`
     - `GMAIL_APP_PASSWORD` = `ywfdfozkkbpbmuvd`

6. **Deploy**
   - Click "Deploy site"
   - Netlify will build and deploy

---

## Option 3: Self-Hosted (VPS/Server)

If you want to host on your own server:

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

3. **Use a process manager (PM2 recommended)**
   ```bash
   npm install -g pm2
   pm2 start npm --name "creotix" -- start
   pm2 save
   pm2 startup
   ```

4. **Set up reverse proxy (Nginx)**
   ```nginx
   server {
       listen 80;
       server_name creotix.in;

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

5. **Set environment variables**
   - Create `.env.local` on your server
   - Add the same environment variables

6. **SSL Certificate (Let's Encrypt)**
   ```bash
   sudo certbot --nginx -d creotix.in
   ```

---

## Important Notes for Email Functionality

⚠️ **Email Setup on Hosting Platform:**

Your contact form requires environment variables to send emails. Make sure to:

1. **Add environment variables** on your hosting platform:
   - `EMAIL_USER` = `teamcreotix@gmail.com`
   - `GMAIL_APP_PASSWORD` = `ywfdfozkkbpbmuvd`

2. **Never commit `.env.local`** to Git (already in `.gitignore`)

3. **For Production:** Some hosting platforms may have restrictions on SMTP. Alternatives:
   - Use email services like Resend, SendGrid, or Mailgun
   - Update `app/api/contact/route.ts` to use these services

---

## Recommended: Vercel

Vercel is recommended because:
- ✅ Made by Next.js team (perfect integration)
- ✅ Zero configuration needed
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Free tier is generous
- ✅ Easy custom domains
- ✅ Automatic deployments from Git

---

## Quick Deploy Checklist

- [ ] Code pushed to Git repository
- [ ] Environment variables configured on hosting platform
- [ ] Custom domain configured (if needed)
- [ ] Test contact form after deployment
- [ ] Test dark/light mode toggle
- [ ] Verify all links work correctly

---

## Troubleshooting

**Email not working after deployment?**
- Check environment variables are set correctly
- Verify Gmail App Password is correct
- Check server logs for errors
- Consider using a dedicated email service (Resend, SendGrid)

**Build errors?**
- Run `npm run build` locally first to catch errors
- Check Node.js version (should be 18+)
- Ensure all dependencies are in `package.json`

**Domain not working?**
- Check DNS settings
- Wait for DNS propagation (can take up to 48 hours)
- Verify SSL certificate is installed


