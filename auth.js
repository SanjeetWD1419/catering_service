import { auth, db } from "./firebase.js";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { 
  doc, setDoc, getDoc 
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const registerBtn = document.getElementById("register-btn");
const loginBtn = document.getElementById("login-btn");
const messageBox = document.getElementById("message");

// ✅ Register
registerBtn.addEventListener("click", async () => {
  const email = document.getElementById("reg-email").value;
  const password = document.getElementById("reg-password").value;
  const role = document.getElementById("reg-role").value;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, "users", userCredential.user.uid), { email, role });
    messageBox.textContent = "✅ Registered successfully! Please login.";
    messageBox.style.color = "green";
  } catch (error) {
    messageBox.textContent = error.message;
  }
});

// ✅ Login
loginBtn.addEventListener("click", async () => {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const userDoc = await getDoc(doc(db, "users", userCredential.user.uid));

    if (userDoc.exists()) {
      const role = userDoc.data().role;
      if (role === "admin") {
        window.location.href = "admin.html";
      } else {
        window.location.href = "user.html";
      }
    }
  } catch (error) {
    messageBox.textContent = error.message;
  }
});
