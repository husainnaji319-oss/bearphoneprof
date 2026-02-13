# 🚀 QUICK START - Deploy in 5 Minutes

## Fix the Vercel 404 Error NOW

Your issue: You tried to deploy a React Native mobile app to Vercel, which only works for web apps.

**Solution:** Deploy the included Next.js landing page instead!

---

## Step 1: Navigate to Landing Page

```bash
cd landing-page
```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Test Locally (Optional)

```bash
npm run dev
```

Open http://localhost:3000 in your browser to preview.

## Step 4: Deploy to Vercel

```bash
npx vercel
```

**Follow the prompts:**
- Login/signup to Vercel
- Link to project? → No
- Project name? → `bear-phone-landing` (or any name)
- Which directory? → `./` (press Enter)
- Deploy? → Yes

**That's it!** Your site is now live at the URL shown.

---

## What You Get

✅ Professional landing page with:
- Download buttons for iOS and Android
- WhatsApp contact button
- Bilingual Arabic/English support
- Mobile-responsive design
- Dark theme matching your brand

---

## Update App Store Links

Once your mobile apps are published:

1. Open `pages/index.js`
2. Find line 34 (iOS link) and line 45 (Android link)
3. Replace placeholder URLs with your actual App Store URLs
4. Redeploy: `npx vercel --prod`

---

## Deploy Mobile App (Separate Process)

For the actual mobile app:

```bash
cd ../mobile-app
npm install
npx eas login
npx eas build --platform all
```

See main README.md for full mobile deployment guide.

---

## Need Help?

- Email: iphonebear9@gmail.com
- WhatsApp: +966 54 823 0051
- Vercel Docs: https://vercel.com/docs

---

**You're fixing the RIGHT problem now!**
Mobile app → App Stores ✅
Landing page → Vercel ✅
