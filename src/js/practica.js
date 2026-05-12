const productos = [
  { nombre: "Arroz", precio: 2500, stock: 4 },
  { nombre: "Leche", precio: 3200, stock: 0 },
  { nombre: "Pan", precio: 500, stock: 8 },
  { nombre: "Huevos", precio: 700, stock: 12 }
];
const productoTotales=[...productos,{nombre: "panela", precio: 1200, stock: 20}];

console.log(productoTotales)

const productoExistente=productos.filter(producto=>producto.stock > 0)
console.log(productoExistente)

const totalInventario=productos.map(producto=>producto.precio*producto.stock)
const totalStock=totalInventario.reduce((acc,producto)=>producto+acc,0)
console.log(totalStock)

const productoNombre=productos.map(producto=>producto.nombre)
console.log(productoNombre)