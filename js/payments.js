let currentUser = JSON.parse(localStorage.getItem("currentUser"));
let currentBooking = JSON.parse(localStorage.getItem("currentBooking"));

if (!currentUser || !currentBooking) {
    window.location.href = "./login.html";
}

document.getElementById("username").textContent =
    currentUser.name;

document.getElementById("logout")
.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "./login.html";
});

document.getElementById("billAmount").value =
    "₹ " + currentBooking.cost;


document.getElementById("backBtn")
.addEventListener("click", () => {
    window.location.href = "./bookingService.html";
});


document.getElementById("payNow")
.addEventListener("click", () => {

    let mode = document.getElementById("paymentMode").value;

    if (!mode) {
        alert("Please select payment mode");
        return;
    }

    document.getElementById("paymentSection").style.display = "none";
    document.getElementById("cardSection").style.display = "block";
});


document.getElementById("makePayment")
.addEventListener("click", () => {

    let cardNo = document.getElementById("cardNumber").value.trim();
    let holder = document.getElementById("cardHolder").value.trim();
    let expiry = document.getElementById("expiry").value.trim();
    let cvv = document.getElementById("cvv").value.trim();

    let errorBox = document.getElementById("cardError");
    errorBox.textContent = "";

    if (!/^\d{16}$/.test(cardNo)) {
        errorBox.textContent = "Card number must be 16 digits";
        return;
    }

    if (!holder) {
        errorBox.textContent = "Card holder name required";
        return;
    }

    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
        errorBox.textContent = "Expiry must be MM/YY";
        return;
    }

    if (!/^\d{3}$/.test(cvv)) {
        errorBox.textContent = "CVV must be 3 digits";
        return;
    }

    currentBooking.paymentStatus = "Paid";
    currentBooking.paymentTime = new Date().toISOString();
    currentBooking.status = "Booked";

    let bookings =
        JSON.parse(localStorage.getItem("bookings")) || {};

    bookings[currentBooking.bookingId] = currentBooking;

    localStorage.setItem("bookings",
        JSON.stringify(bookings));

    localStorage.removeItem("currentBooking");

    alert("Payment Successful!\nBooking ID: "
        + currentBooking.bookingId);

    window.location.href = "./invoice.html";

});