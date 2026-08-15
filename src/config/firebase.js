import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBztP8QXtL0UplCIh-Lja3QKt9rROa3FGs",
  authDomain: "fir-course-3c90f.firebaseapp.com",
  projectId: "fir-course-3c90f",
  storageBucket: "fir-course-3c90f.firebasestorage.app",
  messagingSenderId: "651767508848",
  appId: "1:651767508848:web:4677fc715dbd59e718a9b5",
  measurementId: "G-1S5SBTS0ZR",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
