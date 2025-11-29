// testLogin.js

import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

// Your Firebase Web App Config (from Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyDW44W1fKMLNwsRJA8D9MOzCO9h1VSiagg",
  authDomain: "ai-agent-saas-ee415.firebaseapp.com",
  projectId: "ai-agent-saas-ee415",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

async function loginUser() {
  try {
    const email = "test@demo.com";
    const password = "123456"; // whatever password you set

    const userCred = await signInWithEmailAndPassword(auth, email, password);
    const idToken = await userCred.user.getIdToken();

    console.log("🔥 LOGIN SUCCESS");
    console.log("ID TOKEN:", idToken);
  } catch (err) {
    console.error("❌ LOGIN ERROR", err);
  }
}

loginUser();
