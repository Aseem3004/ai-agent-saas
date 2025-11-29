// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// Your Firebase Web App Config
const firebaseConfig = {
  apiKey: "AIzaSyDW44W1fKMLNwsRJA8D9MOzCO9h1VSiagg",
  authDomain: "ai-agent-saas-ee415.firebaseapp.com",
  projectId: "ai-agent-saas-ee415",
  storageBucket: "ai-agent-saas-ee415.appspot.com",
  messagingSenderId: "471795628504",
  appId: "1:471795628504:web:a696f31f39f11505f09aad",
  measurementId: "G-F3LZJVHBSR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
