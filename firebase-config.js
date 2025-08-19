import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBxB8rSuzx4iQ_ZphvjWJM8ggmTSH_MYZQ",
    authDomain: "meta-vpu.firebaseapp.com",
    projectId: "meta-vpu",
    storageBucket: "meta-vpu.firebasestorage.app",
    messagingSenderId: "814156362555",
    appId: "1:814156362555:web:3d6dd8af49d7654c483d1e"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);