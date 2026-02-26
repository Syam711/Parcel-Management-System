let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "./login.html";
}

document.getElementById("home").addEventListener('click', (e)=>{
    window.location.href = `./${currentUser.role}Home.html`;
})
document.getElementById("username").textContent = currentUser.name.toUpperCase();


document.getElementById("logout").addEventListener("click", (e) => {

    e.preventDefault();

    localStorage.removeItem("currentUser");

    window.location.href = "./login.html";
});

setTimeout(()=>{
    document.querySelector('.welcome').style.display = 'none';
}, 5000);
