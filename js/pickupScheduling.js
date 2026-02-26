let currentUser = JSON.parse(localStorage.getItem("currentUser"));
let bookings = JSON.parse(localStorage.getItem("bookings")) || {};

if (!currentUser || currentUser.role !== "officer") {
    window.location.href = "./login.html";
}

document.getElementById("home").addEventListener('click', (e)=>{
    window.location.href = `./${currentUser.role}Home.html`;
})

document.getElementById("username").textContent =
    currentUser.userName;

document.getElementById("logout")
.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "./login.html";
});

let selectedBooking = null;


document.getElementById("searchBtn")
.addEventListener("click", () => {

    let bookingId =
        document.getElementById("bookingIdInput")
        .value.trim();

    let errorBox =
        document.getElementById("errorMsg");

    let infoBox =
        document.getElementById("bookingInfo");

    errorBox.textContent = "";
    infoBox.style.display = "none";

    if (!/^\d{12}$/.test(bookingId)) {
        errorBox.textContent =
            "Booking ID must be exactly 12 digits.";
        return;
    }

    if (!bookings[bookingId]) {
        errorBox.textContent =
            "Booking not found.";
        return;
    }

    selectedBooking = bookings[bookingId];

    if (selectedBooking.status === "Delivered") {
        errorBox.textContent =
            "Cannot schedule pickup. Package already delivered.";
        return;
    }

    document.getElementById("custId").textContent =
        selectedBooking.customerId;

    document.getElementById("receiver").textContent =
        selectedBooking.receiverDetails.name;

    document.getElementById("currentStatus").textContent =
        selectedBooking.status;

    if (selectedBooking.pickupTime) {
        document.getElementById("pickupTimeInput").value =
            selectedBooking.pickupTime;
    }

    infoBox.style.display = "block";
});


document.getElementById("saveBtn")
.addEventListener("click", () => {

    if (!selectedBooking) return;

    let pickupTime =
        document.getElementById("pickupTimeInput")
        .value;

    if (!pickupTime) {
        alert("Please select pickup date and time.");
        return;
    }

    selectedBooking.pickupTime = pickupTime;

    if (selectedBooking.status === "Booked") {
        selectedBooking.status = "Picked Up";
    }

    bookings[selectedBooking.bookingId] =
        selectedBooking;

    localStorage.setItem("bookings",
        JSON.stringify(bookings));

    alert("Pickup scheduled successfully!");

});