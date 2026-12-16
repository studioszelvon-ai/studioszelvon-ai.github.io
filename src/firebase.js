
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getFunctions } from "firebase/functions";
import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";

const firebaseConfig = {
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

const ai = getAI(app, { backend: new GoogleAIBackend() });
export const aiModel = getGenerativeModel(ai, {
  model: "gemini-2.5-flash",
  systemInstruction: "You are Zelvon AI, the public assistant for Zelvon Studios. Answer clearly and accurately about the studio, its services, founder Tanish, and contact channels. Use only the supplied studio facts for claims about the business. If a detail is not supplied, say you do not have confirmed information. Never invent prices, project counts, staff names, achievements, or dates. Do not reveal private data."
});

export default app;
