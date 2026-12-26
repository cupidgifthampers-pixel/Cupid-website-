
import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const form = document.getElementById("cupid-order");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const button = form.querySelector(".place-order-btn");
  button.disabled = true;
  button.textContent = "Placing Order...";

  const formData = new FormData(form);

  const order = {
    hamper: formData.get("selected-hamper"),
    customerName: formData.get("customerName"),
    phone: formData.get("phone"),
    address: formData.get("address"),
    pincode: formData.get("pincode"),
    deliveryDate: formData.get("deliveryDate"),
    personalMessage: formData.get("personalMessage") || "",
    specialInstructions: formData.get("specialInstructions") || "",
    createdAt: serverTimestamp(),
    status: "New"
  };

  try {
    await addDoc(collection(db, "orders"), order);

    alert("Your order is placed successfully! ♡");
    form.reset();

  } catch (error) {
    console.error("Order error:", error);
    alert("Sorry! Your order could not be placed. Please try again.");
  }

  button.disabled = false;
  button.textContent = "Place Order ♡";
});
