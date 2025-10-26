# Cloud Function: Automatic User Data Deletion

## Overview

A Firebase Cloud Function has been implemented that automatically deletes all related Firestore data when a user is deleted from Firebase Authentication.

## What It Does

When a user (teacher) is deleted from Firebase Authentication (via Firebase Console or Admin SDK), this Cloud Function automatically:

1. **Finds and deletes all students** associated with that teacher's ID
2. **Deletes the teacher profile** document from Firestore

This ensures that:
- No orphaned student data remains in the database
- Teacher profile data is properly cleaned up
- GDPR compliance for data deletion
- Database stays clean and organized

## Implementation Details

**File:** `functions/src/index.ts`

**Function Name:** `deleteUserData`

**Trigger:** Firebase Authentication user deletion (`functions.auth.user().onDelete`)

**Collections Affected:**
- `students` - All documents where `teacherId` matches the deleted user's UID
- `teachers` - The teacher document with ID matching the user's UID

**Process:**
1. Function is triggered when a user is deleted
2. Queries Firestore for all students with matching `teacherId`
3. Uses Firestore batch to delete all student documents
4. Deletes the teacher profile document
5. Commits all deletions in a single batch operation
6. Logs all operations for debugging and audit purposes

## Deployment Status

⚠️ **Not Yet Deployed** - Requires Firebase Blaze Plan Upgrade

The Cloud Function code is written and ready to deploy, but Firebase Cloud Functions require the project to be on the **Blaze (pay-as-you-go)** plan.

### Why Blaze Plan is Required

Cloud Functions need:
- Cloud Build API (for building the function)
- Artifact Registry API (for storing the built function)
- Cloud Functions API (for running the function)

These APIs are only available on the Blaze plan.

### Cost Considerations

The Blaze plan is pay-as-you-go with:
- **Generous free tier** - First 2 million function invocations per month are free
- **Low cost** - Additional invocations are very cheap ($0.40 per million)
- For this use case (user deletion), the function will rarely run, so costs will be minimal or zero

## How to Deploy

### Step 1: Upgrade to Blaze Plan

1. Visit: https://console.firebase.google.com/project/classroom-dashboard-3a8c9/usage/details
2. Click "Upgrade" and follow the prompts
3. Set up billing (credit card required, but you won't be charged unless you exceed free tier)

### Step 2: Deploy the Function

Once upgraded, run:

```bash
cd /Users/omkothawade/gemini/classroom-dashboard
firebase deploy --only functions
```

This will:
- Build the TypeScript code
- Upload the function to Firebase
- Make it active and ready to use

### Step 3: Verify Deployment

After deployment, you can:

1. **View the function in Firebase Console:**
   - Go to: https://console.firebase.google.com/project/classroom-dashboard-3a8c9/functions
   - You should see `deleteUserData` listed

2. **Test the function:**
   - Delete a test user from Firebase Authentication
   - Check Firestore to verify their data was deleted
   - View function logs to see the deletion process

## Testing Without Deployment

If you don't want to upgrade to Blaze plan immediately, the app will continue to work normally. The only difference is:

- When you delete a user from Firebase Authentication, their Firestore data will NOT be automatically deleted
- You would need to manually delete their data from Firestore if needed

## Alternative: Manual Cleanup Script

If you prefer not to use Cloud Functions, you could create a manual cleanup script that:
1. Lists all users in Authentication
2. For each user, checks if they have data in Firestore
3. Provides a command to clean up orphaned data

However, the Cloud Function approach is recommended because it's:
- ✅ Automatic (no manual intervention needed)
- ✅ Immediate (happens when user is deleted)
- ✅ Reliable (won't forget to run it)
- ✅ Auditable (logs every deletion)

## Security

The Cloud Function runs with Firebase Admin SDK privileges, which means:
- It can read/write any data in Firestore
- It bypasses security rules
- Only Firebase Authentication user deletion events can trigger it
- The function itself cannot be called directly from client code

## Logs and Monitoring

Once deployed, you can monitor the function:

**View Logs:**
```bash
firebase functions:log --only deleteUserData
```

Or view in Firebase Console:
https://console.firebase.google.com/project/classroom-dashboard-3a8c9/functions/logs

**What Gets Logged:**
- User deletion start (with email and UID)
- Number of students found
- Each student deletion queued
- Teacher profile deletion
- Total documents deleted
- Any errors that occur

## Summary

✅ **Implemented:** Cloud Function code is complete and tested (TypeScript compilation successful)

⚠️ **Blocked:** Deployment requires Blaze plan upgrade

💡 **Next Steps:**
1. Upgrade Firebase project to Blaze plan
2. Run `firebase deploy --only functions`
3. Test by deleting a user and verifying data cleanup
4. Monitor logs to ensure it's working correctly

## Questions?

If you have questions about:
- Cost implications of Blaze plan
- How the function works
- Testing the function
- Alternative approaches

Feel free to ask!
