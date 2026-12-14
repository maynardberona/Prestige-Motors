
// =====SELECT HTML ELEMENTS====
const carSelect = document.getElementById("carSelect");
const carImage = document.getElementById("carImage");
const carName = document.getElementById("carName");
const carPrice = document.getElementById("carPrice");

    //FANANCING ELEMENTS
const downPayment = document.getElementById("downPayment");
const loanYears = document.getElementById("loanYears");
const calculateBtn = document.getElementById("calculateBtn");

    //RESULT ELEMENTS
const loanAmount = document.getElementById("loanAmount");
const interestAmount = document.getElementById("interestAmount");
const totalAmount = document.getElementById("totalAmount");
const monthlyPayment = document.getElementById("monthlyPayment");

// =====SELECTED VEHICLE PRICE====
let selectedPrice = 0;

// =====VEHICLE DATA====
const cars = [
    {
        name: "Porsche 911 Carrera",
        price: 12500000,
        image: "image/porsche-911.webp"
    },
    {
        name: "Mercedes-AMG GT",
        price: 15000000,
        image: "image/mercedes-amg-gt.webp"
    },
    {
        name: "BMW M4 Competition",
        price: 8500000,
        image: "image/bmw-m4.webp"
    },
    {
        name: "Lamborghini Huracán",
        price: 25000000,
        image: "image/lamborghini-huracan.webp"
    },
    {
        name: "Ferrari 488 GTB",
        price: 22000000,
        image: "image/ferrari-488.webp"
    },
    {
        name: "Audi R8",
        price: 18000000,
        image: "image/audi-r8.webp"
    },
    {
        name: "McLaren 720S",
        price: 23000000,
        image: "image/mclaren-720s.webp"
    }

];

// =====POPULATE VEHICLE DROPDOWN====
cars.forEach(car => {
    const option = document.createElement("option");

    option.value = car.name;
    option.textContent = car.name;

    carSelect.appendChild(option);
});

// =====DISPLAY SELECTED VEHICLE====
carSelect.addEventListener("change", () => {

    const selectedCar = cars.find(car => car.name === carSelect.value);

        downPayment.value = "";
        loanYears.value = "";

    loanAmount.textContent = "Loan Amount: ₱0.00";
    interestAmount.textContent = "Total Interest: ₱0.00";
    totalAmount.textContent = "Total Amount Payable: ₱0.00";
    monthlyPayment.textContent = "Estimated Monthly Payment: ₱0.00";

    if (!selectedCar) {
        selectedPrice = 0;
        carName.textContent = "";
        carPrice.textContent = "";
        carImage.style.display = "none";
        return;
    }

    selectedPrice = selectedCar.price;

    carName.textContent = selectedCar.name;

    carPrice.textContent = "₱" + selectedCar.price.toLocaleString("en-PH");

    carImage.src = selectedCar.image;
    carImage.style.display = "block";

});

// =====CALCULATE FINANCING====
calculateBtn.addEventListener("click", () => {

    const downPaymentValue = Number(downPayment.value);
    const years = Number(loanYears.value);
    
    if (
        selectedPrice === 0 ||
        downPaymentValue <= 0 ||
        downPaymentValue >= selectedPrice ||
        years === 0
    ) {
        alert("Please check your vehicle and financing details.");
        return;
    }

    // ===== MONTHLY INTEREST COMPUTATION =====
    const principal = selectedPrice - downPaymentValue;
    const annualRate = 0.10;
    const monthlyRate = annualRate / 12;
    const months = years * 12;

    const interest = principal * monthlyRate * months;
    const total = principal + interest;
    const monthlyPaymentAmount = total / months;

    loanAmount.textContent = "Loan Amount: ₱" + principal.toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    interestAmount.textContent = "Total Interest: ₱" + interest.toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    totalAmount.textContent = "Total Amount Payable: ₱" + total.toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    monthlyPayment.textContent = "Estimated Monthly Payment: ₱" + monthlyPaymentAmount.toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
});