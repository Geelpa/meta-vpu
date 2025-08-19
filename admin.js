// admin.js
import { db } from "./firebase-config.js";
import {
    doc,
    getDoc,
    setDoc,
    onSnapshot,
    runTransaction,
    serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Helper pra garantir que os elementos existem
const $ = (id) => {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Elemento #${id} não encontrado no HTML`);
    return el;
};

// Elementos da UI (devem existir no admin.html)
const metaValueEl = $("metaValue");
const btnInc = $("btnIncrement");
const btnDec = $("btnDecrement");
const btnEdit = $("btnEditMeta");

// Documento do mês atual (YYYY-MM). Opcional: ?month=2025-08 na URL para escolher outro mês.
const params = new URLSearchParams(location.search);
const monthId = params.get("month") || new Date().toISOString().slice(0, 7); // ex.: 2025-08

// Coleção "meta" com documento por mês
const metaRef = doc(db, "meta", monthId);

// Garante que o documento exista
async function ensureDoc() {
    const snap = await getDoc(metaRef);
    if (!snap.exists()) {
        await setDoc(
            metaRef,
            {
                total: 0,
                month: monthId,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
            },
            { merge: true }
        );
    }
}

// Atualização em tempo real
onSnapshot(metaRef, (snap) => {
    if (snap.exists()) {
        const { total = 0 } = snap.data();
        metaValueEl.textContent = Number.isFinite(total) ? total : 0;
    } else {
        metaValueEl.textContent = "0";
    }
});

// +1 (transacional)
btnInc.addEventListener("click", async () => {
    await ensureDoc();
    await runTransaction(db, async (tx) => {
        const s = await tx.get(metaRef);
        const cur =
            s.exists() && typeof s.data().total === "number" ? s.data().total : 0;
        tx.set(
            metaRef,
            { total: cur + 1, updatedAt: serverTimestamp(), month: monthId },
            { merge: true }
        );
    });
});

// -1 (transacional, sem deixar negativo)
btnDec.addEventListener("click", async () => {
    await ensureDoc();
    await runTransaction(db, async (tx) => {
        const s = await tx.get(metaRef);
        const cur =
            s.exists() && typeof s.data().total === "number" ? s.data().total : 0;
        const next = Math.max(0, cur - 1);
        tx.set(
            metaRef,
            { total: next, updatedAt: serverTimestamp(), month: monthId },
            { merge: true }
        );
    });
});

// Editar valor diretamente (aceita inteiro >= 0)
btnEdit.addEventListener("click", async () => {
    const input = prompt("Digite o novo valor da meta:");
    if (input == null) return; // cancelado
    const val = parseInt(input, 10);
    if (!Number.isFinite(val) || val < 0) {
        alert("Valor inválido. Use um número inteiro maior ou igual a 0.");
        return;
    }
    await setDoc(
        metaRef,
        { total: val, updatedAt: serverTimestamp(), month: monthId },
        { merge: true }
    );
});

// Inicializa criando o doc se ainda não existir
ensureDoc().catch(console.error);
