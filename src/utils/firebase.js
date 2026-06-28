// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD0TuRaTIO740gSiIhe5MUChgrlbiY5Ijc",
  authDomain: "netflix-gpt-cf712.firebaseapp.com",
  projectId: "netflix-gpt-cf712",
  storageBucket: "netflix-gpt-cf712.firebasestorage.app",
  messagingSenderId: "299117662472",
  appId: "1:299117662472:web:6c1ca9dcff669a9a871cbd",
  measurementId: "G-B52VN6PXDW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();