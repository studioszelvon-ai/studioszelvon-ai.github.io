
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getFunctions } from "firebase/functions";

export const firebaseConfig = {
  apiKey: "AIzaSyBtjREJs90hhgGGBktPPD1ixf0JeJshUdI",
  authDomain: "zelvon-studios.firebaseapp.com",
  projectId: "zelvon-studios",
  storageBucket: "zelvon-studios.firebasestorage.app",
  messagingSenderId: "121318065730",
  appId: "1:121318065730:web:8b0139f8ad5c7834ef4fdb",
  measurementId: "G-NSW1J7XKFX"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const functions = getFunctions(app, "us-central1");


export const staffLoginEmail = (username) => `${String(username).trim().toLowerCase()}@staff.zelvonstudios.com`;

export default app;
