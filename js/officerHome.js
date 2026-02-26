let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser || currentUser.role !== "officer") {
    window.location.href = "./login.html";
}

let bookings =
    JSON.parse(localStorage.getItem("bookings")) || {};

let bookingArray = Object.values(bookings);

bookingArray.sort((a, b) =>
    new Date(b.bookingDate) - new Date(a.bookingDate)
);

let bookingBody =
    document.getElementById("bookingBody");

function renderTable(data) {

    bookingBody.innerHTML = "";

    if (data.length === 0) {
        bookingBody.innerHTML =
            "<tr><td colspan='5'>No bookings found</td></tr>";
        return;
    }

    data.forEach(b => {

        let row = `
            <tr>
                <td>${b.customerId}</td>
                <td>${b.bookingId}</td>
                <td>${new Date(b.bookingDate)
                        .toLocaleString()}</td>
                <td>${b.receiverDetails.name}</td>
                <td>${b.status}</td>
            </tr>
        `;

        bookingBody.innerHTML += row;
    });
}

renderTable(bookingArray);


document.getElementById("searchBtn")
.addEventListener("click", () => {

    let value =
        document.getElementById("searchInput")
        .value.trim();

    let resultBox =
        document.getElementById("searchResult");

    resultBox.textContent = "";

    if (!value) {
        renderTable(bookingArray);
        return;
    }

    let filtered = bookingArray.filter(b =>
        b.customerId === value ||
        b.bookingId === value
    );

    if (filtered.length === 0) {
        resultBox.textContent =
            "No matching booking found.";
    } else {
        resultBox.textContent =
            "Search result:";
    }

    renderTable(filtered);

});