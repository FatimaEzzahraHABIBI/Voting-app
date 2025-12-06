import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA7-xHxjk_xB0P4s0q0ChtyjcCKammGIXs",
  authDomain: "ensa-safi-vote-app.firebaseapp.com",
  projectId: "ensa-safi-vote-app",
  storageBucket: "ensa-safi-vote-app.firebasestorage.app",
  messagingSenderId: "400861052424",
  appId: "1:400861052424:web:9ebda0cec40036b6db1bbd"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
