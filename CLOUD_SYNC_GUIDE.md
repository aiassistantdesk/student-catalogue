# Cloud Sync Guide ☁️

Your Classroom Dashboard now has **Cloud Sync** enabled! This means your data automatically syncs across all your devices when you sign in with Google.

## What is Cloud Sync?

Cloud Sync saves all your student and teacher data to **Cloud Firestore** (Firebase's cloud database) instead of just storing it locally on your device.

### Before Cloud Sync ❌
```
Device A (Phone)     Device B (Laptop)
     ↓                      ↓
Local Storage        Local Storage
     ↓                      ↓
Different Data       Different Data
```

### After Cloud Sync ✅
```
Device A (Phone)              Device B (Laptop)
     ↓                              ↓
     └────────→ Cloud Firestore ←───┘
                      ↓
               Same Data Everywhere!
```

---

## How It Works

### 1. Sign In with Google
When you click "Sign in with Google" on the login screen:
- Firebase creates a unique User ID for you (e.g., `abc123xyz`)
- This User ID is used to link all your data in the cloud

### 2. Create Your Teacher Profile
When you create your teacher profile:
- Your profile is saved to Firestore with your User ID
- All future students you add will be linked to your User ID

### 3. Add/Edit Students
When you add or edit students:
- Changes are immediately saved to Firestore
- All your devices receive the updates in real-time
- No manual refresh needed!

### 4. Access from Another Device
When you sign in on a different device:
- Sign in with the same Google account
- Your teacher profile loads automatically
- All your students appear automatically
- Everything is in sync!

---

## Features

### ✅ Real-Time Sync
- Add a student on your phone → Instantly appears on your laptop
- Edit a student on your laptop → Instantly updates on your phone
- Delete a student on any device → Removed from all devices

### ✅ Offline Support
- Make changes when offline
- Changes are saved locally
- Auto-syncs when you go back online

### ✅ Multi-Device Access
- Use the same account on unlimited devices
- Phone, tablet, laptop, desktop - all in sync
- Web app and mobile apps share the same data

### ✅ Data Backup
- All data backed up in the cloud
- Lose your phone? Data is safe
- Get a new device? Sign in and everything is there

### ✅ Cross-Platform
- Works on iOS, Android, and Web
- Same experience everywhere
- Same data everywhere

---

## What Data is Synced?

### Teacher Data (Stored in Firestore)
- Full name
- Email address
- Phone number
- School name
- Class/Standard
- Division
- Academic year
- Created and updated timestamps

### Student Data (Stored in Firestore)
- Student full name
- Roll number
- SARAL ID
- Aadhaar number
- Birth date and age
- Gender
- Class/Standard
- Division
- Academic year
- Caste category
- Blood group
- Address
- Parent/Guardian info
- Contact numbers
- All custom fields
- Created and updated timestamps

---

## Important Requirements

### ⚠️ Must Use Google Sign-In

Cloud Sync **ONLY works with Google Sign-In**. Here's why:

**Local Email/Password (AsyncStorage):**
```
❌ No cloud sync
❌ Data stays on device
❌ No cross-device access
❌ No User ID to link data
```

**Google Sign-In (Firebase Auth):**
```
✅ Full cloud sync
✅ Data in Firestore
✅ Cross-device access
✅ Unique User ID for data linking
```

### Why?
- Firebase needs a unique User ID to link your data
- Local email/password doesn't provide this
- Google Sign-In provides Firebase User ID automatically

---

## Data Flow Diagram

### Adding a Student

```
You (on Phone)
    ↓
Click "Add Student"
    ↓
Fill out form
    ↓
Press "Save"
    ↓
StudentContext.addStudent()
    ↓
Firestore.addStudent(teacherId, studentData)
    ↓
Saved to Cloud Firestore
    ↓
Real-time listener triggers
    ↓
All devices receive update
    ↓
Student appears on Laptop immediately!
```

### Signing In on New Device

```
New Device
    ↓
Sign in with Google
    ↓
Firebase Auth provides User ID: "abc123xyz"
    ↓
TeacherContext subscribes to Firestore
    ↓
Firestore finds teacher with ID: "abc123xyz"
    ↓
Teacher profile loads
    ↓
StudentContext subscribes to Firestore
    ↓
Firestore finds all students where teacherId = "abc123xyz"
    ↓
All students load
    ↓
You're ready to go!
```

---

## Security

### Firestore Security Rules

Your data is protected by **Firestore Security Rules**:

**Teacher Data:**
- ✅ You can only read/write your own profile
- ❌ Cannot access other teachers' profiles
- ✅ Requires authentication

**Student Data:**
- ✅ You can only access students you created
- ❌ Cannot access other teachers' students
- ✅ All operations require authentication
- ✅ Students are linked to your User ID

**File Storage:**
- ✅ Teacher profile images protected
- ✅ Student profile images protected
- ✅ 5MB file size limit
- ✅ Image validation (only images allowed)

---

## Testing Cloud Sync

### Test 1: Same Device Real-Time Sync
1. Open the app in two browser tabs (if using web)
2. Sign in with Google on both tabs
3. Add a student in Tab 1
4. Watch it appear instantly in Tab 2

### Test 2: Cross-Device Sync
1. Sign in with Google on Device A (phone)
2. Add 5 students
3. Sign in with same Google account on Device B (laptop)
4. See all 5 students automatically appear

### Test 3: Real-Time Updates
1. Sign in on two devices
2. Edit a student on Device A
3. Watch changes appear on Device B in real-time

### Test 4: Offline Mode
1. Turn off Wi-Fi/Data on your phone
2. Add a student
3. Turn Wi-Fi/Data back on
4. Watch it sync automatically
5. Check other device to confirm it's there

---

## Troubleshooting

### Problem: Students not syncing

**Solution:**
1. Make sure you're signed in with Google (not local email/password)
2. Check your internet connection
3. Sign out and sign back in with Google
4. Check browser console for error messages

### Problem: "Must be signed in with Google" error

**Solution:**
- You're using local email/password authentication
- Sign out and use the "Sign in with Google" button instead
- Cloud Sync only works with Google Sign-In

### Problem: Old students still appearing after deleting

**Solution:**
1. Check if you're signed in with the correct Google account
2. Refresh the page
3. Sign out and sign back in
4. Check Firestore Console to verify deletion

### Problem: Duplicate students on different devices

**Solution:**
- This shouldn't happen with Cloud Sync
- If you see duplicates, you might be using different Google accounts
- Or you created some students before enabling Cloud Sync
- Sign in with the same Google account on all devices

---

## Console Access

### Firebase Console
View your data in the Firebase Console:

**Firestore Database:**
https://console.firebase.google.com/project/classroom-dashboard-3a8c9/firestore

**Authentication:**
https://console.firebase.google.com/project/classroom-dashboard-3a8c9/authentication

**Storage:**
https://console.firebase.google.com/project/classroom-dashboard-3a8c9/storage

---

## Code Architecture

### Files Modified for Cloud Sync

1. **[src/contexts/StudentContext.tsx](src/contexts/StudentContext.tsx)**
   - Changed from AsyncStorage to Firestore
   - Uses `subscribeToStudents()` for real-time updates
   - Requires Firebase User ID

2. **[src/contexts/TeacherContext.tsx](src/contexts/TeacherContext.tsx)**
   - Changed from AsyncStorage to Firestore
   - Uses `subscribeToTeacherProfile()` for real-time updates
   - Requires Firebase User ID

3. **[src/screens/CreateTeacherScreen.tsx](src/screens/CreateTeacherScreen.tsx)**
   - Uses Firebase User ID instead of generated ID
   - Validates Google Sign-In before creating profile

### Firestore Service Functions

All Firestore operations are in **[src/services/firestore.ts](src/services/firestore.ts)**:

**Teacher Operations:**
- `saveTeacherProfile(userId, teacherData)` - Save/update teacher
- `getTeacherProfile(userId)` - Get teacher once
- `createTeacher(userId, teacherData)` - Create new teacher
- `subscribeToTeacherProfile(userId, callback)` - Real-time updates

**Student Operations:**
- `addStudent(teacherId, student)` - Add new student
- `updateStudent(studentId, updates)` - Update student
- `deleteStudent(studentId)` - Delete student
- `getStudent(studentId)` - Get student once
- `getStudentsByTeacher(teacherId)` - Get all students
- `subscribeToStudents(teacherId, callback)` - Real-time updates
- `bulkImportStudents(teacherId, students)` - Bulk upload

---

## FAQ

**Q: Will my old data be lost?**
A: Local data won't automatically migrate to Firestore. You'll need to re-add students after signing in with Google, or I can create a migration tool for you.

**Q: Can I use local email/password and still get cloud sync?**
A: No. Cloud Sync requires Google Sign-In because Firebase needs your User ID to link data.

**Q: How much does Firestore cost?**
A: Firestore has a **free tier** that includes:
- 1 GB storage
- 50,000 reads/day
- 20,000 writes/day
- This is more than enough for a classroom app!

**Q: What happens if I go over the free tier?**
A: Firestore is pay-as-you-go. You'd need **thousands** of students and daily usage to exceed the free tier.

**Q: Can I export my data?**
A: Yes! The CSV export feature still works. You can export your students anytime.

**Q: Is my data encrypted?**
A: Yes! Firestore uses encryption at rest and in transit. Your data is secure.

**Q: Can I use this offline?**
A: Yes! Firestore has offline caching. Changes sync automatically when you're back online.

---

## Summary

🎉 **Cloud Sync is now enabled!**

✅ Sign in with Google
✅ Data syncs across all devices
✅ Real-time updates
✅ Secure and encrypted
✅ Works offline
✅ Free tier included

**Get started:**
1. Deploy your app to Firebase Hosting
2. Enable Google Sign-In in Firebase Console
3. Sign in with Google on the app
4. Create your teacher profile
5. Add students
6. Sign in on another device and watch the magic! ✨

---

Need help? Check:
- [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) - How to deploy
- [SETUP_COMPLETE.md](SETUP_COMPLETE.md) - Setup overview
- [QUICK_START.md](QUICK_START.md) - Quick commands
