import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAQQnTiSMC4O8d0fLjndoAbCBNM1aS8s7M",
    authDomain: "hotelseven-d2d86.firebaseapp.com",
    projectId: "hotelseven-d2d86",
    storageBucket: "hotelseven-d2d86.firebasestorage.app",
    messagingSenderId: "829063895528",
    appId: "1:829063895528:web:df3a36cdc9c6a5d3816c5d"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider, signInWithPopup };
