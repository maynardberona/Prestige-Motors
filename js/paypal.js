// ===== GET CHECKOUT DETAILS =====
const params = new URLSearchParams(window.location.search);

const productName = params.get("product") || "N/A";
const quantity = params.get("qty") || "0";
const total = params.get ("total") || "0";

// ===== SELECT HTML ELEMENTS =====
const productElement = document.getElementById("productName");
const quantityElement = document.getElementById("quantity");
const totalElement = document.getElementById("totalPrice");

// ===== DISPLAY PAYMENT DETAILS =====
productElement.textContent = productName;
quantityElement.textContent = quantity;

totalElement.textContent = "₱" + Number(total).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

// ===== SELECT PAY NOW BUTTON =====
const payNowBtn = document.getElementById("payNowBtn");

payNowBtn.addEventListener("click", () => {
    alert("Demo payment successful! No actual payment was processed.");
});