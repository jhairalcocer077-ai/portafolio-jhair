const contenedor = document.getElementById("guardados");

let guardados = JSON.parse(localStorage.getItem("guardados")) || [];

guardados.forEach(libro => {
  const div = document.createElement("div");
  div.classList.add("libro");

  const img = document.createElement("img");
  img.src = `https://covers.openlibrary.org/b/id/${libro.cover_i}-M.jpg`;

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

  div.appendChild(img);
  div.appendChild(titulo);

  contenedor.appendChild(div);
});