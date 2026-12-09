const productos = [
  { id: 1, nombre: 'Teclado', precio: 45, stock: 10 },
  { id: 2, nombre: 'Ratón', precio: 25, stock: 0 }
];

function crearElemento(producto) {
  const plantilla = document.querySelector('#plantilla-producto');
  const copia = plantilla.content.cloneNode(true);
  const li = copia.querySelector('li');
  li.dataset.id = producto.id;
  li.querySelector('.nombre').textContent = producto.nombre;
  li.querySelector('.precio').textContent = `${producto.precio} €`;
  li.querySelector('.stock').textContent = producto.stock;
  li.classList.toggle('agotado', producto.stock === 0);
  return li;
}


for(const producto of productos){
    const li = crearElemento(producto);
    document.querySelector("ul").appendChild(li);
}

