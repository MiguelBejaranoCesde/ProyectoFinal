// Mostrar usuario y contraseña guardados en LocalStorage
window.onload = function() {
    const username = localStorage.getItem("createdUsername") || "";
    const password = localStorage.getItem("createdPassword") || "";

    const userSpan = document.getElementById("displayUsername");
    const passSpan = document.getElementById("displayPassword");

    userSpan.textContent = username;
    passSpan.textContent = password;
}

// Copiar al portapapeles con efecto microfeedback
function copyToClipboard(id) {
    const text = document.getElementById(id).textContent;
    navigator.clipboard.writeText(text).then(() => {
        const btn = document.querySelector(`#${id}`).nextElementSibling;
        btn.style.color = "#4db6ac";
        btn.style.transform = "scale(1.2)";
        setTimeout(() => {
            btn.style.color = "#90a4ae";
            btn.style.transform = "scale(1)";
        }, 400);
    });
}
function goBack() {
    window.history.back(); // vuelve a la página anterior (registro)
}

