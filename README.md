# Creotix.in

A modern, minimal website for Creotix - Web Development, Designing, and Agency services.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **Lucide Icons**

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Features

- ✅ Fully responsive design (mobile-first)
- ✅ Clean, minimal, professional UI
- ✅ Modern SaaS/agency aesthetic
- ✅ Dark/Light theme toggle
- ✅ Smooth hover effects
- ✅ Contact form with email functionality
- ✅ Accessible and semantic HTML

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions to Vercel, Netlify, or self-hosted servers.

**Quick Deploy to Vercel (Recommended):**
1. Push code to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Add environment variables (EMAIL_USER, GMAIL_APP_PASSWORD)
4. Deploy! 🚀

## Email Configuration

To enable email functionality for the contact form:

1. Create a `.env.local` file in the root directory
2. Add your Gmail credentials:

```env
EMAIL_USER=teamcreotix@gmail.com
GMAIL_APP_PASSWORD=your-app-password-here
```

### Getting Gmail App Password

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable 2-Step Verification (required for App Passwords)
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Generate a new app password for "Mail"
5. Copy the 16-character password and add it to `.env.local` as `GMAIL_APP_PASSWORD`

**Note:** Never commit your `.env.local` file to version control!


