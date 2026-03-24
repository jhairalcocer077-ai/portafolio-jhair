const contenedor = document.getElementById("libros");
const pagDiv = document.getElementById("paginacion");

let guardados = JSON.parse(localStorage.getItem("guardados")) || [];

let libros = [];
let paginaActual = 1;
let busqueda = "";

const librosPorPagina = 18;
const paginasAPI = 5;

// INPUT BUSCADOR
const input = document.querySelector(".buscador__buscar");

input.addEventListener("input", (e) => {
  busqueda = e.target.value.toLowerCase();
  paginaActual = 1;
  mostrarPagina(paginaActual);
  crearPaginacion();
});

// TRAER LIBROS
async function traerLibros() {
  libros = [];

  for (let page = 1; page <= paginasAPI; page++) {
    const res = await fetch(`https://openlibrary.org/search.json?q=harry+potter&page=${page}`);
    const data = await res.json();

    const filtrados = data.docs.filter(libro => libro.cover_i);
    libros = libros.concat(filtrados);
  }

  mostrarPagina(paginaActual);
  crearPaginacion();
}

// MOSTRAR LIBROS
function mostrarPagina(num) {
  contenedor.innerHTML = "";

  const filtrados = libros.filter(libro =>
    libro.title.toLowerCase().includes(busqueda)
  );

  const inicio = (num - 1) * librosPorPagina;
  const fin = inicio + librosPorPagina;
  const lista = filtrados.slice(inicio, fin);

  lista.forEach(libro => {
    const div = document.createElement("div");
    div.classList.add("libro");

    const img = document.createElement("img");
    img.src = `https://covers.openlibrary.org/b/id/${libro.cover_i}-L.jpg`;

    const titulo = document.createElement("p");
    titulo.textContent = libro.title;

    // CLICK ABRIR
    div.addEventListener("click", () => {
      if (libro.ia) {
        window.open(`https://archive.org/details/${libro.ia[0]}`, "_blank");
      } else {
        window.open(`https://openlibrary.org${libro.key}`, "_blank");
      }
    });

    // ICONO GUARDAR
    const icono = document.createElement("span");

    const existe = guardados.some(l => l.key === libro.key);
    icono.textContent = existe ? "🔖" : "💾";

    icono.addEventListener("click", (e) => {
      e.stopPropagation();

      if (guardados.some(l => l.key === libro.key)) {
        guardados = guardados.filter(l => l.key !== libro.key);
        icono.textContent = "📑";
      } else {
        guardados.push(libro);
        icono.textContent = "🔖";
      }

      localStorage.setItem("guardados", JSON.stringify(guardados));
    });

    div.appendChild(icono);
    div.appendChild(img);
    div.appendChild(titulo);

    contenedor.appendChild(div);
  });
}

// PAGINACIÓN
function crearPaginacion() {
  pagDiv.innerHTML = "";

  const filtrados = libros.filter(libro =>
    libro.title.toLowerCase().includes(busqueda)
  );

  const total = Math.ceil(filtrados.length / librosPorPagina);

  for (let i = 1; i <= total; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;

    if (i === paginaActual) btn.style.fontWeight = "bold";

    btn.onclick = () => {
      paginaActual = i;
      mostrarPagina(i);
      crearPaginacion();
    };

    pagDiv.appendChild(btn);
  }
}

// INICIAR
traerLibros();