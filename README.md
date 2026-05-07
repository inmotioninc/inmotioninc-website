# InMotion Inc Website

This is a simple React + Vite website starter for InMotion Inc.

## Run locally

1. Install Node.js 18 or newer.
2. Open a terminal in this folder.
3. Run:

```bash
npm install
npm run dev
```

## Build for production

```bash
npm install
npm run build
```

The production files will be created in the `dist` folder.

## Deploy on Vercel

### Option A: Dashboard + GitHub
1. Create a GitHub repository and upload this folder.
2. Create a free Vercel account.
3. Click **Add New Project** in Vercel.
4. Import the GitHub repository.
5. Click **Deploy**.

### Option B: Vercel CLI
```bash
npm install
npm i -g vercel
vercel --prod
```

## Connect your Namecheap domain
Keep your current Namecheap DNS unless you know all your email DNS settings.

In Namecheap > Domain List > Manage > Advanced DNS, add:

- **A Record**
  - Host: `@`
  - Value: `76.76.21.21`
- **CNAME Record**
  - Host: `www`
  - Value: `cname.vercel-dns-0.com`

Then in Vercel, add both:
- `yourdomain.com`
- `www.yourdomain.com`

Set one to redirect to the other inside Vercel.

## Important
If you already use email on the domain, do **not** delete your MX, TXT, or existing email-related records.
