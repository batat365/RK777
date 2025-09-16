function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user && pass) {
        localStorage.setItem("lastUser", user);
        window.location.href = "index.html";
    } else {
        document.getElementById("loginInfo").innerHTML = "<p style='color:red'>Preencha todos os campos</p>";
    }
}

// Mostra último login
window.onload = () => {
    const lastUser = localStorage.getItem("lastUser");
    if (lastUser) {
        document.getElementById("loginInfo").innerHTML = `<p>Último login: <strong>${lastUser}</strong></p>`;
    }
};
