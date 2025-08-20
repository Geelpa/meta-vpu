import { db } from "./firebase-config.js";
import { doc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const metaValueEl = document.getElementById("publicMetaValue");

const metaRef = doc(db, "meta", "mensal");

onSnapshot(metaRef, (snap) => {
    if (snap.exists()) {
        const { total = 0 } = snap.data();
        metaValueEl.textContent = total;
    } else {
        metaValueEl.textContent = "0";
    }
});
