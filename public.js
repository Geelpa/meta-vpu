import { db } from "./firebase-config.js";
import { doc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const goalText = document.getElementById("goal-text");
const goalBar = document.getElementById("goal-bar");

const goalRef = doc(db, "meta", "principal");

onSnapshot(goalRef, (docSnap) => {
    if (docSnap.exists()) {
        const data = docSnap.data();
        const percent = ((data.total - data.atual) / data.total) * 100;
        goalText.textContent = `Restante: R$ ${data.atual} / Meta: R$ ${data.total}`;
        goalBar.style.width = `${percent}%`;
    } else {
        goalText.textContent = "Nenhuma meta definida.";
    }
});
