import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBDquSTSjXNZr2fNMOrQoP6nAILEejQEXo",
  authDomain: "react-todo-app-6e777.firebaseapp.com",
  projectId: "react-todo-app-6e777",
  storageBucket: "react-todo-app-6e777.firebasestorage.app",
  messagingSenderId: "162707787257",
  appId: "1:162707787257:web:5df1d7309584609e438128",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;