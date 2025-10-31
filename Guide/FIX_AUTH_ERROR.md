# Fix: Google Sign-In Failed - auth/unauthorized-domain

## The Issue

You're seeing this error:
```
Google Sign-In Failed
Firebase: Error (auth/unauthorized-domain).
```

## Root Cause

Firebase Authentication doesn't have `student-catalogue.web.app` properly authorized, even though the app configuration is correct.

---

## Solution: Add Domain to Firebase Authentication

### Step 1: Go to Firebase Authentication Settings

1. Open this exact URL:
   ```
   https://console.firebase.google.com/project/student-catalogue/authentication/settings
   ```

2. **Scroll down** to the **"Authorized domains"** section

### Step 2: Verify/Add student-catalogue.web.app

You should see these domains:
- ✅ `localhost`
- ✅ `student-catalogue.firebaseapp.com`
- ❓ `student-catalogue.web.app` ← **CHECK THIS ONE**

#### If `student-catalogue.web.app` is MISSING:

1. Click **"Add domain"** button
2. Type exactly: `student-catalogue.web.app`
3. Click **"Add"**
4. **IMPORTANT**: Click **"Save"** or confirm the change

#### If `student-catalogue.web.app` is PRESENT:

Try this fix:
1. Click the **trash/delete icon** next to `student-catalogue.web.app`
2. Confirm deletion
3. Click **"Add domain"** again
4. Type: `student-catalogue.web.app`
5. Click **"Add"**
6. **Save** the changes

### Step 3: Clear Browser Cache

After adding the domain:

**Option A: Hard Refresh**
- Chrome/Edge: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Firefox: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

**Option B: Incognito/Private Mode**
- Open new incognito/private window
- Visit: https://student-catalogue.web.app
- Try Google Sign-In

**Option C: Clear All Cache**
1. Open browser Developer Tools (F12)
2. Right-click the refresh button
3. Select "Empty Cache and Hard Reload"

---

## Additional OAuth Configuration

If the above doesn't work, also check Google Cloud Console:

### Step 1: OAuth Consent Screen

1. Go to: https://console.cloud.google.com/apis/credentials/consent?project=student-catalogue
2. Click **"EDIT APP"**
3. Scroll to **"Authorized domains"** section
4. Ensure you have:
   - `firebaseapp.com`
   - `web.app`
5. Click **"SAVE AND CONTINUE"** through all steps

### Step 2: OAuth Client Configuration

1. Go to: https://console.cloud.google.com/apis/credentials?project=student-catalogue
2. Find your OAuth 2.0 Client ID ending in: `...bgcdau6.apps.googleusercontent.com`
3. Click on it to edit
4. Under **"Authorized JavaScript origins"**, ensure you have:
   ```
   https://student-catalogue.web.app
   https://student-catalogue.firebaseapp.com
   ```
5. Under **"Authorized redirect URIs"**, ensure you have:
   ```
   https://student-catalogue.firebaseapp.com/__/auth/handler
   https://student-catalogue.web.app/__/auth/handler
   ```
6. Click **"SAVE"**

---

## Verification Steps

### 1. Check Firebase Console

```bash
# Open in browser:
https://console.firebase.google.com/project/student-catalogue/authentication/settings

# Verify "Authorized domains" section shows:
✅ localhost
✅ student-catalogue.firebaseapp.com
✅ student-catalogue.web.app  ← This must be present!
```

### 2. Wait for Propagation

After adding domains:
- Wait **2-3 minutes** for changes to propagate
- Firebase/Google systems need time to sync

### 3. Test Sign-In

1. Open incognito window
2. Go to: https://student-catalogue.web.app
3. Click "Sign in with Google"
4. Should work without error

---

## Still Not Working?

### Check These:

1. **Firebase Project**
   ```bash
   # Verify you're on the right project
   firebase projects:list
   # Should show student-catalogue as current
   ```

2. **Deployed Code**
   - Open browser Developer Console (F12)
   - Go to Network tab
   - Reload page
   - Check if JS files are loading from student-catalogue.web.app

3. **Browser Console Errors**
   - Open Developer Console (F12)
   - Go to Console tab
   - Try to sign in
   - Look for any other error messages

4. **Firebase Services**
   - Ensure Authentication is enabled: https://console.firebase.google.com/project/student-catalogue/authentication/providers
   - Ensure Google provider is enabled

---

## Quick Checklist

Complete these in order:

- [ ] Verify Firebase project is `student-catalogue`
- [ ] Go to Firebase Authentication Settings
- [ ] Check "Authorized domains" has `student-catalogue.web.app`
- [ ] If missing, add it
- [ ] Save changes
- [ ] Wait 2-3 minutes
- [ ] Clear browser cache or use incognito
- [ ] Test sign-in at https://student-catalogue.web.app

---

## Screenshots Needed

If still not working, check these screens and verify:

1. **Firebase Authentication → Settings → Authorized domains**
   - Should show student-catalogue.web.app in the list

2. **Google Cloud → OAuth Consent Screen**
   - Should show firebaseapp.com and web.app in authorized domains

3. **Google Cloud → Credentials → OAuth Client**
   - Should show student-catalogue URLs in origins and redirect URIs

---

## Expected Result

After following these steps:
- ✅ Click "Sign in with Google" button
- ✅ Google sign-in popup opens
- ✅ Select your Google account
- ✅ Successfully signed in
- ✅ Redirected to dashboard or profile creation

---

## Why This Happens

Firebase Authentication maintains its own list of authorized domains separate from:
- Your Firebase configuration in code
- Your OAuth client configuration
- Your deployment

All three must be aligned for Google Sign-In to work.

---

**Need Help?**

If error persists after following all steps:
1. Take screenshot of Firebase Authentication → Settings → Authorized domains
2. Take screenshot of browser console errors
3. Check if you can access the Firebase Console for student-catalogue project

---

**Last Updated**: October 30, 2025
**Project**: student-catalogue
**URL**: https://student-catalogue.web.app
