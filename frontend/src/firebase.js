// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

console.log({apikey : import.meta.env.VITE_FIREBASE_API_KEY});


const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "project1-55482.firebaseapp.com",
  projectId: "project1-55482",
  storageBucket: "project1-55482.firebasestorage.app",
  messagingSenderId: "778732295011",
  appId: "1:778732295011:web:9320c8016d6175fcc83956",
  measurementId: "G-L6YFDEYQ6G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();

