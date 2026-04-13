
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
 apiKey: "AIzaSyCeufbTp_jFW8J6A2wVnKhM5uEUvw3vR-s",
  authDomain: "a2zshaddidotcom.firebaseapp.com",
  projectId: "a2zshaddidotcom",
  storageBucket: "a2zshaddidotcom.firebasestorage.app",
  messagingSenderId: "246748318366",
  appId: "1:246748318366:web:8bc32a4acda0ad112f098f",
  measurementId: "G-19FWE7NZ2J"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };