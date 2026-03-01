// Apartado para cosas al cargar la pagina del local storage =========================================
// Al cargar la página, aplicar preferencia guardada
window.onload = () => {
    if (localStorage.getItem('theme') === 'dark') {
        document.documentElement.classList.add('dark');
    }
    
    document.getElementById("menuBtn")
    .addEventListener("click", () => {
        document.getElementById("navHid")
            .classList.toggle("hidden");
    });

    cargarPantalla('inicio');
};

// revisar el estado de los sorteos y mostrar los activos (si es que hay)

// Funciones =========================================================================================
function cargarPantalla(vista) {
    fetch("html/" + vista + ".html")
        .then(response => response.text())
        .then(html => {
            document.getElementById("principal").innerHTML = html;
        })
        .catch(error => console.error("Error al continuar con la operacion"))
};

// Declaracion de variables ==========================================================================



// Guardado de elementos en local storage ============================================================
// guarda la conf actual de la vista 
function toggleDarkMode() {
    const html = document.documentElement;

    html.classList.toggle('dark');
    if (html.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
}




// Eventos ===========================================================================================
// Asignar evento al botón
document.getElementById('BtnOscuro').addEventListener('click', toggleDarkMode);