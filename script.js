const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const continueBtn = document.getElementById("continueBtn");
const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");

// Cargar datos de start.html
window.onload = function() {
    const generatedUser = localStorage.getItem("generatedUser") || "";
    const generatedEmail = localStorage.getItem("generatedEmail") || "";

    if (!generatedUser || !generatedEmail) {
        // Si no hay datos de start, redirige a start.html
        window.location.href = "start.html";
        return;
    }

    usernameInput.value = generatedUser;
    emailInput.value = generatedEmail;
}

// Generar contraseña "memorable"
function generatePassword() {
    const citiesCountries = ["Bogota","Medellin","Cali","Cartagena","Colombia","Paris","London","Tokyo","NewYork","Madrid"];
    const symbols = ["*","+","!","$","@","#"];
    
    // Obtener primer apellido
    const lastNames = localStorage.getItem("lastNames") || "";
    const lastNamePart = lastNames.split(" ")[0] || "";

    // Elegir una ciudad o país aleatorio
    const city = citiesCountries[Math.floor(Math.random() * citiesCountries.length)];

    // Números aleatorios (ej: 2023 a 2032)
    const year = Math.floor(Math.random() * 10) + 2023;

    // Símbolos aleatorios
    const symbol1 = symbols[Math.floor(Math.random() * symbols.length)];
    const symbol2 = symbols[Math.floor(Math.random() * symbols.length)];

    // Combinar todo
    const pass = `${lastNamePart}${city}${year}${symbol1}${symbol2}`;
    passwordInput.value = pass;
    updateStrength();
}

// Mostrar/ocultar contraseña
function togglePassword() {
    if (passwordInput.type === "password") passwordInput.type = "text";
    else passwordInput.type = "password";
}

// Actualizar barra de fuerza
function updateStrength() {
    const pass = passwordInput.value;
    let strength = 0;
    if (pass.length >= 6) strength += 20;
    if (pass.length >= 10) strength += 20;
    if (/[A-Z]/.test(pass)) strength += 20;
    if (/[0-9]/.test(pass)) strength += 20;
    if (/[^A-Za-z0-9]/.test(pass)) strength += 20;

    strengthFill.style.width = strength + "%";
    strengthText.textContent = strength + "%";

    if (strength >= 70) continueBtn.classList.add("enabled");
    else continueBtn.classList.remove("enabled");
}

// Eventos
passwordInput.addEventListener("input", updateStrength);

// Continuar
continueBtn.addEventListener("click", () => {
    if (!continueBtn.classList.contains("enabled")) {
        alert("La contraseña debe tener al menos 70% de fuerza");
        return;
    }

    localStorage.setItem("createdUsername", usernameInput.value);
    localStorage.setItem("createdPassword", passwordInput.value);
    localStorage.setItem("createdEmail", emailInput.value);

    window.location.href = "welcome.html";
});
function goBack() {
    window.location.href = "start.html";
}
