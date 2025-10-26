/**
 * Cloud Functions for Classroom Dashboard
 *
 * This file contains Firebase Cloud Functions that run automatically
 * in response to events in Firebase services.
 */

import * as functions from "firebase-functions/v1";
import * as logger from "firebase-functions/logger";
import * as admin from "firebase-admin";

// Initialize Firebase Admin SDK
admin.initializeApp();

/**
 * Cloud Function that automatically deletes all user data from Firestore
 * when a user is deleted from Firebase Authentication.
 *
 * This function is triggered automatically when a user account is deleted
 * from the Firebase Console or via the Firebase Admin SDK.
 *
 * It deletes:
 * 1. All student documents associated with that teacher (students collection)
 * 2. The teacher profile document (teachers/{userId})
 */
export const deleteUserData = functions.auth.user().onDelete(async (user) => {
  const userId = user.uid;
  const userEmail = user.email || "unknown";

  logger.info(`Starting deletion of data for user ${userId} (${userEmail})`);

  try {
    const db = admin.firestore();
    const batch = db.batch();
    let deletionCount = 0;

    // 1. Delete all students associated with this teacher
    logger.info(`Searching for students with teacherId: ${userId}`);
    const studentsSnapshot = await db
      .collection("students")
      .where("teacherId", "==", userId)
      .get();

    logger.info(`Found ${studentsSnapshot.size} students to delete`);

    studentsSnapshot.forEach((doc) => {
      batch.delete(doc.ref);
      deletionCount++;
      logger.info(`Queued deletion of student: ${doc.id}`);
    });

    // 2. Delete the teacher profile
    const teacherRef = db.collection("teachers").doc(userId);
    const teacherDoc = await teacherRef.get();

    if (teacherDoc.exists) {
      batch.delete(teacherRef);
      deletionCount++;
      logger.info(`Queued deletion of teacher profile: ${userId}`);
    } else {
      logger.warn(`Teacher profile not found for user: ${userId}`);
    }

    // Commit all deletions in a batch
    if (deletionCount > 0) {
      await batch.commit();
      logger.info(
        `Successfully deleted ${deletionCount} documents for user ${userId} (${userEmail})`
      );
    } else {
      logger.info(`No documents found to delete for user ${userId}`);
    }
  } catch (error) {
    logger.error(
      `Error deleting data for user ${userId}:`,
      error
    );
    // Don't throw error - allow user deletion to proceed even if data cleanup fails
    logger.warn(`User deletion will proceed despite data cleanup error`);
  }
});
