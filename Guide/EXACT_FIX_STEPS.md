# EXACT Steps to Fix auth/unauthorized-domain Error

## You're Looking at the Wrong Page!

The screenshots show **Project Settings** page, but you need **Authentication Settings** page.

---

## ✅ EXACT STEPS - Follow These Precisely

### Step 1: Navigate to Authentication Settings

**DO NOT** go to Project Settings!

Instead, click this exact URL or follow the navigation:

**Direct Link:**
```
https://console.firebase.google.com/project/student-catalogue/authentication/settings
```

**OR Manual Navigation:**
1. In Firebase Console sidebar (left side)
2. Click **"Authentication"** (with shield icon)
3. Click **"Settings"** tab at the top
4. **Scroll down** to find **"Authorized domains"** section

---

### Step 2: Check Authorized Domains

In the **Authentication → Settings** page, scroll down to find a section called:

```
┌─────────────────────────────────────────────┐
│  Authorized domains                         │
│                                             │
│  For security, to use phone, Google or     │
│  third-party authentication, domains need  │
│  to be authorised for OAuth redirects.     │
│  Learn more ↗                              │
│                                             │
│  [Add domain] button                       │
│                                             │
│  Authorised domain          Type           │
│  ─────────────────────────────────────     │
│  localhost                  Default        │
│  student-catalogue.         Default        │
│    firebaseapp.com                         │
│  ??? ← CHECK IF student-catalogue.web.app │
│       IS HERE                              │
└─────────────────────────────────────────────┘
```

---

### Step 3: Add student-catalogue.web.app

If `student-catalogue.web.app` is **MISSING** from the list:

1. Click the **"Add domain"** button
2. A text box will appear
3. Type exactly: `student-catalogue.web.app`
4. Press Enter or click Add
5. The domain should now appear in the list

**IMPORTANT**: Make sure there are NO spaces, NO https://, just:
```
student-catalogue.web.app
```

---

### Step 4: Verify All Three Domains Are Present

After adding, you should see **exactly these three domains**:

| Authorised domain | Type |
|-------------------|------|
| localhost | Default |
| student-catalogue.firebaseapp.com | Default |
| student-catalogue.web.app | Default |

---

### Step 5: Wait and Test

1. **Wait 2-3 minutes** (important - changes need to propagate)

2. **Open Incognito Window**:
   - Chrome: Ctrl+Shift+N (Windows) or Cmd+Shift+N (Mac)
   - Firefox: Ctrl+Shift+P (Windows) or Cmd+Shift+P (Mac)

3. **Go to**: https://student-catalogue.web.app

4. **Click**: "Sign in with Google"

5. **Expected**: Google sign-in popup should open without error

---

## 📸 Screenshot Guide

### WRONG PAGE (What you showed):
```
Firebase Console → ⚙️ Project Settings → General
```
This shows API keys and project info - NOT where you add authorized domains for auth!

### CORRECT PAGE (Where you need to go):
```
Firebase Console → 🛡️ Authentication → Settings tab
```
This has the "Authorized domains" section you need!

---

## Visual Navigation

```
Firebase Console
├── 🏠 Dashboard
├── 🛡️ Authentication  ← CLICK HERE
│   ├── Users
│   ├── Sign-in method
│   └── Settings  ← THEN CLICK HERE
│       └── Scroll down to "Authorized domains"  ← THIS IS WHERE YOU ADD THE DOMAIN
│
├── ☁️ Firestore Database
├── 📦 Storage
└── ⚙️ Project settings (← You are here now - WRONG PAGE!)
```

---

## Common Mistakes

❌ **Wrong**: Going to Project Settings → General
✅ **Right**: Going to Authentication → Settings

❌ **Wrong**: Adding `https://student-catalogue.web.app`
✅ **Right**: Adding `student-catalogue.web.app` (no https://)

❌ **Wrong**: Adding to Google Cloud Console only
✅ **Right**: Adding to Firebase Authentication → Settings

❌ **Wrong**: Testing immediately after adding
✅ **Right**: Wait 2-3 minutes, then test in incognito

---

## If Still Not Working

After following the exact steps above, if you still see the error:

1. Take a screenshot of **Authentication → Settings → Authorized domains** section
2. Take a screenshot of the browser error (F12 console)
3. Share both screenshots

---

## Quick Verification

Run this command to verify your deployment is correct:
```bash
curl -s https://student-catalogue.web.app/_expo/static/js/web/index-*.js 2>/dev/null | grep -o 'authDomain:"[^"]*"' | head -1
```

Should show:
```
authDomain:"student-catalogue.firebaseapp.com"
```

If it shows classroom-dashboard, then the deployment has an issue.
If it shows student-catalogue, then it's just the authorized domains config.

---

**The Fix is Simple**: Just add the domain in the right place!

**Right Place**: Authentication → Settings → Authorized domains
**Wrong Place**: Project Settings (where you are now)

---

**Next**: Click the Authentication menu item in Firebase Console sidebar!
