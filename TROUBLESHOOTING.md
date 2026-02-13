# 🔧 TROUBLESHOOTING GUIDE

## Common Vercel Deployment Issues

### ❌ ERROR: "404 NOT_FOUND"

**Cause:** You deployed the wrong folder (mobile-app instead of landing-page)

**Fix:**
```bash
# Make sure you're in the landing-page directory
cd landing-page
npx vercel --prod
```

---

### ❌ ERROR: "Build Failed - No Pages Found"

**Cause:** Vercel can't find the `pages/` directory

**Fix:**
```bash
# Verify directory structure
ls -la pages/

# Should show:
# index.js
# privacy.js
# terms.js
# _app.js

# If missing, you're in the wrong directory
cd ../landing-page
npx vercel --prod
```

---

### ❌ ERROR: "Module not found: Can't resolve '../styles/Home.module.css'"

**Cause:** CSS file missing or wrong path

**Fix:**
```bash
# Verify styles directory exists
ls -la styles/

# Should show:
# Home.module.css
# globals.css

# If missing files, re-extract the zip
```

---

### ❌ ERROR: "npm install failed"

**Cause:** Old Node.js version or network issues

**Fix:**
```bash
# Check Node.js version (need 16+)
node --version

# Update Node.js if needed
# Download from: https://nodejs.org/

# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

### ❌ ERROR: "Command 'vercel' not found"

**Cause:** Vercel CLI not installed globally

**Fix:**
```bash
# Install Vercel CLI globally
npm install -g vercel

# Or use npx (no install needed)
npx vercel
```

---

## Common Mobile App Issues

### ❌ ERROR: "Expo not found"

**Cause:** Expo CLI not installed

**Fix:**
```bash
npm install -g expo-cli
# Or use npx
npx expo start
```

---

### ❌ ERROR: "eas: command not found"

**Cause:** EAS CLI not installed

**Fix:**
```bash
npm install -g eas-cli
# Or use npx
npx eas login
```

---

## Deployment Verification

### ✅ How to know if Vercel deployment worked:

1. **Check build logs:**
   - Look for "Build Completed" message
   - Should show deployment URL

2. **Visit the URL:**
   - Should see the landing page
   - Not a 404 error page

3. **Test features:**
   - Click WhatsApp button → Opens WhatsApp
   - Click email link → Opens email client
   - Responsive on mobile

### ✅ How to know if mobile build worked:

```bash
# After running: npx eas build --platform android

# Success looks like:
✔ Build finished
🔗 Build URL: https://expo.dev/accounts/...
📦 Download: https://expo.dev/artifacts/...
```

---

## Still Having Issues?

### Check these common mistakes:

1. **Wrong directory:**
   ```bash
   # You should be here for Vercel:
   pwd
   # Should show: .../bear-phone-complete/landing-page
   
   # NOT here:
   # .../bear-phone-complete/mobile-app ❌
   ```

2. **Missing files:**
   ```bash
   # Verify package.json exists
   cat package.json | grep "next"
   
   # Should show Next.js in dependencies
   # If shows "expo" instead, you're in mobile-app folder!
   ```

3. **Network issues:**
   ```bash
   # Test internet connection
   ping vercel.com
   
   # Try different network if failing
   ```

---

## Quick Diagnostic

Run this in your terminal to check everything:

```bash
# Where am I?
pwd

# Do I have the right files?
ls -la

# What's in package.json?
cat package.json | grep name

# Is Node.js installed?
node --version

# Is npm working?
npm --version
```

**Expected output for landing-page:**
```
pwd: .../landing-page
ls: package.json, pages/, styles/, next.config.js
name: "bear-phone-landing"
node: v16.0.0 or higher
npm: 8.0.0 or higher
```

---

## Get Help

If none of these solutions work:

1. **Copy error message** (exact text)
2. **Run diagnostic above** (copy output)
3. **Contact support:**
   - Email: iphonebear9@gmail.com
   - WhatsApp: +966 54 823 0051

Include:
- What you were trying to do
- Full error message
- Diagnostic output
- Screenshots (if helpful)

---

## Prevention

To avoid issues in the future:

✅ Always verify you're in the correct directory
✅ Read error messages carefully
✅ Test locally before deploying (`npm run dev`)
✅ Keep Node.js and npm updated
✅ Follow step-by-step guides exactly
✅ Don't skip installation steps

---

**Remember:**
- `landing-page/` folder → Vercel ✅
- `mobile-app/` folder → App Stores ✅
- Never mix them up!
