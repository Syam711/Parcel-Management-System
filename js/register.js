let form = document.querySelector("form");

let users = JSON.parse(localStorage.getItem("users"));
let msgUser = document.querySelector('.msg-user');
let msgPass = document.querySelector('.msg-pass');

let popup = document.getElementById("successPopup");
let popUsername = document.getElementById("pop-username");
let popName = document.getElementById("pop-name");
let popEmail = document.getElementById("pop-email");
let continueBtn = document.getElementById("continueBtn");

if (!users) {
    users = {
        officers: {},
        customers: {}
    };
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    msgPass.textContent = "";
    msgUser.textContent = "";

    let data = new FormData(form);

    let username = data.get("username").trim();
    let pass1 = data.get("pass-1");
    let pass2 = data.get("pass-2");

    let name = data.get("name");
    let email = data.get("email");

    let mobileNumber = data.get("mobile-number");
    let countryCode = data.get("country-code");

    let address =
        data.get("add-line-1") + ", " +
        data.get("add-city") + ", " +
        data.get("add-state") + " - " +
        data.get("add-pin");

    if (username.length < 5) {
        msgUser.textContent = "Username must be at least 5 characters";
        msgUser.style.color = "red";
        return;
    }

    if (users.customers[username]) {
        msgUser.textContent = "Username already exists";
        msgUser.style.color = "red";
        return;
    }

    if (pass1 !== pass2) {
        msgPass.textContent = "Passwords do not match";
        msgPass.style.color = "red";
        return;
    }

    users.customers[username] = {
        'userName' : userName,
        key: pass1,
        name: name,
        email: email,
        mobileNumber: mobileNumber,
        countryCode: countryCode,
        address: address
    };

    localStorage.setItem("users", JSON.stringify(users));

    localStorage.setItem(
        "currentUser",
        JSON.stringify({
            'name': name,
            'userName': userName,
            email: email,
            mobileNumber: mobileNumber,
            countryCode: countryCode,
            address: address,
            role: "customer"
        })
    );

    popUsername.textContent = username;
    popName.textContent = name;
    popEmail.textContent = email;

    popup.style.display = "flex";
});

continueBtn.addEventListener("click", () => {
    window.location.href = "./customerHome.html";
});