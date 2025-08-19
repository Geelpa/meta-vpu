import { auth, db } from "./firebase-config.js";
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
    doc,
    getDoc,
    setDoc,
    runTransaction,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("login-btn");
const registerBtn = document.getElementById("register-btn");
const logoutBtn = document.getElementById("logout-btn");
const adminSection = document.getElementById("admin-section");
const authSection = document.getElementById("auth-section");
const currentGoal = document.getElementById("current-goal");
const saleValue = document.getElementById("sale-value");
const registerSale = document.getElementById("register-sale");
const newGoal = document.getElementById("new-goal");
const setGoal = document.getElementById("set-goal");

const goalRef = doc(db, "meta", "principal");

loginBtn.addEventListener("click", async () => {
    try {
        await signInWithEmailAndPassword(auth, emailInput.value, passwordInput.value);
    } catch (err) {
        alert("Erro no login: " + err.message);
    }
});

registerBtn.addEventListener("click", async () => {
    try {
        await createUserWithEmailAndPassword(auth, emailInput.value, passwordInput.value);
    } catch (err) {
        alert("Erro ao registrar: " + err.message);
    }
});

logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
});

onAuthStateChanged(auth, async (user) => {
    if (user) {
        authSection.classList.add("hidden");
        adminSection.classList.remove("hidden");

        const docSnap = await getDoc(goalRef);
        if (docSnap.exists()) {
            const data = docSnap.data();
            currentGoal.textContent = `Restante: R$ ${data.atual} / Meta: R$ ${data.total}`;
        } else {
            currentGoal.textContent = "Nenhuma meta definida.";
        }
    } else {
        authSection.classList.remove("hidden");
        adminSection.classList.add("hidden");
    }
});

registerSale.addEventListener("click", async () => {
    try {
        await runTransaction(db, async (transaction) => {
            const docSnap = await transaction.get(goalRef);
            if (!docSnap.exists()) throw "Meta não definida";
            const data = docSnap.data();
            const novoAtual = data.atual - Number(saleValue.value);
            transaction.update(goalRef, { atual: novoAtual >= 0 ? novoAtual : 0 });
        });
        saleValue.value = "";
    } catch (err) {
        alert("Erro ao registrar venda: " + err);
    }
});

setGoal.addEventListener("click", async () => {
    try {
        await setDoc(goalRef, {
            total: Number(newGoal.value),
            atual: Number(newGoal.value),
        });
        newGoal.value = "";
    } catch (err) {
        alert("Erro ao definir meta: " + err.message);
    }
});
