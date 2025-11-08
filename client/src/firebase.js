// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API,
  authDomain: "mernauth-85f38.firebaseapp.com",
  projectId: "mernauth-85f38",
  storageBucket: "mernauth-85f38.firebasestorage.app",
  messagingSenderId: "731986076163",
  appId: "1:731986076163:web:811309e1668bae1631e436"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);