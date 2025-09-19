import { auth, db } from "./firebase.js";
import { signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { 
  collection, addDoc, serverTimestamp, onSnapshot, query, orderBy 
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const logoutBtn = document.getElementById("logout-btn");
const addProductBtn = document.getElementById("add-product-btn");
const messageBox = document.getElementById("admin-message");
const ordersList = document.getElementById("orders-list");

// ✅ Check if admin is logged in
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "index.html"; // redirect if not logged in
  }
});

// ✅ Logout
logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "index.html";
});

// ✅ Add Product
addProductBtn.addEventListener("click", async () => {
  const name = document.getElementById("product-name").value;
  const price = document.getElementById("product-price").value;
  const desc = document.getElementById("product-desc").value;

  if (!name || !price || !desc) {
    messageBox.textContent = "⚠️ All fields are required.";
    messageBox.style.color = "red";
    return;
  }

  try {
    await addDoc(collection(db, "products"), {
      name,
      price: Number(price),
      description: desc,
      createdAt: serverTimestamp()
    });
    messageBox.textContent = "✅ Product added successfully!";
    messageBox.style.color = "green";

    document.getElementById("product-name").value = "";
    document.getElementById("product-price").value = "";
    document.getElementById("product-desc").value = "";
  } catch (error) {
    messageBox.textContent = error.message;
    messageBox.style.color = "red";
  }
});

// ✅ View Orders (real-time listener)
const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
onSnapshot(q, (snapshot) => {
  ordersList.innerHTML = "";
  snapshot.forEach((doc) => {
    const order = doc.data();
    const div = document.createElement("div");
    div.classList.add("order-item");
    div.innerHTML = `
      <p><strong>User:</strong> ${order.userEmail}</p>
      <p><strong>Product:</strong> ${order.productName}</p>
      <p><strong>Qty:</strong> ${order.quantity}</p>
      <p><strong>Status:</strong> ${order.status}</p>
      <hr>
    `;
    ordersList.appendChild(div);
  });
});
