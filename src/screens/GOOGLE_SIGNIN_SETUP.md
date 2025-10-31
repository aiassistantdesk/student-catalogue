# Google Sign-In Implementation Guide

This document explains the **dual Google Sign-In** implementation in your Classroom Dashboard app.

## 🎯 What's Implemented

Your app now supports **TWO** methods of Google Sign-In:

### 1. **Google One Tap** (Auto-popup) ⚡
- Automatically shows when user visits the login page
- **Only works on web browsers**
- Appears as a small popup in the top-right corner
- One-click sign-in if user is already signed into Google
- Can be dismissed without blocking the page

### 2. **Traditional Google Sign-In** (Button click) 🔘
- User clicks "Sign in with Google" button
- **Works on all platforms** (Web, iOS, Android)
- Opens Google Sign-In popup/redirect flow
- Always available as a fallback option

## 📱 Platform Support

| Method | Web | iOS | Android |
|--------|-----|-----|---------|
| One Tap | ✅ | ❌ | ❌ |
| Button | ✅ | ✅ | ✅ |

## 🧪 How to Test

### On Web (localhost):

1. **Open your app** in the browser
   - The dev server should be running on `http://localhost:8081`
   - Navigate to the login page

2. **Look for the One Tap prompt**
   - Check the **top-right corner** of the page
   - You should see a Google One Tap popup with your Google account(s)
   - If you don't see it, check the browser console for errors

3. **Test both methods:**
   - **Option A:** Click the One Tap prompt to sign in instantly
   - **Option B:** Click the "Sign in with Google" button for traditional flow

### On Mobile (iOS/Android):

1. Build and run the app on a device/simulator
2. Only the "Sign in with Google" button will appear
3. Click it to trigger the standard Google Sign-In flow

## 🔍 Troubleshooting One Tap

If the One Tap prompt **doesn't appear**, check these common issues:

### 1. **Check Browser Console**
Open DevTools (F12) and look for errors related to:
- `google-gsi-script`
- `accounts.google.com`
- CORS errors

### 2. **Authorized Origins**
Make sure your Google Cloud Console has the correct origins:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select project: `student-catalogue`
3. Navigate to: **APIs & Services** → **Credentials**
4. Edit your OAuth 2.0 Client ID
5. Under **Authorized JavaScript origins**, add:
   - `http://localhost:8081`
   - `http://localhost:19006` (Expo default)
   - Your production domain (when deployed)

### 3. **Authorized Redirect URIs**
Also add these to **Authorized redirect URIs**:
- `http://localhost:8081/__/auth/handler`
- `http://localhost:19006/__/auth/handler`
- Your production domain + `/__/auth/handler`

### 4. **One Tap Cooldown**
Google One Tap has a cooldown period. If you:
- Dismissed it recently
- Clicked "X" on the prompt
- Failed authentication

Then it won't show again for a while (up to 2 weeks). To reset:
- Clear browser cookies for `accounts.google.com`
- Use Incognito/Private browsing mode
- Or just use the button instead

### 5. **Third-Party Cookies**
Some browsers block third-party cookies by default:
- **Safari:** Disable "Prevent cross-site tracking"
- **Chrome:** Allow third-party cookies for `accounts.google.com`
- **Firefox:** Similar settings in Privacy

## 📝 Code Structure

### Files Modified/Created:

1. **[src/components/auth/OneTapSignIn.tsx](src/components/auth/OneTapSignIn.tsx)**
   - Loads Google Identity Services script dynamically
   - Initializes and displays One Tap prompt
   - Handles credential response and Firebase auth

2. **[src/services/auth.ts](src/services/auth.ts)**
   - Added `signInWithOneTap()` function
   - Imports `signInWithCredential` for One Tap flow

3. **[src/config/firebase.ts](src/config/firebase.ts)**
   - Exported `GOOGLE_CLIENT_ID` constant
   - Used by both sign-in methods

4. **[src/screens/LoginScreen.tsx](src/screens/LoginScreen.tsx)**
   - Renders `<OneTapSignIn>` component (web only)
   - Shows manual "Sign in with Google" button (all platforms)
   - Displays helper text about One Tap

## 🔒 Security Notes

- Both methods use Firebase Authentication
- **100% free** on Firebase Spark plan
- Secure Firestore rules already deployed
- Client ID is safe to expose (it's public)
- All auth happens server-side via Firebase

## 🎨 User Experience

### First-time User:
1. Sees One Tap prompt + manual button
2. Clicks either option
3. Selects Google account
4. Redirected to CreateTeacherScreen for profile setup

### Returning User:
1. One Tap recognizes their Google account
2. One-click sign-in (no account selection needed)
3. Directly to Dashboard

### If One Tap is dismissed:
1. Prompt disappears
2. Manual button still works
3. No error messages shown (by design)

## 🚀 Production Deployment

Before deploying to production:

1. **Add production domain** to Google Cloud Console:
   - Authorized JavaScript origins: `https://yourdomain.com`
   - Authorized redirect URIs: `https://yourdomain.com/__/auth/handler`

2. **Update environment variables** (optional):
   - Set `EXPO_PUBLIC_GOOGLE_CLIENT_ID` in your `.env` file
   - Currently using hardcoded fallback for development

3. **Test on production**:
   - One Tap works better on HTTPS domains
   - Test both sign-in methods
   - Verify cookie settings

## 💡 Tips

- **One Tap is complementary**, not replacement - always keep the button
- **Don't show error** if One Tap fails - user can use button
- **Incognito mode** is great for testing One Tap behavior
- **Mobile apps** don't support One Tap - that's expected
- **Cooldown period** is Google's feature - can't be disabled

## 📚 References

- [Google Identity Services](https://developers.google.com/identity/gsi/web)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [One Tap Documentation](https://developers.google.com/identity/gsi/web/guides/overview)

## ✅ Current Status

- ✅ One Tap script loads dynamically
- ✅ Firebase integration complete
- ✅ Manual button fallback working
- ✅ Platform detection (web-only for One Tap)
- ✅ Toast notifications for both methods
- ✅ Error handling
- ✅ Cleanup on unmount

## 🐛 Known Issues

None currently. If you encounter issues, check:
1. Browser console for errors
2. Google Cloud Console credentials
3. Third-party cookie settings
4. One Tap cooldown period
