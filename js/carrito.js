let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  if (!producto) return;

  carrito.push(producto);
  guardarCarrito();
  actualizarTotal();
  renderCarrito();
}

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function calcularTotal() {
  return carrito.reduce((acc, prod) => acc + prod.precio, 0);
}

function actualizarTotal() {
  document.getElementById("total").textContent = calcularTotal();
}

function renderCarrito() {
  const lista = document.getElementById("listaCarrito");
  lista.innerHTML = "";

  carrito.forEach((producto, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${producto.nombre} - $${producto.precio}
      <button onclick="eliminarProducto(${index})">X</button>
    `;
    lista.appendChild(li);
  });
}

function eliminarProducto(index) {
  carrito.splice(index, 1);
  guardarCarrito();
  actualizarTotal();
  renderCarrito();
}

function finalizarCompra() {
  const mensaje = document.getElementById("mensajeCarrito");

  if (carrito.length === 0) {
    mensaje.textContent = "El carrito está vacío 🛒";
    mensaje.style.color = "red";
    return;
  }

  const total = calcularTotal();

  mensaje.textContent = "Gracias por tu compra 💪 Total: $" + total;
  mensaje.style.color = "green";

  carrito = [];
  localStorage.removeItem("carrito");
  actualizarTotal();
  renderCarrito();
}


  carrito = [];
  localStorage.removeItem("carrito");
  actualizarTotal();
  renderCarrito();


document.addEventListener("DOMContentLoaded", () => {
  actualizarTotal();
  renderCarrito();

  const btnFinalizar = document.getElementById("btnFinalizar");

  if (btnFinalizar) {
    btnFinalizar.addEventListener("click", finalizarCompra);
  }
});

