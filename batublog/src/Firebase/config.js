import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDjqLXsVkB7Rplni6eivaKJu1eUOoKykg4",
  authDomain: "batublog-42e5d.firebaseapp.com",
  projectId: "batublog-42e5d",
  storageBucket: "batublog-42e5d.firebasestorage.app",
  messagingSenderId: "632347807386",
  appId: "1:632347807386:web:0801f814eac3e358a69923"

};



const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
