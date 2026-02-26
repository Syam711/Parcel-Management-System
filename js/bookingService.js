let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "./login.html";
}

document.getElementById("back-btn").addEventListener('click', (e)=>{
    window.location.href = `./${currentUser.role}Home.html`;
})

let senderName = document.getElementById("senderName");
let senderAddress = document.getElementById("senderAddress");
let senderContact = document.getElementById("senderContact");

senderName.value = currentUser.name;
senderAddress.value = currentUser.address;
senderContact.value =
    currentUser.countryCode + " " + currentUser.mobileNumber;

if (currentUser.role === "customer") {

    senderName.readOnly = true;
    senderAddress.readOnly = true;
    senderContact.readOnly = true;

} else if (currentUser.role === "officer") {

    senderName.readOnly = false;
    senderAddress.readOnly = false;
    senderContact.readOnly = false;
}



function calculateCost() {

    let weight = Number(document.getElementById("weight").value);
    let size = document.getElementById("size").value;
    let delivery = document.getElementById("delivery").value;

    let cost = 50;

    if (weight > 5) cost += 40;

    if (size === "medium") cost += 30;
    if (size === "large") cost += 60;

    if (delivery === "express") cost += 100;

    if (document.getElementById("insurance").checked)
        cost += 50;

    if (document.getElementById("trackingService").checked)
        cost += 20;

    document.getElementById("totalCost").textContent = cost;
}

document.querySelectorAll("input, select")
    .forEach(el => el.addEventListener("change", calculateCost));



function generateBookingId() {
    let id = "";
    for (let i = 0; i < 12; i++) {
        id += Math.floor(Math.random() * 10);
    }
    return id;
}



document.getElementById("bookingForm")
.addEventListener("submit", function (e) {

    e.preventDefault();

    let valid = true;

    function setError(id, msg) {
        document.getElementById(id).textContent = msg;
        valid = false;
    }

    document.querySelectorAll(".error")
        .forEach(el => el.textContent = "");


    let sName = senderName.value.trim();
    let sAddress = senderAddress.value.trim();
    let sContact = senderContact.value.trim();

    let receiverName = document.getElementById("receiverName").value.trim();
    let receiverAddress = document.getElementById("receiverAddress").value.trim();
    let receiverPin = document.getElementById("receiverPin").value.trim();
    let receiverContact = document.getElementById("receiverContact").value.trim();

    let weight = document.getElementById("weight").value;
    let size = document.getElementById("size").value;
    let description = document.getElementById("description").value.trim();
    let delivery = document.getElementById("delivery").value;
    let packaging = document.getElementById("packaging").value;
    let pickupTime = document.getElementById("pickupDate").value;
    let cost = document.getElementById("totalCost").textContent;


    if (!receiverName)
        setError("errReceiverName", "Receiver name required");

    if (!receiverAddress)
        setError("errReceiverAddress", "Receiver address required");

    if (!/^\d{6}$/.test(receiverPin))
        setError("errReceiverPin", "Enter valid 6 digit pin");

    if (!/^\d{10}$/.test(receiverContact))
        setError("errReceiverContact", "Enter valid 10 digit contact");


    if (!weight || weight <= 0)
        setError("errWeight", "Enter valid weight");

    if (!size)
        setError("errSize", "Select parcel size");

    if (!description)
        setError("errDesc", "Description required");

    if (!pickupTime)
        setError("errDate", "Select pickup date");


    if (currentUser.role === "officer") {

        if (!sName)
            valid = false;

        if (!sAddress)
            valid = false;

        let digits = sContact.replace(/\D/g, '');

        if (!/^\d{10}$/.test(digits))
            valid = false;
    }


    if (!valid) return;



    let bookingId = generateBookingId();

    let bookingData = {

        bookingId: bookingId,

        customerId: currentUser.userName,

        senderDetails: {
            name: sName,
            address: sAddress,
            contact: sContact
        },

        receiverDetails: {
            name: receiverName,
            address: receiverAddress,
            pin: receiverPin,
            contact: receiverContact
        },

        parcelDetails: {
            weight: weight,
            size: size,
            description: description
        },

        shippingDetails: {
            deliveryType: delivery,
            packaging: packaging
        },

        pickupTime: pickupTime,
        dropoffTime: null,

        bookingDate: new Date().toISOString(),

        status: "Pending Payment",
        paymentStatus: "Unpaid",
        paymentTime: null,

        cost: cost
    };


    localStorage.setItem(
        "currentBooking",
        JSON.stringify(bookingData)
    );


    window.location.href = "./payments.html";

});