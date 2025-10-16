import { inicializarLogin } from './login.js';
import { inicializarProductos, editarProducto, eliminarProducto } from './productos.js';
import { inicializarVentas, verDetalleVenta, quitarProductoVenta } from './ventas.js';
import { inicializarCaja } from './caja.js';
import { inicializarUsuarios } from './usuarios.js';

document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 Iniciando Sistema de Administración de Negocio...');
  
  // Inicializar todos los módulos
  inicializarLogin();
  inicializarProductos();
  inicializarVentas();
  inicializarCaja();
  inicializarUsuarios();
  
  console.log('Sistema inicializado correctamente');
});

// Exponer funciones globales para llamadas desde el HTML
window.editarProducto = editarProducto;
window.eliminarProducto = eliminarProducto;
window.verDetalleVenta = verDetalleVenta;
window.quitarProductoVenta = quitarProductoVenta;
