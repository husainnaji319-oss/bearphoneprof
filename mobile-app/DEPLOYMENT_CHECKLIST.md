# 🚀 BEAR PHONE - Pre-Deployment Checklist

Use this checklist before submitting to App Store and Google Play.

---

## ✅ Development Phase

### Code Quality
- [ ] All features tested on real devices (iOS + Android)
- [ ] No console errors or warnings
- [ ] All images optimized (<500KB each)
- [ ] RTL layout verified on Arabic UI
- [ ] Dark mode properly implemented
- [ ] Forms validate all inputs correctly

### Core Features
- [ ] "أنت البائع" (Sell Phone) fully functional
- [ ] "صيد الدب" (Bear Hunt) fully functional
- [ ] WhatsApp integration tested and working
- [ ] Location services tested (permission + GPS)
- [ ] Cart and checkout flow working
- [ ] Order history saves locally
- [ ] Admin panel PIN protection working

### Configuration
- [ ] `src/config/brand.js` - WhatsApp number verified
- [ ] `src/config/brand.js` - Email updated
- [ ] `src/config/brand.js` - Location correct
- [ ] `app.json` - Bundle IDs correct
  - iOS: `com.bearphone.emporium`
  - Android: `com.bearphone.emporium`
- [ ] `app.json` - Version number set (1.0.0)

---

## ✅ Assets Phase

### App Icon
- [ ] 1024x1024 PNG (iOS)
- [ ] 512x512 PNG (Android)
- [ ] Adaptive icon created (Android)
- [ ] Dark background, BEAR PHONE logo visible

### Splash Screen
- [ ] 2048x2048 PNG
- [ ] Dark background (#000000)
- [ ] BEAR PHONE logo centered
- [ ] Tested on multiple screen sizes

### Screenshots (Required for App Stores)
- [ ] iPhone 6.5" (1242 x 2688) - 5 screenshots
- [ ] iPhone 5.5" (1242 x 2208) - 5 screenshots  
- [ ] iPad Pro 12.9" (2048 x 2732) - 5 screenshots
- [ ] Android Phone - 5 screenshots
- [ ] Android Tablet - 5 screenshots

**Screenshot Content Ideas:**
1. Home screen with logo
2. "أنت البائع" form
3. "صيد الدب" feature
4. Product browsing
5. Order confirmation

---

## ✅ Legal Documents

### Privacy Policy
- [ ] Hosted publicly (GitHub Pages / your website)
- [ ] URL added to `app.json`
- [ ] Both English and Arabic versions
- [ ] Covers: data collection, WhatsApp, location, storage
- [ ] Contact information included

### Terms and Conditions
- [ ] Hosted publicly
- [ ] URL added to `app.json`
- [ ] Both English and Arabic versions
- [ ] Covers: trade-in, VIP service, warranties
- [ ] Saudi law specified as governing law

---

## ✅ App Store Submission (iOS)

### Apple Developer Account
- [ ] Account created ($99/year)
- [ ] Team ID obtained
- [ ] Certificates configured in EAS
- [ ] Provisioning profiles created

### App Store Connect
- [ ] App created in App Store Connect
- [ ] App Name: "BEAR PHONE"
- [ ] Subtitle: "دب فون - أجهزة Apple"
- [ ] Primary Category: Shopping
- [ ] Secondary Category: Business (optional)
- [ ] Age Rating: 4+

### Metadata (Arabic Primary)
- [ ] Description (Arabic) - 4000 char max
- [ ] Description (English) - 4000 char max
- [ ] Keywords (Arabic): "آيفون, أجهزة آبل, بيع جهاز, إصلاح"
- [ ] Keywords (English): "iPhone, Apple, sell phone, repair"
- [ ] Support URL: your website or WhatsApp link
- [ ] Marketing URL: bit.ly/Bearphone

### Build Upload
- [ ] Run: `npx eas build --platform ios --profile production`
- [ ] Upload to App Store Connect
- [ ] Select build for submission
- [ ] Add "What's New" text (Arabic + English)

---

## ✅ Google Play Submission (Android)

### Google Play Console
- [ ] Account created ($25 one-time)
- [ ] App created
- [ ] Package name: `com.bearphone.emporium`

### Store Listing (Arabic Primary)
- [ ] App name: "BEAR PHONE - دب فون"
- [ ] Short description (80 char): "متجر أجهزة Apple الموثوق"
- [ ] Full description (4000 char): Detailed Arabic description
- [ ] Category: Shopping
- [ ] Content rating: Everyone

### Graphics
- [ ] Hi-res icon (512x512)
- [ ] Feature graphic (1024x500) - required
- [ ] Phone screenshots (minimum 2)
- [ ] 7-inch tablet screenshots (optional)
- [ ] 10-inch tablet screenshots (optional)

### Build Upload
- [ ] Run: `npx eas build --platform android --profile production`
- [ ] Upload AAB to Google Play Console
- [ ] Select "Internal testing" track first
- [ ] Test with testers
- [ ] Promote to "Production" when ready

---

## ✅ Marketing Setup

### bit.ly Configuration
- [ ] Account created at bit.ly
- [ ] Custom short link: `bit.ly/Bearphone`
- [ ] iOS redirect: App Store URL (after approval)
- [ ] Android redirect: Google Play URL (after approval)
- [ ] Desktop redirect: WhatsApp Business link

### QR Code
- [ ] Generated for bit.ly/Bearphone
- [ ] Printed for storefront
- [ ] Added to business cards
- [ ] Added to social media

### Social Media
- [ ] Instagram post announcing app
- [ ] WhatsApp Business status update
- [ ] Share with existing customers

---

## ✅ Post-Launch

### Monitoring
- [ ] Install analytics (Firebase recommended)
- [ ] Monitor crash reports
- [ ] Track WhatsApp conversion rate
- [ ] Read and respond to reviews

### Support
- [ ] Set up email autoresponder
- [ ] WhatsApp Business hours configured
- [ ] FAQ document created
- [ ] Training for staff on app features

### Updates
- [ ] Plan first update (bug fixes)
- [ ] Gather user feedback
- [ ] Prioritize feature requests

---

## 🎯 Final Checks Before Submission

### Test on Real Devices
- [ ] iPhone (latest iOS)
- [ ] Android (Samsung/Pixel)
- [ ] iPad (optional)

### Test All User Flows
- [ ] Download app → Open → See home screen
- [ ] Navigate to "أنت البائع" → Fill form → Send to WhatsApp
- [ ] Navigate to "صيد الدب" → Share location → Send to WhatsApp
- [ ] Browse products → Add to cart → Checkout
- [ ] View order history

### Permissions
- [ ] Location permission prompt shows correct Arabic text
- [ ] Location permission denial handled gracefully
- [ ] WhatsApp not installed scenario handled

### Network Conditions
- [ ] App works on WiFi
- [ ] App works on 4G/5G
- [ ] App handles offline state gracefully

---

## 📞 Support Contacts

**Technical Issues:**
- Developer: [Your Contact]

**Business Questions:**
- Email: iphonebear9@gmail.com
- WhatsApp: +966548230051

---

## 🎉 Launch Day Plan

1. **Submit to stores** (both platforms same day if possible)
2. **Configure bit.ly** redirect once approved
3. **Announce on social media** with QR code
4. **Email existing customers** with download link
5. **Update WhatsApp Business** profile with app link
6. **Monitor** first 24 hours closely

---

**Good luck with your launch! 🚀**

*After approval, bit.ly/Bearphone will be your main marketing link.*
