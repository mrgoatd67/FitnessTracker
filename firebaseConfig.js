// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDyTOkOxNlskqdgZBxOXFOA53NrfaZzKes",
  authDomain: "fitness-tracker-de247.firebaseapp.com",
  projectId: "fitness-tracker-de247",
  storageBucket: "fitness-tracker-de247.firebasestorage.app",
  messagingSenderId: "718903954254",
  appId: "1:718903954254:web:a83531ece471d86ab1ac1f",
  measurementId: "G-3RHCEHGYKT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);