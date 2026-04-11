import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCR_z6BMJosknYH9jPyd4HueDr10uRELlM", // 
  authDomain: "botleague-47978.firebaseapp.com",
  projectId: "botleague-47978",
  storageBucket: "botleague-47978.appspot.com", 
  messagingSenderId: "412954876091",
  appId: "1:412954876091:web:fe895bf16c8a214e7fb19e",
  measurementId: "G-R49N5HZL7H",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();