import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyC3lDWWBdrPSrwEJD7sGSMPQzZdlfY7ZJY",
  authDomain: "netflix-gpt-cd27e.firebaseapp.com",
  projectId: "netflix-gpt-cd27e",
  storageBucket: "netflix-gpt-cd27e.firebasestorage.app",
  messagingSenderId: "758127063839",
  appId: "1:758127063839:web:abd0d4143d2cc82006362a"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

