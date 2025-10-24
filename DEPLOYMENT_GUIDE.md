# Deployment Guide

This guide will help you deploy your Classroom Dashboard app to Firebase Hosting and build mobile apps.

## Prerequisites

- Firebase CLI installed (✅ Already installed)
- Expo project configured (✅ Already configured)
- Firebase project created (✅ classroom-dashboard-3a8c9)

## Part 1: Deploy Web App to Firebase Hosting

### Step 1: Login to Firebase

```bash
firebase login
```

This will open a browser window for you to authenticate with your Google account (the one that owns the Firebase project).

### Step 2: Verify Project Configuration

```bash
firebase projects:list
```

Make sure `classroom-dashboard-3a8c9` is in the list.

### Step 3: Deploy to Firebase Hosting

```bash
firebase deploy --only hosting
```

This will deploy your web app to:
- **Production URL**: `https://classroom-dashboard-3a8c9.web.app`
- **Alternative URL**: `https://classroom-dashboard-3a8c9.firebaseapp.com`

### Step 4: View Your Live Website

After deployment completes, visit your hosting URL to see your live website!

## Part 2: Build Mobile Apps (APK & IPA)

### Step 1: Install EAS CLI

```bash
npm install -g eas-cli
```

### Step 2: Login to Expo

```bash
eas login
```

If you don't have an Expo account, create one at https://expo.dev

### Step 3: Configure Your Project

```bash
eas build:configure
```

This will create an `eas.json` file (✅ Already created for you).

### Step 4: Build Android APK

To build an APK file that can be distributed directly:

```bash
eas build --platform android --profile preview
```

**What happens:**
- EAS will build your app on their servers
- You'll get a download link when the build completes
- Download the APK file and share it with users
- Users can install it directly on Android devices (sideloading)

**Note**: For Google Play Store, use `--profile production` instead.

### Step 5: Build iOS IPA (requires Apple Developer Account)

To build an IPA file:

```bash
eas build --platform ios --profile preview
```

**What happens:**
- EAS will build your app on their servers
- Requires Apple Developer credentials
- You'll get a download link when the build completes
- Download the IPA file

**Distribution options:**
- TestFlight (easiest for beta testing)
- Ad-hoc distribution (limited devices)
- App Store (production)

**Note**: iOS builds require an Apple Developer Account ($99/year).

### Step 6: Monitor Build Progress

Check your builds at: https://expo.dev/accounts/[your-account]/projects/classroom-dashboard/builds

## Part 3: Update Firestore Security Rules

If you haven't already, update your Firestore security rules:

```bash
firebase deploy --only firestore:rules
```

This ensures that only authenticated users can access their data.

## Part 4: Configure Firebase Storage Rules

Create `storage.rules` file (if you plan to use storage for images):

```bash
firebase deploy --only storage
```

## Quick Reference Commands

### Web Deployment
```bash
# Rebuild web version
npx expo export --platform web

# Deploy to Firebase Hosting
firebase deploy --only hosting
```

### Mobile Builds
```bash
# Build Android APK (direct install)
eas build --platform android --profile preview

# Build Android AAB (Google Play)
eas build --platform android --profile production

# Build iOS IPA
eas build --platform ios --profile preview

# Check build status
eas build:list
```

### Firebase Commands
```bash
# View deployment status
firebase hosting:sites:list

# View hosting URL
firebase hosting:channel:open live

# Rollback deployment
firebase hosting:rollback
```

## Troubleshooting

### Web Deployment Issues

**Problem**: "Permission denied" error
**Solution**: Run `firebase login:add` and authenticate

**Problem**: 404 errors on refresh
**Solution**: Already configured in `firebase.json` with rewrites

### Mobile Build Issues

**Problem**: "Not authenticated" error
**Solution**: Run `eas login` first

**Problem**: Android build fails
**Solution**: Check `eas.json` configuration and Android package name in `app.json`

**Problem**: iOS build requires credentials
**Solution**: Provide Apple Developer credentials or let EAS manage them

## Environment Variables

For production deployment, you can set environment variables:

```bash
# Set in EAS
eas secret:create --name EXPO_PUBLIC_FIREBASE_API_KEY --value "your-api-key"
```

## Next Steps

1. ✅ Complete Firebase login
2. ✅ Deploy web app
3. ✅ Test authentication (Google Sign-In)
4. ✅ Build Android APK
5. ✅ Build iOS IPA (optional, requires Apple account)
6. ✅ Share download links with users

## Support

- Firebase Hosting docs: https://firebase.google.com/docs/hosting
- EAS Build docs: https://docs.expo.dev/build/introduction/
- Expo forums: https://forums.expo.dev/
