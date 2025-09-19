import { auth, db } from "./firebase.js";
import { signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { 
  collection, addDoc, getDocs, onSnapshot, query, where, serverTimestamp 
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const logoutBtn = document.getElementById("logout-btn");
const productsList = document.getElementById("products-list");
const myOrders = document.getElementById("my-orders");

let currentUserEmail = "";

// ✅ Check if user is logged in
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "index.html"; // redirect if not logged in
  } else {
    currentUserEmail = user.email;
    loadProducts();
    loadMyOrders(user.email);
  }
});

// ✅ Logout
logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "index.html";
});

// ✅ Load Products
async function loadProducts() {
  const querySnapshot = await getDocs(collection(db, "products"));
  productsList.innerHTML = "";

  querySnapshot.forEach((doc) => {
    const product = doc.data();
    const div = document.createElement("div");
    div.classList.add("product-item");
    div.innerHTML = `
      <p><strong>${product.name}</strong> - ₹${product.price}</p>
      <p>${product.description}</p>
      <input type="number" id="qty-${doc.id}" placeholder="Quantity" min="1" value="1">
      <button onclick="placeOrder('${doc.id}', '${product.name}', ${product.price})">Order</button>
      <hr>
    `;
    productsList.appendChild(div);
  });
}

// ✅ Place Order
window.placeOrder = async (productId, productName, price) => {
  const qtyInput = document.getElementById(`qty-${productId}`);
  const quantity = parseInt(qtyInput.value);

  if (!quantity || quantity < 1) {
    alert("⚠️ Enter valid quantity");
    return;
  }

  try {
    await addDoc(collection(db, "orders"), {
      userEmail: currentUserEmail,
      productId,
      productName,
      quantity,
      price: price * quantity,
      status: "Pending",
      createdAt: serverTimestamp()
    });
    alert("✅ Order placed successfully!");
  } catch (error) {
    alert("❌ Error: " + error.message);
  }
};

// ✅ Load My Orders (real-time listener)
function loadMyOrders(email) {
  const q = query(collection(db, "orders"), where("userEmail", "==", email));

  onSnapshot(q, (snapshot) => {
    myOrders.innerHTML = "";
    snapshot.forEach((doc) => {
      const order = doc.data();
      const div = document.createElement("div");
      div.classList.add("order-item");
      div.innerHTML = `
        <p><strong>Product:</strong> ${order.productName}</p>
        <p><strong>Qty:</strong> ${order.quantity}</p>
        <p><strong>Total:</strong> ₹${order.price}</p>
        <p><strong>Status:</strong> ${order.status}</p>
        <hr>
      `;
      myOrders.appendChild(div);
    });
  });
}
