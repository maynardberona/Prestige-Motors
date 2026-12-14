
// CHECKOUT URL PARAMETERS
const params = new URLSearchParams(window.location.search);
const product = params.get('product') || 'N/A';
const quantity = params.get('qty') || '0';
const total = params.get('total') || '0';
const image = params.get('image') || '';

//DISPLAY ORDER INFORMATION
document.getElementById('product').textContent = product;
document.getElementById('quantity').textContent = quantity;
document.getElementById('checkout_image').src =image;
document.getElementById('total').textContent = Number(total).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

const backBtn = document.getElementById('backBtn');
backBtn.addEventListener('click', () => {
    window.location.href = 'index.html#product';
});

// SELECT PAYMENT BUTTON
const paymentBtn = document.getElementById('paymentBtn');

//PROCEED TO PAYMENT
paymentBtn.addEventListener('click', () => {
    const paymentURL = `paypal.html?product=${encodeURIComponent(product)}&qty=${quantity}&total=${total}`;

    window.location.href = paymentURL;
});