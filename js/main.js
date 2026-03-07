const buscador = document.getElementById("buscador");
let productos = [];

const contenedorProductos = document.getElementById("productos");

async function cargarProductos() {

  const response = await fetch("./data/productos.json");

  productos = await response.json();

  renderProductos();
}

function renderProductos(lista = productos) {

  contenedorProductos.innerHTML = "";

  lista.forEach(producto => {
    const card = document.createElement("div");
    card.innerHTML = `
  <img src="${producto.imagen}" alt="${producto.nombre}" class="producto-img">
  <h3>${producto.nombre}</h3>
  <p>$${producto.precio}</p>
  <button onclick="agregarAlCarrito(${producto.id})">Agregar</button>
`;
    contenedorProductos.appendChild(card);
  });
  activarBotones();
}

function activarBotones() {
  document.querySelectorAll(".btn-agregar").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      agregarAlCarrito(id);
    });
  });

}

cargarProductos();
buscador.addEventListener("input", () => {
  const texto = buscador.value.toLowerCase();
  const filtrados = productos.filter(producto =>
    producto.nombre.toLowerCase().includes(texto)
  );
  renderProductos(filtrados);

});
