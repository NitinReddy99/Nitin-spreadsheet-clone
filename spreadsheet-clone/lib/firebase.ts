import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCM3wLs7YOlyAcXcsUazRD58ykqfLjq_0",
  authDomain: "spreadsheet-clone.firebaseapp.com",
  projectId: "spreadsheet-clone",
  storageBucket: "spreadsheet-clone.firebasestorage.app",
  messagingSenderId: "183861919579",
  appId: "1:183861919579:web:229eb425b00de13854647e"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);