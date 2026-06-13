# Life Beyond Misery 🌅

A professional consultation service web app for **Life Beyond Misery** — a mental health and life coaching service based in Nairobi, Kenya.

Built with **React 19 + Vite + TypeScript + Bootstrap 5**, deployable to **Vercel** in minutes.

---

## ✨ Features

- **Landing page** with animated particle/aurora hero
- **Online booking form** — sends confirmation emails via Resend to both the client and `ruthmureithi80@gmail.com`
- **Motivational quotes** section with 9+ healing quotes
- **Books library** — 9 curated mental health books with links + free online resources
- **Footer** with About, Services, Contact info and crisis line
- Fully responsive (mobile-first)
- Futuristic dark-mode aesthetic

---

## 🚀 Quick Start (Local)

### 1. Install dependencies
```bash
npm install
```

### 2. Start the app (both frontend + API server)
```bash
npm run dev:all
```

Then open: **http://localhost:5173**

> The frontend runs on port **5173** and the local API server on port **3001**.
> Alternatively run them in separate terminals:
> - Terminal 1: `npm run dev`
> - Terminal 2: `npm run dev:api`

---

## ☁️ Deploy to Vercel

### Option A — Vercel CLI (fastest)
```bash
npm install -g vercel
vercel
```
Follow the prompts. Done!

### Option B — GitHub + Vercel Dashboard
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Framework: **Vite** (auto-detected)
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add Environment Variable: `RESEND_API_KEY` = `re_bHg7E5wb_85gUN6JsjZqaVUvYWetRh6a1`
7. Click **Deploy**

The `vercel.json` file handles all routing automatically.

---

## 📧 Email Setup (Resend)

Emails are sent via [Resend](https://resend.com). The API key is already configured.

**To use your own domain sender** (instead of `onboarding@resend.dev`):
1. Log in to [resend.com](https://resend.com)
2. Go to **Domains** → Add your domain
3. Update the `from:` field in `api/book.ts` and `server.js`

---

## 📁 Project Structure

```
life-beyond-misery/
├── api/
│   └── book.ts          # Vercel serverless function (email sending)
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── ParticleCanvas.tsx
│   │   ├── BookingForm.tsx
│   │   ├── Quotes.tsx
│   │   ├── Books.tsx
│   │   └── Footer.tsx
│   ├── styles.css        # All custom CSS (design tokens, components)
│   ├── App.tsx
│   └── main.tsx
├── server.js             # Local Express API (mirrors Vercel function)
├── vercel.json           # Vercel routing config
├── vite.config.ts        # Dev proxy: /api → localhost:3001
└── package.json
```

---

## 📞 Contact

- **Email:** ruthmureithi80@gmail.com
- **Phone:** +254 723 250104
- **Location:** Nairobi, Kenya

---

© 2025 Life Beyond Misery. All rights reserved.
