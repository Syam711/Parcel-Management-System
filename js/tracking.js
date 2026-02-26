let currentUser = JSON.parse(localStorage.getItem("currentUser"));
let bookings = JSON.parse(localStorage.getItem("bookings")) || {};

if (!currentUser) {
    window.location.href = "./login.html";
}

document.getElementById("home").addEventListener('click', (e)=>{
    window.location.href = `./${currentUser.role}Home.html`;
})
document.getElementById("username").textContent =
    currentUser.name;

document.getElementById("logout")
.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "./login.html";
});

let selectedBooking = null;


document.getElementById("searchBtn")
.addEventListener("click", () => {

    let bookingId =
        document.getElementById("bookingIdInput").value.trim();

    let errorBox = document.getElementById("errorMsg");
    let resultBox = document.getElementById("resultBox");
    let officerControls =
        document.getElementById("officerControls");

    errorBox.textContent = "";
    resultBox.style.display = "none";
    officerControls.style.display = "none";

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

    let booking = bookings[bookingId];

    if (currentUser.role === "customer") {
        if (booking.customerId !== currentUser.userName) {
            errorBox.textContent =
                "You are not authorized to view this booking.";
            return;
        }
    }

    selectedBooking = booking;

    document.getElementById("resCustomer").textContent =
        booking.customerId;

    document.getElementById("resReceiver").textContent =
        booking.receiverDetails.name;

    document.getElementById("resStatus").textContent =
        booking.status;

    document.getElementById("resPickup").textContent =
        booking.pickupTime || "Not Scheduled";

    document.getElementById("resDrop").textContent =
        booking.dropoffTime || "Not Delivered";

    resultBox.style.display = "block";

    if (currentUser.role === "officer") {
        officerControls.style.display = "block";
    }

});


document.getElementById("updateBtn")
.addEventListener("click", () => {

    if (!selectedBooking) return;

    let newStatus =
        document.getElementById("statusSelect").value;

    if (!newStatus) {
        alert("Select a status");
        return;
    }

    if (selectedBooking.status === "Delivered") {
        if (newStatus==="Returned"){
            selectedBooking.status = "Returned";
        }
        else{
            alert("Cannot update. Already delivered.");
            return;
        }   
    }

    selectedBooking.status = newStatus;

    if (newStatus === "Delivered") {
        selectedBooking.dropoffTime =
            new Date().toISOString();
    }

    bookings[selectedBooking.bookingId] =
        selectedBooking;

    localStorage.setItem("bookings",
        JSON.stringify(bookings));

    document.getElementById("resStatus").textContent =
        newStatus;

    alert("Status updated successfully!");

});