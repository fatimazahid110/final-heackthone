
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBx3PO9Jlq-rNWaqVFnpHp65IVpYRsUfHk",
  authDomain: "final-heackthone.firebaseapp.com",
  projectId: "final-heackthone",
  storageBucket: "final-heackthone.firebasestorage.app",
  messagingSenderId: "164013335136",
  appId: "1:164013335136:web:a9923733da8ffb4d23d905"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);




