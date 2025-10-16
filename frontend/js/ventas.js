// ========== MÓDULO DE GESTIÓN DE VENTAS ==========
import { API_URL, usuarioActual, formatearFecha, formatearMoneda, mostrarMensaje } from './config.js';
import { cargarProductos } from './productos.js';

// Array de productos para la venta actual
let productosParaVenta = [];

// Cargar ventas desde la API
export async function cargarVentas() {
  try {
    const respuesta = await fetch(`${API_URL}/ventas`);
    const ventas = await respuesta.json();
    
    mostrarVentasEnTabla(ventas);
  } catch (error) {
    console.error('Error al cargar ventas:', error);
    mostrarMensaje('Error al cargar ventas', 'error');
  }
}

// Mostrar ventas en la tabla
function mostrarVentasEnTabla(ventas) {
  const tbody = document.getElementById('tablaVentas');
  
  if (ventas.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="texto-centrado">No hay ventas registradas</td></tr>';
    return;
  }
  
  tbody.innerHTML = ventas.map(v => `
    <tr>
      <td>${v.id}</td>
      <td>${formatearFecha(v.fecha)}</td>
      <td>${formatearMoneda(v.total)}</td>
      <td>${v.nombre_usuario || 'N/A'}</td>
      <td>
        <button class="boton boton-pequeno boton-secundario" onclick="window.verDetalleVenta(${v.id})">👁️ Ver Detalle</button>
      </td>
    </tr>
  `).join('');
}

// Inicializar eventos de ventas
export function inicializarVentas() {
  // Botón nueva venta
  const botonNueva = document.getElementById('botonNuevaVenta');
  if (botonNueva) {
    botonNueva.addEventListener('click', mostrarFormularioVenta);
  }

  // Botón cancelar
  const botonCancelar = document.getElementById('botonCancelarVenta');
  if (botonCancelar) {
    botonCancelar.addEventListener('click', ocultarFormularioVenta);
  }

  // Botón agregar producto
  const botonAgregar = document.getElementById('botonAgregarProducto');
  if (botonAgregar) {
    botonAgregar.addEventListener('click', agregarProductoVenta);
  }

  // Formulario
  const formulario = document.getElementById('formularioVenta');
  if (formulario) {
    formulario.addEventListener('submit', registrarVenta);
  }

  // Cerrar modal
  const cerrarModal = document.querySelector('.cerrar-modal');
  if (cerrarModal) {
    cerrarModal.addEventListener('click', cerrarModalDetalle);
  }

  // Cerrar modal al hacer clic fuera
  const modal = document.getElementById('modalDetalleVenta');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        cerrarModalDetalle();
      }
    });
  }
}

// Mostrar formulario de nueva venta
function mostrarFormularioVenta() {
  productosParaVenta = [];
  actualizarListaProductosVenta();
  document.getElementById('formularioVentaContainer').classList.remove('oculto');
}

// Ocultar formulario de venta
function ocultarFormularioVenta() {
  document.getElementById('formularioVentaContainer').classList.add('oculto');
  productosParaVenta = [];
}

// Agregar producto a la venta
function agregarProductoVenta() {
  const selector = document.getElementById('selectorProducto');
  const cantidad = parseInt(document.getElementById('cantidadProducto').value);
  
  if (!selector.value) {
    alert('Seleccione un producto');
    return;
  }
  
  if (cantidad <= 0) {
    alert('La cantidad debe ser mayor a 0');
    return;
  }
  
  const opcionSeleccionada = selector.options[selector.selectedIndex];
  const productoId = parseInt(selector.value);
  const nombreProducto = opcionSeleccionada.text.split(' (Stock:')[0];
  const precio = parseFloat(opcionSeleccionada.getAttribute('data-precio'));
  const stock = parseInt(opcionSeleccionada.getAttribute('data-stock'));
  
  if (cantidad > stock) {
    alert(`Stock insuficiente. Disponible: ${stock}`);
    return;
  }
  
  // Verificar si el producto ya está en la lista
  const productoExistente = productosParaVenta.find(p => p.producto_id === productoId);
  
  if (productoExistente) {
    productoExistente.cantidad += cantidad;
  } else {
    productosParaVenta.push({
      producto_id: productoId,
      nombre: nombreProducto,
      precio: precio,
      cantidad: cantidad
    });
  }
  
  actualizarListaProductosVenta();
  selector.value = '';
  document.getElementById('cantidadProducto').value = 1;
}

// Actualizar lista de productos en la venta
function actualizarListaProductosVenta() {
  const lista = document.getElementById('listaProductosVenta');
  
  if (productosParaVenta.length === 0) {
    lista.innerHTML = '<p>No hay productos agregados</p>';
    document.getElementById('totalVenta').textContent = '0.00';
    return;
  }
  
  let total = 0;
  
  lista.innerHTML = productosParaVenta.map((p, index) => {
    const subtotal = p.precio * p.cantidad;
    total += subtotal;
    
    return `
      <div class="item-producto-venta">
        <span>${p.nombre} x ${p.cantidad} = ${formatearMoneda(subtotal)}</span>
        <button type="button" class="boton boton-pequeno boton-peligro" onclick="window.quitarProductoVenta(${index})">Quitar</button>
      </div>
    `;
  }).join('');
  
  document.getElementById('totalVenta').textContent = total.toFixed(2);
}

// Quitar producto de la venta
export function quitarProductoVenta(index) {
  productosParaVenta.splice(index, 1);
  actualizarListaProductosVenta();
}

// Registrar venta
async function registrarVenta(e) {
  e.preventDefault();
  
  if (productosParaVenta.length === 0) {
    alert('Agregue al menos un producto');
    return;
  }
  
  const venta = {
    usuario_id: usuarioActual.id,
    productos: productosParaVenta.map(p => ({
      producto_id: p.producto_id,
      cantidad: p.cantidad
    }))
  };
  
  try {
    const respuesta = await fetch(`${API_URL}/ventas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(venta)
    });
    
    const datos = await respuesta.json();
    
    if (respuesta.ok) {
      mostrarMensaje(`Venta registrada exitosamente. Total: ${formatearMoneda(datos.total)}`, 'exito');
      ocultarFormularioVenta();
      productosParaVenta = [];
      cargarVentas();
      cargarProductos(); // Actualizar stock
    } else {
      mostrarMensaje(datos.error, 'error');
    }
  } catch (error) {
    console.error('Error al registrar venta:', error);
    mostrarMensaje('Error al registrar venta', 'error');
  }
}

// Ver detalle de venta
export async function verDetalleVenta(id) {
  try {
    const respuesta = await fetch(`${API_URL}/ventas/${id}`);
    const venta = await respuesta.json();
    
    const contenido = document.getElementById('contenidoDetalleVenta');
    contenido.innerHTML = `
      <p><strong>ID:</strong> ${venta.id}</p>
      <p><strong>Fecha:</strong> ${formatearFecha(venta.fecha)}</p>
      <p><strong>Usuario:</strong> ${venta.nombre_usuario}</p>
      <h4>Productos:</h4>
      <table class="tabla">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Precio Unit.</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          ${venta.productos.map(p => `
            <tr>
              <td>${p.nombre_producto}</td>
              <td>${p.cantidad}</td>
              <td>${formatearMoneda(p.precio_unitario)}</td>
              <td>${formatearMoneda(p.subtotal)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <p style="text-align: right; font-size: 20px; margin-top: 15px;">
        <strong>Total: ${formatearMoneda(venta.total)}</strong>
      </p>
    `;
    
    const modal = document.getElementById('modalDetalleVenta');
    modal.classList.add('activo');
  } catch (error) {
    console.error('Error al cargar detalle:', error);
    mostrarMensaje('Error al cargar detalle de venta', 'error');
  }
}

// Cerrar modal de detalle
function cerrarModalDetalle() {
  document.getElementById('modalDetalleVenta').classList.remove('activo');
}
