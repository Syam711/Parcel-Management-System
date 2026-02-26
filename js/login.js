let form = document.querySelector('form');
let users = JSON.parse(localStorage.getItem('users'));

if (!users) {
    users = {
        officers: {
            'officer1': {
                'key' : "12345",
                'name' : "officer-test",
                'email' : "testOfficer@email.com",
                'mobileNumber' : '1234567890',
                'countryCode' : '+91',
                'address' : 'right here'
            }
        },
        customers: {
            'user1': {
                'key' : "12345",
                'name' : "user-test",
                'email' : "testUser@email.com",
                'mobileNumber' : '1234567890',
                'countryCode' : '+91',
                'address' : 'right here'
            }
        }
    }

    localStorage.setItem('users', JSON.stringify(users));
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    showMessage("", "");

    let data = new FormData(form);

    let role = data.get('role'); 
    let userName = data.get('userName');
    let pass = data.get('password');

    if (userName.length < 5) {
        showMessage("User Name should be more than 5 characters.", "red");
        return;
    }

    let selectedGroup = role === "officer" ? users.officers : users.customers;

    if (!selectedGroup[userName] ||
        selectedGroup[userName].key !== pass) {

        showMessage("Invalid username or password", "red");
        return;
    }

    let tmp = selectedGroup[userName];
    tmp['userName'] = userName;
    tmp['role'] = role;
    localStorage.setItem(
        "currentUser",
        JSON.stringify(tmp)
    );

    if (role === "officer") {
        window.location.href = "./officerHome.html";
    } else {
        window.location.href = "./customerHome.html";
    }
});

function showMessage(msg, col) {
    let message = document.querySelector('.message');
    message.textContent = msg;
    message.style.color = col;
}