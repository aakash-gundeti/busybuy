// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCkezCWY5L2HYQ8IBsNE8YQVNZ1gZ3eg7g",
  authDomain: "busybuy-97637.firebaseapp.com",
  projectId: "busybuy-97637",
  storageBucket: "busybuy-97637.firebasestorage.app",
  messagingSenderId: "192575387955",
  appId: "1:192575387955:web:9185be537418edd2bea646"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);