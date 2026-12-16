import { onCall, HttpsError } from "firebase-functions/v2/https";
import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import { randomBytes } from "node:crypto";

initializeApp();

const FOUNDER_UID = "Ud7nDLSttxScaejS4bNeLB1v1ea2";
const ALLOWED = ["editContent","manageTeam","manageNews","moderateReviews","manageTasks","viewAnalytics"];

export const createStaffAccount = onCall({ region: "us-central1" }, async (request) => {
  if (!request.auth || request.auth.uid !== FOUNDER_UID) {
    throw new HttpsError("permission-denied", "Only the registered founder can create staff accounts.");
  }

  const email = String(request.data?.email || "").trim().toLowerCase();
  const name = String(request.data?.name || "").trim();
  const role = String(request.data?.role || "Member").trim();
  const incoming = request.data?.permissions || {};

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !name) {
    throw new HttpsError("invalid-argument", "Enter a valid staff name and email address.");
  }

  const permissions = Object.fromEntries(ALLOWED.map((key) => [key, incoming[key] === true]));
  const temporaryPassword = randomBytes(32).toString("base64url");
  let userRecord;

  try {
    userRecord = await getAuth().createUser({
      email,
      displayName: name,
      password: temporaryPassword,
      emailVerified: false,
      disabled: false
    });
    await getFirestore().doc(`staffProfiles/${userRecord.uid}`).set({
      uid: userRecord.uid,
      email,
      name,
      role,
      active: true,
      permissions,
      createdAt: FieldValue.serverTimestamp(),
      createdBy: request.auth.uid
    });
    return { uid: userRecord.uid, email };
  } catch (error) {
    if (userRecord?.uid) {
      await getAuth().deleteUser(userRecord.uid).catch(() => {});
    }
    if (error?.code === "auth/email-already-exists") {
      throw new HttpsError("already-exists", "An account with this email already exists.");
    }
    throw new HttpsError("internal", "Could not create the staff account.");
  }
});
