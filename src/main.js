
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './style.css'

// ==========================================
// 1. CATÁLOGO DE SERVICIOS
// ==========================================

const servicios = [
  {
    id: 1,
    nombre: 'Mantenimiento de computadoras',
    descripcion: 'Limpieza y mantenimiento preventivo de equipos.',
    categoria: 'Soporte técnico',
    precio: 25
  },
  {
    id: 2,
    nombre: 'Instalación de programas',
    descripcion: 'Instalación y configuración de software.',
    categoria: 'Soporte técnico',
    precio: 15
  },
  {
    id: 3,
    nombre: 'Reparación de computadoras',
    descripcion: 'Diagnóstico y reparación de equipos.',
    categoria: 'Soporte técnico',
    precio: 35
  },
  {
    id: 4,
    nombre: 'Impresión de documentos',
    descripcion: 'Impresiones a color o blanco y negro.',
    categoria: 'Impresión',
    precio: 0.25
  },
  {
    id: 5,
    nombre: 'Diseño de logotipo',
    descripcion: 'Diseño de identidad visual para negocios.',
    categoria: 'Diseño digital',
    precio: 30
  },
  {
    id: 6,
    nombre: 'Diseño de página web',
    descripcion: 'Diseño de página web informativa.',
    categoria: 'Diseño digital',
    precio: 120
  }
]

// ==========================================
// 2. VARIABLES Y ALMACENAMIENTO
// ==========================================

let carrito = JSON.parse(localStorage.getItem('cotizacion')) || []
let categoriaActual = 'Todas'
let busqueda = ''

let escenarios = JSON.parse(
  localStorage.getItem('escenariosCotizaTech')
) || []

const app = document.querySelector('#app')

// ==========================================
// 3. ESTRUCTURA DE LA APLICACIÓN
// ==========================================

app.innerHTML = `
<nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
  <div class="container">
    <a class="navbar-brand fw-bold" href="#">COTIZA TECH</a>
    <span class="text-white small">Panel de cotización de servicios</span>
  </div>
</nav>

<header class="container py-4">
  <h1 class="fw-bold">Cotiza tus servicios tecnológicos</h1>
  <p class="text-secondary">
    Selecciona los servicios que necesitas y calcula tu cotización.
  </p>
</header>

<main class="container pb-5">
  <div class="row g-4">

    <section class="col-lg-7">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h2 class="h4 fw-bold">Catálogo de servicios</h2>
        <span class="badge text-bg-primary">6 servicios</span>
      </div>

      <input
        type="search"
        id="busqueda"
        class="form-control mb-3"
        placeholder="Buscar un servicio..."
      >

      <div class="d-flex flex-wrap gap-2 mb-4" id="filtros">
        <button class="btn btn-primary btn-sm" data-categoria="Todas">Todas</button>
        <button class="btn btn-outline-primary btn-sm" data-categoria="Soporte técnico">Soporte técnico</button>
        <button class="btn btn-outline-primary btn-sm" data-categoria="Impresión">Impresión</button>
        <button class="btn btn-outline-primary btn-sm" data-categoria="Diseño digital">Diseño digital</button>
      </div>

      <div class="row g-3" id="catalogo"></div>
    </section>

    <section class="col-lg-5">
      <div class="card shadow-sm border-0">
        <div class="card-body p-4">

          <h2 class="h4 fw-bold mb-3">Mi cotización</h2>

          <div id="carrito"></div>

          <hr>

          <label class="form-label fw-semibold" for="impuesto">
            Impuesto (%)
          </label>

          <input
            type="number"
            id="impuesto"
            class="form-control mb-3"
            value="15"
            min="0"
            max="100"
          >

          <div class="form-check mb-3">
            <input class="form-check-input" type="checkbox" id="urgente">
            <label class="form-check-label" for="urgente">
              Servicio urgente (+10%)
            </label>
          </div>

          <div id="totales"></div>

          <div class="d-grid gap-2 mt-4">
            <button class="btn btn-primary" id="copiar">
              Copiar cotización
            </button>

            <button class="btn btn-outline-primary" id="imprimir">
              Imprimir cotización
            </button>

            <button class="btn btn-outline-danger" id="limpiar">
              Limpiar cotización
            </button>
          </div>

          <div id="mensaje" class="mt-3" aria-live="polite"></div>

          <hr class="my-4">

          <h3 class="h5 fw-bold">Mis escenarios guardados</h3>

          <div class="input-group mb-3">
            <input
              type="text"
              id="nombreEscenario"
              class="form-control"
              placeholder="Nombre de la cotización"
            >

            <button class="btn btn-success" id="guardarEscenario">
              Guardar
            </button>
          </div>

          <div id="escenarios"></div>

          <div id="comparacion" class="mt-4"></div>

        </div>
      </div>
    </section>

  </div>
</main>

<footer class="text-center py-4 bg-dark text-white">
  <p class="mb-0">
    © 2026 COTIZA TECH | Cotización de servicios tecnológicos
  </p>
</footer>
`

// ==========================================
// 4. FORMATO DE MONEDA
// ==========================================

const formato = valor =>
  new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency: 'USD'
  }).format(valor)

// ==========================================
// 5. FUNCIONES DE ALMACENAMIENTO
// ==========================================

function guardar() {
  localStorage.setItem('cotizacion', JSON.stringify(carrito))
}

function guardarEscenarios() {
  localStorage.setItem(
    'escenariosCotizaTech',
    JSON.stringify(escenarios)
  )
}

// ==========================================
// 6. MENSAJES
// ==========================================

function mostrarMensaje(texto, tipo = 'success') {
  document.querySelector('#mensaje').innerHTML = `
    <div class="alert alert-${tipo}" role="alert">
      ${texto}
    </div>
  `
}

// ==========================================
// 7. MOSTRAR CATÁLOGO
// ==========================================

function renderCatalogo() {
  const resultado = servicios.filter(servicio => {
    const coincideCategoria =
      categoriaActual === 'Todas' ||
      servicio.categoria === categoriaActual

    const coincideBusqueda =
      servicio.nombre.toLowerCase().includes(busqueda) ||
      servicio.descripcion.toLowerCase().includes(busqueda)

    return coincideCategoria && coincideBusqueda
  })

  document.querySelector('#catalogo').innerHTML =
    resultado.length
      ? resultado.map(servicio => `
        <div class="col-md-6">
          <div class="card h-100 shadow-sm servicio-card">
            <div class="card-body">

              <span class="badge text-bg-light mb-2">
                ${servicio.categoria}
              </span>

              <h3 class="h5">${servicio.nombre}</h3>

              <p class="text-secondary small">
                ${servicio.descripcion}
              </p>

              <div class="d-flex justify-content-between align-items-center">
                <strong class="text-primary">
                  ${formato(servicio.precio)}
                </strong>

                <button
                  class="btn btn-sm btn-primary agregar"
                  data-id="${servicio.id}"
                >
                  Agregar
                </button>
              </div>

            </div>
          </div>
        </div>
      `).join('')
      : '<p class="text-secondary">No se encontraron servicios.</p>'
}

// ==========================================
// 8. CALCULAR TOTALES
// ==========================================

function calcular() {
  const subtotal = carrito.reduce(
    (total, item) => total + item.precio * item.cantidad,
    0
  )

  const unidades = carrito.reduce(
    (total, item) => total + item.cantidad,
    0
  )

  const descuento = unidades >= 3 ? subtotal * 0.10 : 0

  const base = subtotal - descuento

  const urgente = document.querySelector('#urgente').checked

  const recargo = urgente ? base * 0.10 : 0

  const porcentaje = Math.min(
    100,
    Math.max(0, Number(document.querySelector('#impuesto').value) || 0)
  )

  const impuesto = (base + recargo) * porcentaje / 100

  const total = base + recargo + impuesto

  return {
    subtotal,
    descuento,
    recargo,
    impuesto,
    total
  }
}

// ==========================================
// 9. MOSTRAR CARRITO
// ==========================================

function renderCarrito() {
  const contenedor = document.querySelector('#carrito')

  if (carrito.length === 0) {
    contenedor.innerHTML = `
      <div class="alert alert-info">
        Todavía no has agregado servicios a tu cotización.
      </div>
    `
  } else {
    contenedor.innerHTML = carrito.map(item => `
      <div class="border-bottom py-3">

        <div class="fw-semibold">
          ${item.nombre}
        </div>

        <div class="small text-secondary">
          ${formato(item.precio)} por unidad
        </div>

        <div class="d-flex align-items-center gap-2 mt-2">

          <input
            type="number"
            class="form-control form-control-sm cantidad"
            style="max-width:75px"
            data-id="${item.id}"
            value="${item.cantidad}"
            min="1"
            max="999"
            aria-label="Cantidad de ${item.nombre}"
          >

          <span class="ms-auto fw-semibold">
            ${formato(item.precio * item.cantidad)}
          </span>

          <button
            class="btn btn-sm btn-outline-danger eliminar"
            data-id="${item.id}"
            aria-label="Eliminar ${item.nombre}"
          >
            ×
          </button>

        </div>
      </div>
    `).join('')
  }

  const calculo = calcular()

  document.querySelector('#totales').innerHTML = `
    <div class="d-flex justify-content-between mb-2">
      <span>Subtotal</span>
      <span>${formato(calculo.subtotal)}</span>
    </div>

    <div class="d-flex justify-content-between mb-2 text-success">
      <span>Descuento (10% desde 3 unidades)</span>
      <span>-${formato(calculo.descuento)}</span>
    </div>

    <div class="d-flex justify-content-between mb-2">
      <span>Recargo urgente</span>
      <span>${formato(calculo.recargo)}</span>
    </div>

    <div class="d-flex justify-content-between mb-2">
      <span>Impuesto</span>
      <span>${formato(calculo.impuesto)}</span>
    </div>

    <hr>

    <div class="d-flex justify-content-between fs-4 fw-bold">
      <span>Total</span>
      <span class="text-primary">${formato(calculo.total)}</span>
    </div>
  `
}

// ==========================================
// 10. ACTUALIZAR COTIZACIÓN
// ==========================================

function actualizar() {
  guardar()
  renderCarrito()
}

// ==========================================
// 11. AGREGAR SERVICIOS
// ==========================================

document.querySelector('#catalogo').addEventListener('click', e => {
  const boton = e.target.closest('.agregar')

  if (!boton) return

  const servicio = servicios.find(
    item => item.id === Number(boton.dataset.id)
  )

  const existente = carrito.find(
    item => item.id === servicio.id
  )

  if (existente) {
    existente.cantidad++
  } else {
    carrito.push({
      ...servicio,
      cantidad: 1
    })
  }

  actualizar()

  mostrarMensaje('Servicio agregado a tu cotización.')
})

// ==========================================
// 12. MODIFICAR CANTIDADES
// ==========================================

document.querySelector('#carrito').addEventListener('change', e => {
  if (!e.target.matches('.cantidad')) return

  const item = carrito.find(
    producto => producto.id === Number(e.target.dataset.id)
  )

  if (!item) return

  const cantidad = Math.min(
    999,
    Math.max(1, Number(e.target.value) || 1)
  )

  item.cantidad = cantidad

  actualizar()
})

// ==========================================
// 13. ELIMINAR SERVICIOS
// ==========================================

document.querySelector('#carrito').addEventListener('click', e => {
  const boton = e.target.closest('.eliminar')

  if (!boton) return

  carrito = carrito.filter(
    item => item.id !== Number(boton.dataset.id)
  )

  actualizar()
})

// ==========================================
// 14. BUSCAR SERVICIOS
// ==========================================

document.querySelector('#busqueda').addEventListener('input', e => {
  busqueda = e.target.value.toLowerCase()
  renderCatalogo()
})

// ==========================================
// 15. FILTRAR CATEGORÍAS
// ==========================================

document.querySelector('#filtros').addEventListener('click', e => {
  const boton = e.target.closest('[data-categoria]')

  if (!boton) return

  categoriaActual = boton.dataset.categoria

  document.querySelectorAll('#filtros button').forEach(btn => {
    btn.className = btn === boton
      ? 'btn btn-primary btn-sm'
      : 'btn btn-outline-primary btn-sm'
  })

  renderCatalogo()
})

// ==========================================
// 16. ACTUALIZAR IMPUESTO Y URGENCIA
// ==========================================

document.querySelector('#impuesto').addEventListener('input', renderCarrito)

document.querySelector('#urgente').addEventListener('change', renderCarrito)

// ==========================================
// 17. LIMPIAR COTIZACIÓN
// ==========================================

document.querySelector('#limpiar').addEventListener('click', () => {
  carrito = []

  actualizar()

  mostrarMensaje('Cotización limpiada correctamente.')
})

 // ==========================================
 // 18. GENERAR RESUMEN DE COTIZACIÓN
 // ==========================================

function generarResumen() {
  const calculo = calcular()

  const fecha = new Date().toLocaleDateString('es-EC')

  const porcentaje = Number(
    document.querySelector('#impuesto').value
  ) || 0

  const urgente = document.querySelector('#urgente').checked

  const detalle = carrito.map(item => ({
    nombre: item.nombre,
    cantidad: item.cantidad,
    precio: item.precio,
    subtotal: item.precio * item.cantidad
  }))

  return {
    fecha,
    porcentaje,
    urgente,
    detalle,
    ...calculo
  }
}

// ==========================================
// 19. COPIAR COTIZACIÓN
// ==========================================

document.querySelector('#copiar').addEventListener('click', async () => {
  if (!carrito.length) {
    mostrarMensaje('Agrega al menos un servicio.', 'warning')
    return
  }

  const resumen = generarResumen()

  const texto = [
    '================================',
    '           COTIZA TECH',
    '      COTIZACIÓN DE SERVICIOS',
    '================================',
    `Fecha: ${resumen.fecha}`,
    '',
    'DETALLE DE SERVICIOS',
    ...resumen.detalle.map(item =>
      `${item.nombre} | Cantidad: ${item.cantidad} | Precio: ${formato(item.precio)} | Subtotal: ${formato(item.subtotal)}`
    ),
    '',
    'RESUMEN ECONÓMICO',
    `Subtotal: ${formato(resumen.subtotal)}`,
    `Descuento: ${formato(resumen.descuento)}`,
    `Servicio urgente: ${resumen.urgente ? 'Sí (+10%)' : 'No'}`,
    `Recargo: ${formato(resumen.recargo)}`,
    `Impuesto (${resumen.porcentaje}%): ${formato(resumen.impuesto)}`,
    '--------------------------------',
    `TOTAL: ${formato(resumen.total)}`,
    '================================',
    'Gracias por confiar en COTIZA TECH.'
  ].join('\n')

  try {
    await navigator.clipboard.writeText(texto)
    mostrarMensaje('Cotización completa copiada correctamente.')
  } catch {
    mostrarMensaje(
      'No se pudo copiar la cotización. Intenta nuevamente.',
      'warning'
    )
  }
})

// ==========================================
// 20. IMPRIMIR COTIZACIÓN
// ==========================================

document.querySelector('#imprimir').addEventListener('click', () => {
  if (!carrito.length) {
    mostrarMensaje('Agrega al menos un servicio.', 'warning')
    return
  }

  const resumen = generarResumen()

  const ventana = window.open('', '_blank')

  if (!ventana) {
    mostrarMensaje(
      'El navegador bloqueó la ventana de impresión. Permite las ventanas emergentes.',
      'warning'
    )
    return
  }

  const filas = resumen.detalle.map(item => `
    <tr>
      <td>${item.nombre}</td>
      <td>${item.cantidad}</td>
      <td>${formato(item.precio)}</td>
      <td>${formato(item.subtotal)}</td>
    </tr>
  `).join('')

  ventana.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Cotización COTIZA TECH</title>

      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 40px;
          color: #263F5B;
        }

        h1 {
          color: #1464D2;
          text-align: center;
        }

        h2 {
          margin-top: 30px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
        }

        th, td {
          border: 1px solid #ccc;
          padding: 12px;
          text-align: left;
        }

        th {
          background: #E8EFF9;
        }

        .resumen {
          width: 100%;
          max-width: 400px;
          margin-left: auto;
          margin-top: 25px;
        }

        .linea {
          display: flex;
          justify-content: space-between;
          padding: 7px 0;
        }

        .total {
          font-size: 22px;
          font-weight: bold;
          color: #1464D2;
          border-top: 2px solid #1464D2;
          padding-top: 12px;
        }

        footer {
          margin-top: 40px;
          text-align: center;
          color: #666;
        }

        @media print {
          body {
            margin: 20px;
          }
        }
      </style>
    </head>

    <body>
      <h1>COTIZA TECH</h1>

      <p style="text-align:center">
        Cotización de servicios tecnológicos
      </p>

      <p><strong>Fecha:</strong> ${resumen.fecha}</p>

      <h2>Detalle de servicios</h2>

      <table>
        <thead>
          <tr>
            <th>Servicio</th>
            <th>Cantidad</th>
            <th>Precio unitario</th>
            <th>Subtotal</th>
          </tr>
        </thead>

        <tbody>
          ${filas}
        </tbody>
      </table>

      <div class="resumen">
        <div class="linea">
          <span>Subtotal:</span>
          <strong>${formato(resumen.subtotal)}</strong>
        </div>

        <div class="linea">
          <span>Descuento:</span>
          <strong>${formato(resumen.descuento)}</strong>
        </div>

        <div class="linea">
          <span>Servicio urgente:</span>
          <strong>${resumen.urgente ? 'Sí (+10%)' : 'No'}</strong>
        </div>

        <div class="linea">
          <span>Recargo:</span>
          <strong>${formato(resumen.recargo)}</strong>
        </div>

        <div class="linea">
          <span>Impuesto (${resumen.porcentaje}%):</span>
          <strong>${formato(resumen.impuesto)}</strong>
        </div>

        <div class="linea total">
          <span>TOTAL:</span>
          <span>${formato(resumen.total)}</span>
        </div>
      </div>

      <footer>
        Gracias por confiar en COTIZA TECH.
      </footer>
    </body>
    </html>
  `)

  ventana.document.close()
  ventana.focus()
  ventana.print()
})


// ==========================================
// 19. IMPRIMIR COTIZACIÓN
// ==========================================

document.querySelector('#imprimir').addEventListener('click', () => {
  if (!carrito.length) {
    mostrarMensaje('Agrega al menos un servicio.', 'warning')
    return
  }

  window.print()
})

// ==========================================
// 20. MOSTRAR ESCENARIOS Y COMPARAR
// ==========================================

function renderEscenarios() {
  const contenedor = document.querySelector('#escenarios')
  const comparacion = document.querySelector('#comparacion')

  if (escenarios.length === 0) {
    contenedor.innerHTML = `
      <div class="alert alert-info">
        Todavía no tienes escenarios guardados.
      </div>
    `

    comparacion.innerHTML = ''
    return
  }

  // MOSTRAR TARJETAS DE ESCENARIOS

  contenedor.innerHTML = escenarios.map((escenario, index) => `
    <div class="border rounded p-3 mb-2">

      <div class="fw-bold">
        ${escenario.nombre}
      </div>

      <div class="text-primary fw-semibold mb-2">
        Total: ${formato(escenario.total)}
      </div>

      <div class="d-flex gap-2">

        <button
          class="btn btn-sm btn-outline-primary cargar-escenario"
          data-index="${index}"
        >
          Cargar
        </button>

        <button
          class="btn btn-sm btn-outline-danger eliminar-escenario"
          data-index="${index}"
        >
          Eliminar
        </button>

      </div>
    </div>
  `).join('')

  // COMPROBAR SI EXISTEN DOS ESCENARIOS

  if (escenarios.length < 2) {
    comparacion.innerHTML = `
      <div class="alert alert-info">
        Guarda al menos dos escenarios para compararlos.
      </div>
    `

    return
  }

  // IDENTIFICAR MENOR Y MAYOR TOTAL

  const menor = escenarios.reduce((a, b) =>
    a.total <= b.total ? a : b
  )

  const mayor = escenarios.reduce((a, b) =>
    a.total >= b.total ? a : b
  )

  // MOSTRAR TABLA COMPARATIVA

  comparacion.innerHTML = `
    <h4 class="h5 fw-bold mb-3">
      Comparación de cotizaciones
    </h4>

    <div class="table-responsive">
      <table class="table table-bordered table-striped">

        <thead class="table-primary">
          <tr>
            <th>Escenario</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          ${escenarios.map(escenario => `
            <tr>
              <td>${escenario.nombre}</td>
              <td>${formato(escenario.total)}</td>
            </tr>
          `).join('')}
        </tbody>

      </table>
    </div>

    <div class="alert alert-success">
      <strong>Menor cotización:</strong>
      ${menor.nombre} — ${formato(menor.total)}
    </div>

    <div class="alert alert-primary">
      <strong>Mayor cotización:</strong>
      ${mayor.nombre} — ${formato(mayor.total)}
    </div>
  `
}
// 21. GUARDAR NUEVO ESCENARIO

document.querySelector('#guardarEscenario').addEventListener('click', () => {
  const nombre = document.querySelector('#nombreEscenario').value.trim()

  if (!carrito.length) {
    mostrarMensaje('Agrega servicios antes de guardar.', 'warning')
    return
  }

  if (!nombre) {
    mostrarMensaje('Escribe un nombre para la cotización.', 'warning')
    return
  }

  const calculo = calcular()

  escenarios.push({
    nombre: nombre,
    total: calculo.total,
    servicios: JSON.parse(JSON.stringify(carrito)),
    impuesto: Number(document.querySelector('#impuesto').value) || 0,
    urgente: document.querySelector('#urgente').checked
  })

  guardarEscenarios()

  renderEscenarios()

  document.querySelector('#nombreEscenario').value = ''

  mostrarMensaje('Escenario guardado correctamente.')
})

// 22. CARGAR Y ELIMINAR ESCENARIOS

document.querySelector('#escenarios').addEventListener('click', e => {
  const botonCargar = e.target.closest('.cargar-escenario')

  const botonEliminar = e.target.closest('.eliminar-escenario')

  // CARGAR ESCENARIO

  if (botonCargar) {
    const index = Number(botonCargar.dataset.index)

    const escenario = escenarios[index]

    if (!escenario) return

    carrito = JSON.parse(JSON.stringify(escenario.servicios))

    document.querySelector('#impuesto').value = escenario.impuesto

    document.querySelector('#urgente').checked = escenario.urgente

    actualizar()

    mostrarMensaje('Escenario cargado correctamente.')
  }

  // ELIMINAR ESCENARIO

  if (botonEliminar) {
    const index = Number(botonEliminar.dataset.index)

    escenarios.splice(index, 1)

    guardarEscenarios()

    renderEscenarios()

    mostrarMensaje('Escenario eliminado correctamente.')
  }
})
// 23. INICIAR APLICACIÓN
renderCatalogo()
renderCarrito()
renderEscenarios()
