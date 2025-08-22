import { db } from "./firebase-init.js";
import { collection, addDoc, getDocs, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Elements
const memberIdField = document.getElementById("memberId");
const amountField = document.getElementById("amount");
const generateBillBtn = document.getElementById("generateBillBtn");
const billsTable = document.getElementById("billsTable");

// Generate Bill
generateBillBtn.addEventListener("click", async () => {
  const memberId = memberIdField.value.trim();
  const amount = amountField.value.trim();

  if (!memberId || !amount) {
    alert("Please fill all fields!");
    return;
  }

  try {
    await addDoc(collection(db, "bills"), {
      memberId,
      amount: parseFloat(amount),
      date: new Date().toLocaleDateString(),
      status: "Unpaid",
      createdAt: serverTimestamp()
    });
    alert("Bill generated successfully!");
    loadBills();
  } catch (error) {
    console.error("Error generating bill:", error);
  }
});

// Load Bills
async function loadBills() {
  billsTable.innerHTML = "";
  const querySnapshot = await getDocs(collection(db, "bills"));
  querySnapshot.forEach((doc) => {
    const bill = doc.data();
    const row = `
      <tr>
        <td>${doc.id}</td>
        <td>${bill.memberId}</td>
        <td>${bill.amount}</td>
        <td>${bill.date}</td>
        <td>${bill.status}</td>
      </tr>`;
    billsTable.innerHTML += row;
  });
}

// Load bills on page load
window.onload = loadBills;
