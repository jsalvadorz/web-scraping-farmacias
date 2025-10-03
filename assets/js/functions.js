// js/functions.js

// Función para inicializar el menú de navegación
export function initNavMenu() {
    const navList = document.querySelector(".nav-list");
    const toggle = document.querySelector(".nav-toggle");

    if (!navList || !toggle) return;

    toggle.addEventListener("click", () => {
        navList.classList.toggle("show");
        toggle.classList.toggle("active");
    });

    document.addEventListener("click", (e) => {
        if (!e.target.closest(".nav-list, .nav-toggle") && navList.classList.contains("show")) {
        navList.classList.remove("show");
        toggle.classList.remove("active");
        }
    });
}

// Función para eliminar etiquetas HTML de una cadena
export function stripHTML(html) {
	const tmp = document.createElement("div");
	tmp.innerHTML = html;
	return [...tmp.childNodes]
		.map(node => node.textContent.trim())
		.filter(Boolean)
		.join(" ");
}

// Función para actualizar el año en el pie de página
export function formatDate() {
    const yearSpan = document.querySelector("#year");
    yearSpan.textContent = new Date().getFullYear();
}