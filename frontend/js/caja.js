// ========== MÓDULO DE GESTIÓN DE CAJA ==========
import { API_URL, usuarioActual, setCajaActual, formatearFecha, formatearMoneda, mostrarMensaje } from './config.js';

let cajaActual = null;

// Verificar estado de caja
export async function verificarEstadoCaja() {
  try {
    const respuesta = await fetch(`${API_URL}/caja/estado`);
    const datos = await respuesta.json();
    
    const estadoDiv = document.getElementById('estadoCaja');
    const formularioCaja = document.getElementById('formularioCajaContainer');
    const movimientosContainer = document.getElementById('movimientosContainer');
    
    if (datos.abierta) {
      cajaActual = datos.caja;
      setCajaActual(datos.caja);
      
      estadoDiv.className = 'estado-caja abierta';
      estadoDiv.innerHTML = `
        <p><strong>✅ Caja Abierta</strong></p>
        <p>Fecha: ${formatearFecha(datos.caja.fecha)}</p>
        <p>Apertura: ${formatearMoneda(datos.caja.apertura)}</p>
        <p>Encargado: ${datos.caja.nombre_usuario}</p>
      `;
      
      // Mostrar formulario de cierre
      formularioCaja.classList.remove('oculto');
      document.getElementById('labelMontoCaja').textContent = 'Monto de Cierre:';
      document.getElementById('botonAccionCaja').textContent = 'Cerrar Caja';
      document.getElementById('montoCaja').value = '';
      
      // Mostrar movimientos
      movimientosContainer.classList.remove('oculto');
      cargarMovimientos(datos.caja.id);
    } else {
      cajaActual = null;
      setCajaActual(null);
      
      estadoDiv.className = 'estado-caja cerrada';
      estadoDiv.innerHTML = `<p><strong>❌ ${datos.mensaje}</strong></p>`;
      
      // Mostrar formulario de apertura
      formularioCaja.classList.remove('oculto');
      document.getElementById('labelMontoCaja').textContent = 'Monto de Apertura:';
      document.getElementById('botonAccionCaja').textContent = 'Abrir Caja';
      document.getElementById('montoCaja').value = '';
      
      // Ocultar movimientos
      movimientosContainer.classList.add('oculto');
    }
  } catch (error) {
    console.error('Error al verificar estado de caja:', error);
    mostrarMensaje('Error al verificar estado de caja', 'error');
  }
}

// Cargar movimientos de caja
async function cargarMovimientos(cajaId) {
  try {
    const respuesta = await fetch(`${API_URL}/caja/movimientos?caja_id=${cajaId}`);
    const movimientos = await respuesta.json();
    
    const tbody = document.getElementById('tablaMovimientos');
    
    if (movimientos.length === 0) {
      tbody.innerHTML = '<tr><td colspan="4" class="texto-centrado">No hay movimientos</td></tr>';
      return;
    }
    
    tbody.innerHTML = movimientos.map(m => `
      <tr>
        <td>${formatearFecha(m.fecha)}</td>
        <td>${m.descripcion}</td>
        <td>${m.tipo === 'entrada' ? '➕' : '➖'} ${m.tipo}</td>
        <td>${formatearMoneda(m.monto)}</td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error al cargar movimientos:', error);
  }
}

// Inicializar eventos de caja
export function inicializarCaja() {
  // Formulario de apertura/cierre
  const formularioCaja = document.getElementById('formularioCaja');
  if (formularioCaja) {
    formularioCaja.addEventListener('submit', accionCaja);
  }

  // Botón nuevo movimiento
  const botonNuevoMovimiento = document.getElementById('botonNuevoMovimiento');
  if (botonNuevoMovimiento) {
    botonNuevoMovimiento.addEventListener('click', mostrarFormularioMovimiento);
  }

  // Botón cancelar movimiento
  const botonCancelarMovimiento = document.getElementById('botonCancelarMovimiento');
  if (botonCancelarMovimiento) {
    botonCancelarMovimiento.addEventListener('click', ocultarFormularioMovimiento);
  }

  // Formulario de movimiento
  const formularioMovimiento = document.getElementById('formularioMovimiento');
  if (formularioMovimiento) {
    formularioMovimiento.addEventListener('submit', registrarMovimiento);
  }
}

// Apertura o cierre de caja
async function accionCaja(e) {
  e.preventDefault();
  
  const monto = parseFloat(document.getElementById('montoCaja').value);
  
  if (cajaActual) {
    // Cerrar caja
    try {
      const respuesta = await fetch(`${API_URL}/caja/cierre`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caja_id: cajaActual.id,
          cierre: monto
        })
      });
      
      const datos = await respuesta.json();
      
      if (respuesta.ok) {
        mostrarMensaje(datos.mensaje, 'exito');
        verificarEstadoCaja();
      } else {
        mostrarMensaje(datos.error, 'error');
      }
    } catch (error) {
      console.error('Error al cerrar caja:', error);
      mostrarMensaje('Error al cerrar caja', 'error');
    }
  } else {
    // Abrir caja
    try {
      const respuesta = await fetch(`${API_URL}/caja/apertura`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          usuario_id: usuarioActual.id,
          apertura: monto
        })
      });
      
      const datos = await respuesta.json();
      
      if (respuesta.ok) {
        mostrarMensaje(datos.mensaje, 'exito');
        verificarEstadoCaja();
      } else {
        mostrarMensaje(datos.error, 'error');
      }
    } catch (error) {
      console.error('Error al abrir caja:', error);
      mostrarMensaje('Error al abrir caja', 'error');
    }
  }
}

// Mostrar formulario de movimiento
function mostrarFormularioMovimiento() {
  document.getElementById('formularioMovimientoContainer').classList.remove('oculto');
}

// Ocultar formulario de movimiento
function ocultarFormularioMovimiento() {
  document.getElementById('formularioMovimientoContainer').classList.add('oculto');
}

// Registrar movimiento
async function registrarMovimiento(e) {
  e.preventDefault();
  
  if (!cajaActual) {
    alert('No hay caja abierta');
    return;
  }
  
  const movimiento = {
    caja_id: cajaActual.id,
    tipo: document.getElementById('tipoMovimiento').value,
    monto: parseFloat(document.getElementById('montoMovimiento').value),
    descripcion: document.getElementById('descripcionMovimiento').value
  };
  
  try {
    const respuesta = await fetch(`${API_URL}/caja/movimientos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(movimiento)
    });
    
    const datos = await respuesta.json();
    
    if (respuesta.ok) {
      mostrarMensaje(datos.mensaje, 'exito');
      ocultarFormularioMovimiento();
      document.getElementById('formularioMovimiento').reset();
      cargarMovimientos(cajaActual.id);
    } else {
      mostrarMensaje(datos.error, 'error');
    }
  } catch (error) {
    console.error('Error al registrar movimiento:', error);
    mostrarMensaje('Error al registrar movimiento', 'error');
  }
}
