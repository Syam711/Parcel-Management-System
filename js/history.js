let currentUser =
    JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "./login.html";
}

document.getElementById("username").textContent =
    currentUser.userName;

document.getElementById("logout")
.addEventListener("click", ()=>{
    localStorage.removeItem("currentUser");
    window.location.href = "./login.html";
});

document.getElementById("home")
.addEventListener('click', ()=>{
    window.location.href =
        `./${currentUser.role}Home.html`;
});


let bookings =
    JSON.parse(localStorage.getItem("bookings")) || {};

let bookingArray =
    Object.values(bookings)
    .sort((a,b)=>
        new Date(b.bookingDate) -
        new Date(a.bookingDate)
    );

let filterSection =
    document.getElementById("filterSection");

let pageTitle =
    document.getElementById("pageTitle");

let filteredData = [];

if (currentUser.role === "customer") {

    pageTitle.textContent = "My Booking History";

    filterSection.style.display = "none";

    filteredData =
        bookingArray.filter(b =>
            b.customerId === currentUser.userName
        );

} else if (currentUser.role === "officer") {

    pageTitle.textContent = "Officer Booking History";

    filterSection.style.display = "flex";

    filteredData = [...bookingArray];
}


let page = 1;
let perPage = 5;

function renderTable(){

    let tbody =
        document.getElementById("bookingBody");

    tbody.innerHTML = "";

    let start = (page - 1) * perPage;
    let end = start + perPage;

    let pageData =
        filteredData.slice(start, end);

    if(pageData.length === 0){
        tbody.innerHTML =
            "<tr><td colspan='7'>No bookings found</td></tr>";
        return;
    }

    pageData.forEach(b => {

        let row = `
            <tr>
                <td>${b.customerId}</td>
                <td>${b.bookingId}</td>
                <td>${new Date(b.bookingDate)
                        .toLocaleString()}</td>
                <td>${b.receiverDetails.name}</td>
                <td>${b.receiverDetails.address}</td>
                <td>₹ ${b.cost}</td>
                <td>${b.status}</td>
            </tr>
        `;

        tbody.innerHTML += row;
    });

    document.getElementById("prevBtn")
        .disabled = (page === 1);

    document.getElementById("nextBtn")
        .disabled =
            (end >= filteredData.length);
}

renderTable();


document.getElementById("filterBtn")
.addEventListener("click", ()=>{

    if (currentUser.role !== "officer")
        return;

    let custId =
        document.getElementById("customerFilter")
        .value.trim();

    let fromDate =
        document.getElementById("fromDate").value;

    let toDate =
        document.getElementById("toDate").value;

    filteredData = bookingArray.filter(b => {

        let matchCustomer =
            !custId || b.customerId === custId;

        let bookingDate =
            new Date(b.bookingDate);

        let matchFrom =
            !fromDate ||
            bookingDate >= new Date(fromDate);

        let matchTo =
            !toDate ||
            bookingDate <= new Date(toDate);

        return matchCustomer &&
                matchFrom &&
                matchTo;
    });

    page = 1;
    renderTable();
});


document.getElementById("prevBtn")
.addEventListener("click", ()=>{
    if(page > 1){
        page--;
        renderTable();
    }
});

document.getElementById("nextBtn")
.addEventListener("click", ()=>{
    if(page * perPage < filteredData.length){
        page++;
        renderTable();
    }
});