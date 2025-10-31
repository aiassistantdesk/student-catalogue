# Fix OAuth Client - Add Authorized Domains

## The Issue

Your Firebase project is correctly configured with the right Web Client ID:
```
1091135643119-b3ht0dkmp4tbi6qr3g43df2s0bgcdau6.apps.googleusercontent.com
```

BUT this OAuth client needs to have the correct authorized domains in Google Cloud Console.

---

## Step 1: Go to Google Cloud Console

Click this link:
```
https://console.cloud.google.com/apis/credentials?project=student-catalogue
```

---

## Step 2: Find Your OAuth Client

Look for the OAuth 2.0 Client ID ending in:
```
...b3ht0dkmp4tbi6qr3g43df2s0bgcdau6.apps.googleusercontent.com
```

Click on it to edit.

---

## Step 3: Update Authorized JavaScript Origins

In the **"Authorized JavaScript origins"** section, make sure you have:

```
https://student-catalogue.web.app
https://student-catalogue.firebaseapp.com
http://localhost:19006
http://localhost:8081
```

### To Add:
1. Click **"+ ADD URI"** under "Authorized JavaScript origins"
2. Add each URL above (one at a time)
3. Make sure to include `https://` for production URLs

---

## Step 4: Update Authorized Redirect URIs

In the **"Authorized redirect URIs"** section, make sure you have:

```
https://student-catalogue.firebaseapp.com/__/auth/handler
https://student-catalogue.web.app/__/auth/handler
http://localhost:19006
http://localhost:8081
```

### To Add:
1. Click **"+ ADD URI"** under "Authorized redirect URIs"
2. Add each URL above (one at a time)

---

## Step 5: Save

Click the **"SAVE"** button at the bottom of the page.

---

## Step 6: Also Check OAuth Consent Screen

Go to:
```
https://console.cloud.google.com/apis/credentials/consent?project=student-catalogue
```

1. Click **"EDIT APP"**
2. Scroll to **"Authorized domains"** section
3. Make sure you have:
   - `firebaseapp.com`
   - `web.app`
4. Click **"SAVE AND CONTINUE"** through all steps

---

## Step 7: MOST IMPORTANT - Firebase Authentication Settings

Go to:
```
https://console.firebase.google.com/project/student-catalogue/authentication/settings
```

Scroll down to **"Authorized domains"** section.

Make sure you have:
- ✅ `localhost`
- ✅ `student-catalogue.firebaseapp.com`
- ✅ `student-catalogue.web.app` ← **THIS IS CRITICAL!**

If `student-catalogue.web.app` is missing:
1. Click **"Add domain"**
2. Type: `student-catalogue.web.app`
3. Press Enter

---

## Step 8: Wait and Test

1. **Wait 2-3 minutes** for all changes to propagate
2. **Clear browser cache** or open incognito window
3. Go to: https://student-catalogue.web.app
4. Try Google Sign-In

---

## Expected OAuth Client Configuration

### Authorized JavaScript origins:
```
https://student-catalogue.web.app
https://student-catalogue.firebaseapp.com
http://localhost:19006
http://localhost:8081
```

### Authorized redirect URIs:
```
https://student-catalogue.firebaseapp.com/__/auth/handler
https://student-catalogue.web.app/__/auth/handler
http://localhost:19006
http://localhost:8081
```

### OAuth Consent Screen Authorized Domains:
```
firebaseapp.com
web.app
```

### Firebase Authentication Authorized Domains:
```
localhost
student-catalogue.firebaseapp.com
student-catalogue.web.app
```

---

## Quick Verification Checklist

- [ ] OAuth Client ID ends in `...bgcdau6.apps.googleusercontent.com`
- [ ] Authorized JavaScript origins include `student-catalogue.web.app`
- [ ] Authorized redirect URIs include `student-catalogue.web.app/__/auth/handler`
- [ ] OAuth consent screen has `web.app` and `firebaseapp.com` domains
- [ ] Firebase Authentication Settings has `student-catalogue.web.app` in authorized domains
- [ ] Waited 2-3 minutes after saving
- [ ] Tested in incognito mode

---

## If Still Not Working

The `auth/unauthorized-domain` error means one of these is missing:
1. `student-catalogue.web.app` in Firebase Authentication → Settings → Authorized domains
2. `https://student-catalogue.web.app` in OAuth Client → Authorized JavaScript origins
3. Need to wait longer (can take up to 5 minutes to propagate)

The MOST COMMON issue is #1 - missing from Firebase Authentication authorized domains!

---

**Next Steps**: Complete all checkboxes above, wait 3 minutes, then test!
