# Quick Reference Card - Student Catalogue

## 🚀 Live Application
**URL**: https://student-catalogue.web.app

## 🔑 Project Credentials

### Firebase Project
- **Project ID**: `student-catalogue`
- **Project Number**: `1091135643119`
- **Console**: https://console.firebase.google.com/project/student-catalogue

### Google OAuth
- **Client ID**: `1091135643119-b3ht0dkmp4tbi6qr3g43df2s0bgcdau6.apps.googleusercontent.com`

## 📝 Quick Commands

### Development
```bash
# Start development server
npm start
# or
npx expo start

# Start web only
npx expo start --web
```

### Build
```bash
# Build for production
npx expo export --platform web

# Clear cache and build
npx expo export --platform web --clear
```

### Deploy
```bash
# Deploy everything
firebase deploy

# Deploy hosting only
firebase deploy --only hosting

# Deploy Firestore rules only
firebase deploy --only firestore
```

### Verify Environment
```bash
# Check Firebase project
cat .firebaserc

# Check environment variables
cat .env | grep student-catalogue

# Run cleanup script
./cleanup-old-firebase-env.sh

# Check for old references
grep -r 'classroom-dashboard-3a8c9' src/
```

## 🔧 Troubleshooting

### Google Sign-In Error
```
Error: auth/unauthorized-domain
```
**Fix**: Add domain to Firebase Authentication → Settings → Authorized domains

### Build Using Wrong Config
```bash
# Clear all caches
rm -rf .expo dist node_modules/.cache

# Rebuild
npx expo export --platform web --clear
```

### Environment Variables Not Working
```bash
# Check shell environment
env | grep EXPO_PUBLIC_FIREBASE

# If old values appear, restart terminal
# Or run cleanup script
./cleanup-old-firebase-env.sh
```

## 📋 Testing Checklist

After deployment:
- [ ] Visit https://student-catalogue.web.app
- [ ] Test Google Sign-In
- [ ] Create test student with Register Number
- [ ] Verify caste category shows "NT"
- [ ] Test CRUD operations
- [ ] Export to CSV

## 📁 Important Files

| File | Purpose |
|------|---------|
| `src/config/firebase.ts` | Firebase configuration |
| `.env` | Environment variables |
| `.firebaserc` | Firebase project mapping |
| `firestore.rules` | Database security rules |
| `firebase.json` | Firebase hosting config |

## 📚 Documentation

- `README.md` - Complete project documentation
- `CONNECTION_VERIFICATION.md` - Connection analysis
- `MIGRATION_COMPLETE.md` - Migration details
- `cleanup-old-firebase-env.sh` - Environment checker

## 🆘 Common Issues

| Issue | Solution |
|-------|----------|
| Auth error | Check authorized domains |
| Old config in build | Restart terminal, clear caches |
| Deploy fails | Check Firebase project with `firebase use` |
| Google Sign-In fails | Verify OAuth client origins |

## 📞 Quick Links

- **Live App**: https://student-catalogue.web.app
- **Firebase Console**: https://console.firebase.google.com/project/student-catalogue
- **Google Cloud Console**: https://console.cloud.google.com/apis/credentials?project=student-catalogue

---

**Last Updated**: October 30, 2025
**Project Status**: ✅ Live & Ready
