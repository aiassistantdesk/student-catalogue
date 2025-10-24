# Quick Start Guide 🚀

## Deploy Your Web App (5 minutes)

```bash
# 1. Login to Firebase
firebase login

# 2. Deploy to web
firebase deploy --only hosting

# 3. Visit your live site
# https://classroom-dashboard-3a8c9.web.app
```

## Enable Google Sign-In

1. Go to [Firebase Console](https://console.firebase.google.com/project/classroom-dashboard-3a8c9/authentication/providers)
2. Click "Get Started" (if needed)
3. Enable "Google" provider
4. Save changes
5. Add your hosting domain to authorized domains

## Build Mobile Apps

### Android APK (direct install)

```bash
# 1. Install EAS CLI
npm install -g eas-cli

# 2. Login
eas login

# 3. Build APK
eas build --platform android --profile preview

# 4. Download APK from link provided
```

### iOS IPA (requires Apple account)

```bash
# Build IPA
eas build --platform ios --profile preview

# Follow prompts for Apple credentials
```

## Test Your App

### Web
Visit: https://classroom-dashboard-3a8c9.web.app

### Mobile
1. Download APK/IPA from EAS dashboard
2. Install on device
3. Test features

## Common Commands

```bash
# Rebuild web version
npx expo export --platform web

# Redeploy web
firebase deploy --only hosting

# Check Firebase login
firebase projects:list

# View EAS builds
eas build:list

# Deploy security rules
firebase deploy --only firestore:rules
firebase deploy --only storage
```

## Troubleshooting

**Can't login to Firebase?**
```bash
firebase logout
firebase login
```

**EAS build fails?**
```bash
# Make sure you're logged in
eas whoami

# Re-login if needed
eas logout
eas login
```

**Google Sign-In not working?**
- Enable Google provider in Firebase Console
- Add your hosting domain to authorized domains
- Check Firebase config in .env

## Need Help?

- 📚 Full Guide: [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)
- ✅ Setup Details: [SETUP_COMPLETE.md](SETUP_COMPLETE.md)
- 🔥 Firebase Console: https://console.firebase.google.com/project/classroom-dashboard-3a8c9
- 📱 EAS Dashboard: https://expo.dev

## Your URLs

- **Web App**: https://classroom-dashboard-3a8c9.web.app
- **Firebase Console**: https://console.firebase.google.com/project/classroom-dashboard-3a8c9
- **Firebase Auth**: https://console.firebase.google.com/project/classroom-dashboard-3a8c9/authentication
- **Firebase Storage**: https://console.firebase.google.com/project/classroom-dashboard-3a8c9/storage
- **Firebase Hosting**: https://console.firebase.google.com/project/classroom-dashboard-3a8c9/hosting

---

**Ready to deploy?** Just run: `firebase login && firebase deploy --only hosting`
