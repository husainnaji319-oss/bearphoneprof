# 🚀 BEAR PHONE - QUICK START GUIDE

**Get your app running in 5 minutes!**

---

## Step 1: Extract & Install (2 minutes)

```bash
# Extract the ZIP file
unzip bear-phone-production.zip
cd bear-phone-app

# Install dependencies
npm install
```

**Expected output:**
- `node_modules/` folder created
- "✓ Installed 150+ packages" message

---

## Step 2: Start Development Server (1 minute)

```bash
npx expo start
```

**You'll see:**
```
Metro waiting on exp://192.168.x.x:8081
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)
```

---

## Step 3: Test on Your Phone (2 minutes)

### iPhone:
1. Open Camera app
2. Point at QR code
3. Tap notification
4. App opens in Expo Go

### Android:
1. Install Expo Go from Play Store
2. Open Expo Go
3. Tap "Scan QR Code"
4. Point at QR code

**First screen you should see:**
- BEAR PHONE logo
- دب فون in Arabic
- Two feature cards:
  - 💰 أنت البائع
  - 🐻 صيد الدب

---

## Step 4: Test Core Features

### Test "أنت البائع" (Sell Phone)
1. Tap the "💰 أنت البائع" card
2. Fill the form:
   - Name: "أحمد محمد"
   - Phone: "0512345678"
   - Device: "iPhone 15 Pro"
   - Battery: "95"
   - Storage: "256GB"
   - Select: "لا" for both questions
3. Tap "إرسال التقييم"
4. ✅ WhatsApp should open with pre-filled message

### Test "صيد الدب" (Bear Hunt)
1. Go back, tap "🐻 صيد الدب" card
2. Fill the form
3. Tap "مشاركة الموقع"
4. Allow location permission
5. ✅ Location should be captured
6. Tap "طلب الخدمة"
7. ✅ WhatsApp opens with location link

---

## ✅ Success Checklist

After testing, you should have:
- [ ] App running on your phone
- [ ] Dark mode interface visible
- [ ] Arabic text displaying correctly (right-to-left)
- [ ] WhatsApp integration working
- [ ] Location services working

---

## 🔧 Troubleshooting

**Problem: QR code doesn't work**
```bash
# Try tunnel mode
npx expo start --tunnel
```

**Problem: Metro bundler stuck**
```bash
# Clear cache
npx expo start --clear
```

**Problem: WhatsApp doesn't open**
- Make sure WhatsApp is installed
- Check phone number format (10 digits)
- Try web WhatsApp fallback

**Problem: Location permission denied**
- Go to phone Settings → BEAR PHONE → Permissions → Location → Allow
- Or use manual location entry field

---

## 📱 Next Steps

### Customize Your App

**1. Update Contact Info**
Edit `src/config/brand.js`:
```javascript
whatsappNumber: 'YOUR_NUMBER_HERE',
email: 'YOUR_EMAIL_HERE',
location: 'YOUR_LOCATION_HERE',
```

**2. Change Colors**
Edit `src/config/theme.js`:
```javascript
accent: '#00D4FF',  // Your brand color
```

**3. Test Changes**
```bash
# App auto-reloads
# Just save the file and check your phone
```

---

## 🏗️ Build for Production

When ready to deploy:

```bash
# Install EAS CLI
npm install -g eas-cli

# Login
npx eas login

# Build for iOS
npx eas build --platform ios

# Build for Android
npx eas build --platform android
```

---

## 📞 Need Help?

**Email:** iphonebear9@gmail.com  
**WhatsApp:** +966548230051

**Documentation:**
- Full README: `README.md`
- Deployment Guide: `DEPLOYMENT_CHECKLIST.md`
- Privacy Policy: `PRIVACY_POLICY.md`
- Terms: `TERMS_AND_CONDITIONS.md`

---

## 🎉 You're Ready!

Your BEAR PHONE app is now running locally. 

**Key Features Working:**
✅ أنت البائع (Sell Phone Module)  
✅ صيد الدب (Bear Hunt VIP Service)  
✅ WhatsApp Click-to-Chat  
✅ GPS Location Sharing  
✅ Arabic-First RTL UI  
✅ Strict Dark Mode  

**Start customizing and prepare for App Store submission!**

---

**BEAR PHONE - Power • Protection • Performance**  
**دب فون - قوة • حماية • أداء**
