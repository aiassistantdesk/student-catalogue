# Fix "Can't continue with google.com" Error

## 🔴 The Problem

You're seeing this error when trying to use Google One Tap:
```
Can't continue with google.com
Something went wrong
```

This happens because **your localhost URL is not authorized** in Google Cloud Console.

## ✅ The Solution (5 minutes)

Follow these exact steps:

---

### Step 1: Open Google Cloud Console

Click this link: **[Google Cloud Console - Credentials](https://console.cloud.google.com/apis/credentials?project=student-catalogue)**

(This will take you directly to your project's credentials page)

---

### Step 2: Find Your OAuth Client ID

On the credentials page, look for:

**OAuth 2.0 Client IDs** section

You should see an entry like:
- **Type:** Web client
- **Name:** Web client (auto created by Google Service)
- **Client ID:** `1091135643119-r3ltjg4pbpb8adf8r5p7rgqhq81sn7hg.apps.googleusercontent.com`

Click the **pencil icon (✏️)** on the right side to edit it.

---

### Step 3: Add Authorized JavaScript Origins

Scroll down to the section: **Authorized JavaScript origins**

Click **"+ ADD URI"** and add these **one by one**:

```
http://localhost:8081
```

```
http://localhost:19006
```

```
http://localhost:3000
```

```
https://student-catalogue.web.app
```

```
https://student-catalogue.firebaseapp.com
```

**Important:**
- No trailing slashes (`/`)
- Use `http://` for localhost
- Use `https://` for production domains

---

### Step 4: Add Authorized Redirect URIs

Scroll down to: **Authorized redirect URIs**

Click **"+ ADD URI"** and add these **one by one**:

```
http://localhost:8081/__/auth/handler
```

```
http://localhost:19006/__/auth/handler
```

```
http://localhost:3000/__/auth/handler
```

```
https://student-catalogue.web.app/__/auth/handler
```

```
https://student-catalogue.firebaseapp.com/__/auth/handler
```

**Important:**
- Include `/__/auth/handler` at the end
- This is Firebase's auth handler path

---

### Step 5: Save Changes

1. Scroll to the bottom of the page
2. Click the blue **"SAVE"** button
3. Wait for the confirmation message: "OAuth client updated"

---

### Step 6: Wait for Propagation (1-2 minutes)

Google needs time to propagate these changes:
- Wait **1-2 minutes**
- Meanwhile, you can grab a coffee ☕

---

### Step 7: Clear Browser Cache

In your browser:
1. Press **Cmd+Shift+Delete** (Mac) or **Ctrl+Shift+Delete** (Windows)
2. Select "Cookies and other site data"
3. Select "Cached images and files"
4. Click "Clear data"

**OR use Incognito Mode:**
- Press **Cmd+Shift+N** (Chrome) or **Cmd+Shift+P** (Firefox)
- Open your app in incognito: `http://localhost:8081`

---

### Step 8: Test One Tap Again

1. Go to: `http://localhost:8081`
2. You should see the login page
3. Look for the **One Tap prompt in the top-right corner**
4. Click it to sign in

The error should now be **gone**! ✅

---

## 📸 Visual Guide

Here's what your OAuth client should look like after setup:

### Authorized JavaScript origins:
```
✅ http://localhost:8081
✅ http://localhost:19006
✅ http://localhost:3000
✅ https://student-catalogue.web.app
✅ https://student-catalogue.firebaseapp.com
```

### Authorized redirect URIs:
```
✅ http://localhost:8081/__/auth/handler
✅ http://localhost:19006/__/auth/handler
✅ http://localhost:3000/__/auth/handler
✅ https://student-catalogue.web.app/__/auth/handler
✅ https://student-catalogue.firebaseapp.com/__/auth/handler
```

---

## 🐛 Still Not Working?

### Check Your Current URL

Look at your browser's address bar. Make sure you're accessing:
- `http://localhost:8081` (NOT `localhost:19006` or another port)
- If you're on a different port, add that specific URL to the authorized origins

### Check Browser Console for Details

1. Open DevTools: Press **F12**
2. Go to the **Console** tab
3. Look for errors containing:
   - `origin_mismatch`
   - `redirect_uri_mismatch`
   - The actual URL causing the issue

### Try the Manual Button

If One Tap still doesn't work:
- Use the **"Sign in with Google"** button on the login page
- This uses a different authentication flow that's more forgiving
- It works exactly the same way, just requires one extra click

---

## ✅ Expected Behavior After Fix

1. **One Tap prompt appears** in the top-right corner when you load the login page
2. You can **click the prompt** to sign in with one click
3. **OR** you can click the "Sign in with Google" button as usual
4. Both methods work perfectly!

---

## 📝 Summary

The error happens because:
- Google One Tap requires **explicit authorization** of origins
- Your localhost URL wasn't in the allowed list
- After adding it, Google allows One Tap to show

This is a **one-time setup**. Once configured, One Tap will work on:
- All localhost ports you added
- Your production domain
- For all users

---

## 🎯 Quick Links

- [Google Cloud Console](https://console.cloud.google.com/apis/credentials?project=student-catalogue)
- [Firebase Console](https://console.firebase.google.com/project/student-catalogue/overview)
- [Your App (Localhost)](http://localhost:8081)
- [Your App (Production)](https://student-catalogue.web.app)

---

Need more help? Check the [GOOGLE_SIGNIN_SETUP.md](GOOGLE_SIGNIN_SETUP.md) file for detailed troubleshooting!
