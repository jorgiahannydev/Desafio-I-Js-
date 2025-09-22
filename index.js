precio = 400000

precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio

let cantidad = 0;
const cantidadSpan = document.querySelector(".cantidad");
const totalSpan = document.querySelector(".valor-total");

function actualizarTotal() {
  const total = precio * cantidad;
  totalSpan.innerHTML = total;
}

function incrementar() {
  cantidad = cantidad + 1;
  cantidadSpan.innerHTML = cantidad;
  actualizarTotal();
}

function disminuir() {
  if (cantidad > 0) {
    cantidad = cantidad - 1;
    cantidadSpan.innerHTML = cantidad;
    actualizarTotal();
  }
}

actualizarTotal();