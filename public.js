// public.js
import { db } from "./firebase-config.js";
import {
    doc,
    onSnapshot,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Elemento HTML
const metaValueEl = document.getElementById("publicMetaValue");

// Qual mês vamos exibir? (ex: ?month=2025-08) ou mês atual
const params = new URLSearchParams(location.search);
const monthId = params.get("month") || new Date().toISOString().slice(0, 7);

// Referência ao documento no Firestore
const metaRef = doc(db, "meta", monthId);

// Atualiza em tempo real
onSnapshot(metaRef, (snap) => {
    if (snap.exists()) {
        const { total = 0 } = snap.data();
        metaValueEl.textContent = total;
    } else {
        metaValueEl.textContent = "0";
    }
});
