// Traemos el contenedor donde van los productos
const contenedorProductos = document.getElementById("productos");

function renderProductos() {
  contenedorProductos.innerHTML = "";

// Recorremos el array de productos
 productos.forEach(producto => {
    const card = document.createElement("div");
    card.classList.add("card-producto");

    card.innerHTML = `
      <h3>${producto.nombre}</h3>
      <p>$${producto.precio}</p>
      <button class="btn-agregar" data-id="${producto.id}">
        Agregar
      </button>
    `;

    contenedorProductos.appendChild(card);
  });

  activarBotones();
}


// IMPORTANTE: agregar eventos a los botones
function activarBotones() {
  document.querySelectorAll(".btn-agregar").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      agregarAlCarrito(id);
    });
  });
}

renderProductos();