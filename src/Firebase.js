import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD2Ba5m_QFcWfNaG281sniBH1PcPmfAfa0",
  authDomain: "netflix-clone-73daa.firebaseapp.com",
  projectId: "netflix-clone-73daa",
  storageBucket: "netflix-clone-73daa.firebasestorage.app",
  messagingSenderId: "509111535499",
  appId: "1:509111535499:web:1bdcb69aba25de0d24518e",
  measurementId: "G-5FEHBQ59XH",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
//const analytics = getAnalytics(app);

const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(collection(db, "user"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });
  } catch (error) {
    console.log(error);
    alert(error);
  }
};

const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.log(error);
    alert(error);
  }
};

const logout = async () => {
  signOut(auth);
};

export { auth, db, login, signup, logout };
