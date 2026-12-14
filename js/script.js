// ===== MAIN TITLE LETTER ANIMATION =====
const mainTitle = document.querySelector(".main_title");
const titleText = mainTitle.textContent;

mainTitle.innerHTML = [...titleText].map(letter => {
    return letter === " " ? " " : `<span>${letter}</span>`;
}).join("");

const titleLetters = mainTitle.querySelectorAll("span");

let currentLetter = 0;

function animateTitle() {

    titleLetters.forEach(letter => {
        letter.classList.remove("active");
    });

    titleLetters[currentLetter].classList.add("active");

    currentLetter++;

    if (currentLetter >= titleLetters.length) {
        currentLetter = 0;
    }
}

setInterval(animateTitle, 350);

// =====ALL PRODUCT CARDS====
const productCards = document.querySelectorAll('.product_card');

    //Loop each product
productCards.forEach(card => {

    //Select Product Element
    const decreaseBtn = card.querySelector('.decreaseBtn');
    const increaseBtn = card.querySelector('.increaseBtn');
    const quantityDisplay = card.querySelector('.quantity');

    //Select Product Details
    const productName = card.querySelector('.product_name');
    const totalPriceDisplay = card.querySelector('.product_price');
    const checkoutBtn = card.querySelector('.checkout_btn');

    //Get product price
    const price = Number(card.dataset.price);

    //Product Quantity
    let quantity = 1;

    // Total Price
    function updateTotal() {
        const total = price * quantity;

        totalPriceDisplay.textContent = '₱' + total.toLocaleString('en-PH', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    // Increase Quantity
    increaseBtn.addEventListener('click', () => {
        quantity++;
        quantityDisplay.textContent = quantity;
        updateTotal();
        
        toastMessage.textContent = `${productName.textContent} quantity increased!`;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 1200);
    });

    //Decrease Quantity
    decreaseBtn.addEventListener('click', () => {
        if (quantity > 1) {
            quantity--;
            quantityDisplay.textContent = quantity;
            updateTotal();

            toastMessage.textContent = `${productName.textContent} quantity decresed!`;
            toast.classList.add('show');

            setTimeout(() => {
                toast.classList.add('none');
            }, 1200);

        }
    });

    //Checkout Page
    checkoutBtn.addEventListener('click', () => {
        const product = productName.textContent;
        const total = price * quantity;
        const image = card.querySelector('img').getAttribute('src');

        const checkoutURL = `checkout.html?product=${encodeURIComponent(product)}&qty=${quantity}&total=${total}&image=${encodeURIComponent(image)}`;

            window.location.href = checkoutURL;
    });

});

// =====SELECT LIGHTBOX ELEMENTS====
const popup = document.getElementById("popup");
const popupImg = document.getElementById("popup_img");
const popupCaption = document.getElementById("popup_caption");
const closeBtn = document.getElementById("close_btn");

    // Add click event to each image in the gallery
document.querySelectorAll(".carousel_slide img").forEach(img => {
    img.addEventListener("click", () => {
        popupImg.src = img.src;
        popupCaption.textContent = img.dataset.caption;
        popup.style.display = "flex";
    });
});

    // Close the popup when close button is clicked
closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
});

// ===== CAROUSEL FUNCTIONALITY =====
const carouselTrack = document.querySelector(".carousel_track");
const carouselSlides = document.querySelectorAll(".carousel_slide");

const prevBtn = document.getElementById("prev_btn");
const nextBtn = document.getElementById("next_btn");
const carouselCaption = document.getElementById("carousel_caption");
const carouselCounter = document.getElementById("carousel_counter");

let currentSlide = 0;

function updateCarousel() {

    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    carouselCaption.textContent = carouselSlides[currentSlide].querySelector("img").dataset.caption;
    carouselCounter.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(carouselSlides.length).padStart(2, "0")}`;   
}

nextBtn.addEventListener("click", () => {

    currentSlide++;

    if (currentSlide >= carouselSlides.length) {
        currentSlide = 0;
    }

    updateCarousel();
});

prevBtn.addEventListener("click", () => {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = carouselSlides.length - 1;
    }

    updateCarousel();
});

updateCarousel();

setInterval(() => {
    nextBtn.click();
}, 3000);

// ===== PRODUCT IMAGE MAGNIFIER =====
document.querySelectorAll('.image_zoom img').forEach(img => {

    img.addEventListener('mousemove', event => {
        const rect = img.getBoundingClientRect();

        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.width) * 100;

        img.style.transformOrigin = `${x}% ${y}%`;
        img.style.transform = `scale(3)`;

    });

    img.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
        img.style.transformOrigin = 'center center';
    });
});

// ===== TOAST NOTIFICATION =====
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast_message');

// ===== CURRENCY CONVERTER ELEMENTS =====
const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const conversionResult = document.getElementById("conversionResult");

// ===== CURRENCY CONVERSION EVENT =====
convertBtn.addEventListener("click", () => {

    const amountValue = Number(amount.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (amountValue <= 0 || isNaN(amountValue)) {
    alert("Please enter a valid amount.");
    return;
    }

    if (from === to) {
    conversionResult.textContent = `${amountValue} ${from} = ${amountValue} ${to}`;
    return;
    }

    const url = `https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`;
    fetch(url)
    .then(response => response.json())
    .then(data => {
        
        const rate = data.rates[to];
        const convertedAmount = amountValue * rate;
        conversionResult.textContent = `${amountValue} ${from} = ${convertedAmount.toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2

      })} ${to}`;

    })
    .catch(error => {
        conversionResult.textContent = "Unable to retrieve exchange rates. Please try again.";
        console.error("Currency conversion error:", error);
    });
});

// ===== RETURN TO HOME ON PAGE LOAD =====
history.scrollRestoration = "manual";

window.addEventListener("pageshow", () => {

    window.addEventListener("pageshow", () => {
        window.scrollTo(0, 0);
    });
});

// ===== HAMBURGER MENU =====
const menuToggle = document.getElementById("menu_toggle");
const navMenu = document.querySelector("nav");

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
    
});