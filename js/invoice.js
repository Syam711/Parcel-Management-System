let currentUser = JSON.parse(localStorage.getItem("currentUser"));
let bookings = JSON.parse(localStorage.getItem("bookings"));

if (!currentUser || !bookings) {
    window.location.href = "./login.html";
}

document.getElementById("username").textContent =
    currentUser.name;

document.getElementById("logout")
.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "./login.html";
});

let bookingList = Object.values(bookings)
    .filter(b => b.customerId === currentUser.username);

if (bookingList.length === 0) {
    window.location.href = "./customerHome.html";
}

let latestBooking =
    bookingList.sort((a,b) =>
        new Date(b.bookingDate) - new Date(a.bookingDate)
    )[0];


document.getElementById("rName").textContent =
    latestBooking.receiverDetails.name;

document.getElementById("rAddress").textContent =
    latestBooking.receiverDetails.address;

document.getElementById("rPin").textContent =
    latestBooking.receiverDetails.pin;

document.getElementById("rMobile").textContent =
    latestBooking.receiverDetails.contact;

document.getElementById("pWeight").textContent =
    latestBooking.parcelDetails.weight;

document.getElementById("pDesc").textContent =
    latestBooking.parcelDetails.description;

document.getElementById("pDelivery").textContent =
    latestBooking.shippingDetails.deliveryType;

document.getElementById("pPack").textContent =
    latestBooking.shippingDetails.packaging;

document.getElementById("pPickup").textContent =
    latestBooking.pickupTime;

document.getElementById("pDrop").textContent =
    latestBooking.dropoffTime || "Not yet delivered";

document.getElementById("pCost").textContent =
    latestBooking.cost;

document.getElementById("pPayTime").textContent =
    new Date(latestBooking.paymentTime).toLocaleString();

document.getElementById("pBookingId").textContent =
    latestBooking.bookingId;