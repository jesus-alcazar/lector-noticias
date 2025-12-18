const apiKey = "4aab7d0f85694765b40c38959e843cff";
const url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`;

const contenedorNoticias = document.getElementById("noticias");
const mensaje = document.getElementById("mensaje");
const btnRecargar = document.getElementById("btnRecargar");

async function cargarNoticias() {
    contenedorNoticias.innerHTML = "";
    mensaje.textContent = "Cargando noticias...";

    try {
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("Error al conectar con la API");
        }

        const datos = await respuesta.json();

        if (datos.articles.length === 0) {
            mensaje.textContent = "No hay noticias disponibles.";
            return;
        }

        mensaje.textContent = "";

        datos.articles.forEach(noticia => {
            const div = document.createElement("div");
            div.classList.add("noticia");

            div.innerHTML = `
                <h2>${noticia.title}</h2>
                <p>${noticia.description || "Sin descripción disponible."}</p>
                <a href="${noticia.url}" target="_blank">Leer noticia completa</a>
            `;

            contenedorNoticias.appendChild(div);
        });

    } catch (error) {
        mensaje.textContent = "No fue posible cargar las noticias. Intenta más tarde.";
    }
}

btnRecargar.addEventListener("click", cargarNoticias);
window.addEventListener("load", cargarNoticias);
