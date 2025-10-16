// ========== MÓDULO DE GESTIÓN DE PRODUCTOS ==========
import { API_URL, fetchAPI, formatearMoneda, mostrarMensaje } from './config.js';

// Cargar productos desde la API
export async function cargarProductos() {
  try {
    const respuesta = await fetch(`${API_URL}/productos`);
    const productos = await respuesta.json();
    
    mostrarProductosEnTabla(productos);
    actualizarSelectorProductos(productos);
  } catch (error) {
    console.error('Error al cargar productos:', error);
    mostrarMensaje('Error al cargar productos', 'error');
  }
}

// Mostrar productos en la tabla
function mostrarProductosEnTabla(productos) {
  const tbody = document.getElementById('tablaProductos');
  
  if (productos.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="texto-centrado">No hay productos registrados</td></tr>';
    return;
  }
  
  tbody.innerHTML = productos.map(p => `
    <tr>
      <td>${p.id}</td>
      <td>${p.nombre}</td>
      <td>${p.descripcion || '-'}</td>
      <td>${formatearMoneda(p.precio)}</td>
      <td>${p.stock}</td>
      <td>
        <button class="boton boton-pequeno boton-secundario" onclick="window.editarProducto(${p.id})">✏️ Editar</button>
        <button class="boton boton-pequeno boton-peligro" onclick="window.eliminarProducto(${p.id})">🗑️ Eliminar</button>
      </td>
    </tr>
  `).join('');
}

// Actualizar selector de productos para ventas
function actualizarSelectorProductos(productos) {
  const selector = document.getElementById('selectorProducto');
  if (!selector) return;
  
  selector.innerHTML = '<option value="">Seleccione un producto...</option>';
  
  productos.forEach(p => {
    if (p.stock > 0) {
      selector.innerHTML += `<option value="${p.id}" data-precio="${p.precio}" data-stock="${p.stock}">${p.nombre} (Stock: ${p.stock})</option>`;
    }
  });
}

// Inicializar eventos de productos
export function inicializarProductos() {
  // Botón nuevo producto
  const botonNuevo = document.getElementById('botonNuevoProducto');
  if (botonNuevo) {
    botonNuevo.addEventListener('click', mostrarFormularioProducto);
  }

  // Botón cancelar
  const botonCancelar = document.getElementById('botonCancelarProducto');
  if (botonCancelar) {
    botonCancelar.addEventListener('click', ocultarFormularioProducto);
  }

  // Formulario
  const formulario = document.getElementById('formularioProducto');
  if (formulario) {
    formulario.addEventListener('submit', guardarProducto);
  }
}

// Mostrar formulario de nuevo producto
function mostrarFormularioProducto() {
  document.getElementById('formularioProductoContainer').classList.remove('oculto');
  document.getElementById('formularioProducto').reset();
  document.getElementById('productoId').value = '';
  document.getElementById('tituloFormularioProducto').textContent = 'Nuevo Producto';
}

// Ocultar formulario
function ocultarFormularioProducto() {
  document.getElementById('formularioProductoContainer').classList.add('oculto');
}

// Guardar producto (crear o actualizar)
async function guardarProducto(e) {
  e.preventDefault();
  
  const productoId = document.getElementById('productoId').value;
  const producto = {
    nombre: document.getElementById('productoNombre').value,
    descripcion: document.getElementById('productoDescripcion').value,
    precio: parseFloat(document.getElementById('productoPrecio').value),
    stock: parseInt(document.getElementById('productoStock').value)
  };
  
  try {
    let respuesta;
    
    if (productoId) {
      // Actualizar producto existente
      respuesta = await fetch(`${API_URL}/productos/${productoId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(producto)
      });
    } else {
      // Crear nuevo producto
      respuesta = await fetch(`${API_URL}/productos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(producto)
      });
    }
    
    const datos = await respuesta.json();
    
    if (respuesta.ok) {
      mostrarMensaje(datos.mensaje, 'exito');
      ocultarFormularioProducto();
      cargarProductos();
    } else {
      mostrarMensaje(datos.error, 'error');
    }
  } catch (error) {
    console.error('Error al guardar producto:', error);
    mostrarMensaje('Error al guardar producto', 'error');
  }
}

// Editar producto
export async function editarProducto(id) {
  try {
    const respuesta = await fetch(`${API_URL}/productos/${id}`);
    const producto = await respuesta.json();
    
    document.getElementById('productoId').value = producto.id;
    document.getElementById('productoNombre').value = producto.nombre;
    document.getElementById('productoDescripcion').value = producto.descripcion || '';
    document.getElementById('productoPrecio').value = producto.precio;
    document.getElementById('productoStock').value = producto.stock;
    document.getElementById('tituloFormularioProducto').textContent = 'Editar Producto';
    document.getElementById('formularioProductoContainer').classList.remove('oculto');
  } catch (error) {
    console.error('Error al cargar producto:', error);
    mostrarMensaje('Error al cargar producto', 'error');
  }
}

// Eliminar producto
export async function eliminarProducto(id) {
  if (!confirm('¿Está seguro de eliminar este producto?')) return;
  
  try {
    const respuesta = await fetch(`${API_URL}/productos/${id}`, {
      method: 'DELETE'
    });
    
    const datos = await respuesta.json();
    
    if (respuesta.ok) {
      mostrarMensaje(datos.mensaje, 'exito');
      cargarProductos();
    } else {
      mostrarMensaje(datos.error, 'error');
    }
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    mostrarMensaje('Error al eliminar producto', 'error');
  }
}
