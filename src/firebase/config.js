// firebase/config.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCRDRy4xZkCiHUWETGXFShbA8yaCGGdBhY",
  authDomain: "cyber-aebf6.firebaseapp.com",
  projectId: "cyber-aebf6",
  storageBucket: "cyber-aebf6.firebasestorage.app",
  messagingSenderId: "1036833970117",
  appId: "1:1036833970117:web:6d66397c3c1cdb47719dac",
  measurementId: "G-JQ8FLGRLV5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;