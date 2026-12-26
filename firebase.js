
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC6au7XGjsTwNJD7KwiyBLe2IyGBsaxC6g",
  authDomain: "cupid-eac55.firebaseapp.com",
  projectId: "cupid-eac55",
  storageBucket: "cupid-eac55.firebasestorage.app",
  messagingSenderId: "388496034992",
  appId: "1:388496034992:web:626cb883df376c81b47f75"
    
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db };
