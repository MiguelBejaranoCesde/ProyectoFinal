const generateBtn = document.getElementById("generateBtn");
const firstNamesInput = document.getElementById("firstNames");
const lastNamesInput = document.getElementById("lastNames");
const companyInput = document.getElementById("company");

generateBtn.addEventListener("click", () => {
    const firstNames = firstNamesInput.value.trim().split(" ");
    const lastNames = lastNamesInput.value.trim().split(" ");
    const company = companyInput.value.trim().toLowerCase();

    if (!firstNames[0] || !lastNames[0] || !company) {
        alert("Por favor completa todos los campos.");
        return;
    }

    // Generar usuario
    // Generar usuario
let user = "";
if (firstNames.length >= 2) {
    user += firstNames[0][0] + firstNames[1][0]; // dos iniciales
} else {
    user += firstNames[0][0]; // solo la primera letra
}

// Apellido completo (primer apellido)
user += lastNames[0]; 

user = user.toLowerCase();


    // Generar correo corporativo
    const email = `${user}@${company}.com`;

    // Guardar en LocalStorage
    localStorage.setItem("firstNames", firstNamesInput.value);
    localStorage.setItem("lastNames", lastNamesInput.value);
    localStorage.setItem("company", companyInput.value);
    localStorage.setItem("generatedUser", user);
    localStorage.setItem("generatedEmail", email);

    // Ir a la página de registro
    window.location.href = "index.html";
});
