let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function agregarAlCarrito(id) {

  const producto = productos.find(p => p.id === id);
  const existente = carrito.find(p => p.id === id);

  if (existente) {
    existente.cantidad++;
  }else {
    carrito.push({...producto, cantidad: 1});
  }
  guardarCarrito();
  renderCarrito();
}


function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function calcularTotal() {
  return carrito.reduce((acc, prod) => acc + prod.precio, 0);
}

function actualizarCantidad(){
  const totalCantidad = carrito.reduce(
    (acc,prod)=> acc + prod.cantidad
  ,0);
  document.getElementById("cantidadProductos").textContent = totalCantidad;
}

function actualizarTotal(){
  document.getElementById("total").textContent = calcularTotal();
  actualizarCantidad();

}

function renderCarrito(){
  const lista = document.getElementById("listaCarrito");
  lista.innerHTML = "";
  carrito.forEach((producto,index)=> {
    const li = document.createElement("li");
    li.innerHTML = `
      ${producto.nombre}
        ${producto.nombre} - $${producto.precio}
      <button onclick="eliminarProducto(${index})">X</button>
    `;
    lista.appendChild(li);
  });
  actualizarTotal();
}

function eliminarProducto(index) {
  carrito.splice(index, 1);
  guardarCarrito();
  actualizarTotal();
  renderCarrito();
}

function finalizarCompra() {
  if (carrito.length === 0) {
    Swal.fire({
      icon: "warning",
      title: "Carrito vacío",
      text: "Agrega productos antes de comprar"
    });
    return;
  }

  const total = calcularTotal();
  Swal.fire({
    icon: "success",
    title: "Compra realizada",
    text: `Gracias por tu compra. Total: $${total}`
  });

  carrito = [];
  localStorage.removeItem("carrito");
  actualizarTotal();
  renderCarrito();
}

document.addEventListener("DOMContentLoaded", () => {
  actualizarTotal();
  renderCarrito();
  const btnFinalizar = document.getElementById("btnFinalizar");
  btnFinalizar.addEventListener("click", finalizarCompra);
});
