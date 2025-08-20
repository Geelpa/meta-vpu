import { db } from "./firebase-config.js";
import { doc, getDoc, setDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const metaRef = doc(db, "meta", "mensal");

const metaValueEl = document.getElementById("adminMetaValue");
const decrementBtn = document.getElementById("decrementBtn");
const incrementBtn = document.getElementById("incrementBtn");
const setMetaBtn = document.getElementById("setMetaBtn");
const newMetaValue = document.getElementById("newMetaValue");

// Atualiza visualmente o valor da meta
async function loadMeta() {
    const snap = await getDoc(metaRef);
    if (snap.exists()) {
        metaValueEl.textContent = snap.data().total;
    } else {
        metaValueEl.textContent = "0";
    }
}
loadMeta();

// Diminuir 1
decrementBtn.addEventListener("click", async () => {
    const snap = await getDoc(metaRef);
    if (snap.exists()) {
        await updateDoc(metaRef, { total: snap.data().total - 1 });
        loadMeta();
    }
});

// Aumentar 1
incrementBtn.addEventListener("click", async () => {
    const snap = await getDoc(metaRef);
    if (snap.exists()) {
        await updateDoc(metaRef, { total: snap.data().total + 1 });
        loadMeta();
    }
});

// Definir novo valor
setMetaBtn.addEventListener("click", async () => {
    const value = parseInt(newMetaValue.value);
    if (!isNaN(value)) {
        await setDoc(metaRef, { total: value });
        newMetaValue.value = "";
        loadMeta();
    }
});