
import { initializeApp } from "firebase/app";
import  { getAuth } from "firebase/auth";
import { getFirestore  } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCRjW76-YmMPoXviFaHb7cg6Ah9I3CuM_Y",
  authDomain: "urbanstep-sneakers.firebaseapp.com",
  projectId: "urbanstep-sneakers",
  storageBucket: "urbanstep-sneakers.firebasestorage.app",
  messagingSenderId: "666169383706",
  appId: "1:666169383706:web:0f1e7ca6a73c06e07a2aa3"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);