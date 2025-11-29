// ============================================
// MANEJO DE ALMACENAMIENTO
// ============================================

const db = {
  categorias: [
    { id: 1, nombre: "Medicamentos" },
    { id: 2, nombre: "Material de Curación" },
    { id: 3, nombre: "Equipo Médico" },
    { id: 4, nombre: "Productos Quirúrgicos" },
    { id: 5, nombre: "Suplementos" },
    { id: 6, nombre: "Materia Prima" },
    { id: 7, nombre: "Productos Propios" },
    { id: 8, nombre: "Productos de Higiene" },
  ],
  productos: [
    {
      id: 1,
      nombre: "Paracetamol 500mg",
      descripcion: "Analgésico y antipirético",
      categoriaId: 1,
      precioCompra: 0.5,
      stockMinimo: 100,
    },
    {
      id: 2,
      nombre: "Gasa estéril",
      descripcion: "Gasa estéril para curaciones",
      categoriaId: 2,
      precioCompra: 0.3,
      stockMinimo: 200,
    },
  ],
  proveedores: [
    { id: 1, nombre: "Proveedor A", direccion: "Calle 1 #123", telefono: "3001234567", limiteCredito: 10000 },
  ],
  ordenes: [],
  recepciones: [],
  devoluciones: [],
  clientes: [],
  requisiciones: [],
  facturas: [],
  facturasDetalle: [],
  depositosDiarios: [],
  creditosProveedores: [],
}

// Cargar datos desde localStorage
function cargarDatos() {
  const datosGuardados = localStorage.getItem("sgData")
  if (datosGuardados) {
    Object.assign(db, JSON.parse(datosGuardados))
  }
}

// Guardar datos en localStorage
function guardarDatos() {
  localStorage.setItem("sgData", JSON.stringify(db))
}

cargarDatos()

// ============================================
// AUTENTICACIÓN
// ============================================

const loginForm = document.getElementById("loginForm")
const loginScreen = document.getElementById("loginScreen")
const dashboard = document.getElementById("dashboard")

loginForm.addEventListener("submit", (e) => {
  e.preventDefault()
  const username = document.getElementById("username").value
  const password = document.getElementById("password").value

  if (username === "admin" && password === "admin") {
    loginScreen.style.display = "none"
    dashboard.style.display = "flex"
    document.getElementById("userName").textContent = username
    mostrarBienvenida()
  } else {
    alert("Credenciales inválidas")
  }
})

document.getElementById("logoutBtn").addEventListener("click", () => {
  loginScreen.style.display = "flex"
  dashboard.style.display = "none"
  document.getElementById("loginForm").reset()
})

// ============================================
// NAVEGACIÓN Y MÓDULOS
// ============================================

const navItems = document.querySelectorAll(".nav-item")
const contentArea = document.getElementById("contentArea")
const pageTitle = document.getElementById("pageTitle")

const moduloActivo = null

navItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault()
    const modulo = item.dataset.module
    const submenu = document.getElementById(`submenu-${modulo}`)

    // Cerrar otros menús
    document.querySelectorAll(".submenu").forEach((m) => {
      if (m !== submenu) m.style.display = "none"
    })

    // Alternar submenu actual
    if (submenu.style.display === "none" || submenu.style.display === "") {
      submenu.style.display = "block"
      item.classList.add("active")
    } else {
      submenu.style.display = "none"
      item.classList.remove("active")
    }
  })
})

// Eventos para submenús
document.querySelectorAll(".submenu-item").forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault()
    const submodulo = item.dataset.submodule

    // Remover clase active de otros items
    document.querySelectorAll(".submenu-item").forEach((i) => i.classList.remove("active"))
    item.classList.add("active")

    // Cargar contenido del submodulo
    cargarSubmodulo(submodulo)
  })
})

// ============================================
// CARGA DE SUBMODULOS
// ============================================

function cargarSubmodulo(submodulo) {
  pageTitle.textContent = submodulo.charAt(0).toUpperCase() + submodulo.slice(1)

  switch (submodulo) {
    case "categorias":
      mostrarCategorias()
      break
    case "productos":
      mostrarProductos()
      break
    case "inventario":
      mostrarInventario()
      break
    case "proveedores":
      mostrarProveedores()
      break
    case "orden-compra":
      mostrarOrdenCompra()
      break
    case "recepcion":
      mostrarRecepcion()
      break
    case "devolucion-proveedores":
      mostrarDevolucionProveedores()
      break
    case "clientes":
      mostrarClientes()
      break
    case "requisiciones":
      mostrarRequisiciones()
      break
    case "facturacion":
      mostrarFacturacion()
      break
    case "depositos-diarios":
      mostrarDepositosDiarios()
      break
    case "creditos-proveedores":
      mostrarCreditosProveedores()
      break
    default:
      mostrarBienvenida()
  }
}

function mostrarBienvenida() {
  pageTitle.textContent = "Bienvenido"
  contentArea.innerHTML = `
        <div class="content-section">
            <h2 class="section-title">Sistema de Gestión Empresarial</h2>
            <p style="color: var(--text-light); line-height: 1.6;">
                Selecciona un módulo del menú lateral para comenzar. Este sistema te permite gestionar:
            </p>
            <ul style="margin-left: 20px; margin-top: 15px; color: var(--text-light); line-height: 1.8;">
                <li>Administración de productos y categorías</li>
                <li>Gestión de proveedores y órdenes de compra</li>
                <li>Control de inventario y recepciones</li>
                <li>Gestión de clientes y ventas</li>
                <li>Control financiero y reportería</li>
            </ul>
        </div>
    `
}

// ============================================
// CATEGORÍAS
// ============================================

function mostrarCategorias() {
  contentArea.innerHTML = `
        <div class="content-section">
            <h2 class="section-title">Gestión de Categorías</h2>
            
            <div class="btn-group">
                <button class="btn-primary" onclick="mostrarModalCategoria()">+ Agregar Categoría</button>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="tablaCategorias">
                    </tbody>
                </table>
            </div>
        </div>

        <div id="modalCategoria" class="modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title" id="tituloModalCategoria">Nueva Categoría</h3>
                    <button class="btn-close" onclick="cerrarModal('modalCategoria')">×</button>
                </div>
                <div class="modal-body">
                    <form id="formCategoria">
                        <div class="form-group">
                            <label>ID</label>
                            <input type="text" id="catId" readonly>
                        </div>
                        <div class="form-group">
                            <label>Nombre</label>
                            <input type="text" id="catNombre" required>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="cerrarModal('modalCategoria')">Cancelar</button>
                    <button class="btn-primary" onclick="guardarCategoria()">Guardar</button>
                </div>
            </div>
        </div>
    `

  actualizarTablaCategorias()
}

function actualizarTablaCategorias() {
  const tabla = document.getElementById("tablaCategorias")
  tabla.innerHTML = db.categorias
    .map(
      (cat) => `
        <tr>
            <td>${cat.id}</td>
            <td>${cat.nombre}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editarCategoria(${cat.id})">Editar</button>
                    <button class="btn-delete" onclick="eliminarCategoria(${cat.id})">Eliminar</button>
                </div>
            </td>
        </tr>
    `,
    )
    .join("")
}

function mostrarModalCategoria() {
  document.getElementById("tituloModalCategoria").textContent = "Nueva Categoría"
  document.getElementById("catId").value = ""
  document.getElementById("catNombre").value = ""
  document.getElementById("modalCategoria").classList.add("active")
}

function editarCategoria(id) {
  const cat = db.categorias.find((c) => c.id === id)
  if (cat) {
    document.getElementById("tituloModalCategoria").textContent = "Editar Categoría"
    document.getElementById("catId").value = cat.id
    document.getElementById("catNombre").value = cat.nombre
    document.getElementById("modalCategoria").classList.add("active")
  }
}

function guardarCategoria() {
  const id = document.getElementById("catId").value
  const nombre = document.getElementById("catNombre").value

  if (!nombre) {
    alert("El nombre es requerido")
    return
  }

  if (id) {
    const cat = db.categorias.find((c) => c.id == id)
    if (cat) cat.nombre = nombre
  } else {
    const newId = Math.max(...db.categorias.map((c) => c.id)) + 1
    db.categorias.push({ id: newId, nombre })
  }

  guardarDatos()
  cerrarModal("modalCategoria")
  actualizarTablaCategorias()
}

function eliminarCategoria(id) {
  if (confirm("¿Estás seguro?")) {
    db.categorias = db.categorias.filter((c) => c.id !== id)
    guardarDatos()
    actualizarTablaCategorias()
  }
}

// ============================================
// PRODUCTOS
// ============================================

function mostrarProductos() {
  contentArea.innerHTML = `
        <div class="content-section">
            <h2 class="section-title">Gestión de Productos</h2>
            
            <div class="search-filter">
                <input type="text" class="search-input" id="buscarProducto" placeholder="Buscar por nombre...">
                <select class="select-filter" id="filtroCategoria">
                    <option value="">Todas las categorías</option>
                    ${db.categorias.map((cat) => `<option value="${cat.id}">${cat.nombre}</option>`).join("")}
                </select>
            </div>

            <div class="btn-group">
                <button class="btn-primary" onclick="mostrarModalProducto()">+ Agregar Producto</button>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Descripción</th>
                            <th>Categoría</th>
                            <th>Precio Compra</th>
                            <th>Stock Mínimo</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="tablaProductos">
                    </tbody>
                </table>
            </div>
        </div>

        <div id="modalProducto" class="modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title" id="tituloModalProducto">Nuevo Producto</h3>
                    <button class="btn-close" onclick="cerrarModal('modalProducto')">×</button>
                </div>
                <div class="modal-body">
                    <form id="formProducto">
                        <div class="form-group">
                            <label>ID</label>
                            <input type="text" id="prodId" readonly>
                        </div>
                        <div class="form-group">
                            <label>Nombre</label>
                            <input type="text" id="prodNombre" required>
                        </div>
                        <div class="form-group">
                            <label>Descripción</label>
                            <textarea id="prodDescripcion" required></textarea>
                        </div>
                        <div class="form-group">
                            <label>Categoría</label>
                            <select id="prodCategoria" required>
                                <option value="">Seleccionar...</option>
                                ${db.categorias.map((cat) => `<option value="${cat.id}">${cat.nombre}</option>`).join("")}
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Precio de Compra</label>
                            <input type="number" id="prodPrecioCompra" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label>Stock Mínimo</label>
                            <input type="number" id="prodStockMinimo" required>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="cerrarModal('modalProducto')">Cancelar</button>
                    <button class="btn-primary" onclick="guardarProducto()">Guardar</button>
                </div>
            </div>
        </div>
    `

  actualizarTablaProductos()

  document.getElementById("buscarProducto").addEventListener("input", actualizarTablaProductos)
  document.getElementById("filtroCategoria").addEventListener("change", actualizarTablaProductos)
}

function actualizarTablaProductos() {
  const tabla = document.getElementById("tablaProductos")
  const busqueda = document.getElementById("buscarProducto")?.value.toLowerCase() || ""
  const filtroCategoria = document.getElementById("filtroCategoria")?.value || ""

  let productos = db.productos

  if (busqueda) {
    productos = productos.filter((p) => p.nombre.toLowerCase().includes(busqueda))
  }

  if (filtroCategoria) {
    productos = productos.filter((p) => p.categoriaId == filtroCategoria)
  }

  tabla.innerHTML = productos
    .map((prod) => {
      const categoria = db.categorias.find((c) => c.id === prod.categoriaId)
      return `
            <tr>
                <td>${prod.id}</td>
                <td>${prod.nombre}</td>
                <td>${prod.descripcion}</td>
                <td>${categoria?.nombre || "Sin categoría"}</td>
                <td>$${prod.precioCompra.toFixed(2)}</td>
                <td>${prod.stockMinimo}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-edit" onclick="editarProducto(${prod.id})">Editar</button>
                        <button class="btn-delete" onclick="eliminarProducto(${prod.id})">Eliminar</button>
                    </div>
                </td>
            </tr>
        `
    })
    .join("")
}

function mostrarModalProducto() {
  document.getElementById("tituloModalProducto").textContent = "Nuevo Producto"
  document.getElementById("prodId").value = ""
  document.getElementById("prodNombre").value = ""
  document.getElementById("prodDescripcion").value = ""
  document.getElementById("prodCategoria").value = ""
  document.getElementById("prodPrecioCompra").value = ""
  document.getElementById("prodStockMinimo").value = ""
  document.getElementById("modalProducto").classList.add("active")
}

function editarProducto(id) {
  const prod = db.productos.find((p) => p.id === id)
  if (prod) {
    document.getElementById("tituloModalProducto").textContent = "Editar Producto"
    document.getElementById("prodId").value = prod.id
    document.getElementById("prodNombre").value = prod.nombre
    document.getElementById("prodDescripcion").value = prod.descripcion
    document.getElementById("prodCategoria").value = prod.categoriaId
    document.getElementById("prodPrecioCompra").value = prod.precioCompra
    document.getElementById("prodStockMinimo").value = prod.stockMinimo
    document.getElementById("modalProducto").classList.add("active")
  }
}

function guardarProducto() {
  const id = document.getElementById("prodId").value
  const nombre = document.getElementById("prodNombre").value
  const descripcion = document.getElementById("prodDescripcion").value
  const categoriaId = Number.parseInt(document.getElementById("prodCategoria").value)
  const precioCompra = Number.parseFloat(document.getElementById("prodPrecioCompra").value)
  const stockMinimo = Number.parseInt(document.getElementById("prodStockMinimo").value)

  if (!nombre || !descripcion || !categoriaId || !precioCompra || !stockMinimo) {
    alert("Todos los campos son requeridos")
    return
  }

  if (id) {
    const prod = db.productos.find((p) => p.id == id)
    if (prod) {
      prod.nombre = nombre
      prod.descripcion = descripcion
      prod.categoriaId = categoriaId
      prod.precioCompra = precioCompra
      prod.stockMinimo = stockMinimo
    }
  } else {
    const newId = db.productos.length > 0 ? Math.max(...db.productos.map((p) => p.id)) + 1 : 1
    db.productos.push({ id: newId, nombre, descripcion, categoriaId, precioCompra, stockMinimo })
  }

  guardarDatos()
  cerrarModal("modalProducto")
  actualizarTablaProductos()
}

function eliminarProducto(id) {
  if (confirm("¿Estás seguro?")) {
    db.productos = db.productos.filter((p) => p.id !== id)
    guardarDatos()
    actualizarTablaProductos()
  }
}

// ============================================
// INVENTARIO
// ============================================

function mostrarInventario() {
  contentArea.innerHTML = `
        <div class="content-section">
            <h2 class="section-title">Inventario</h2>
            
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Categoría</th>
                            <th>Fecha Vencimiento</th>
                            <th>Stock Actual</th>
                            <th>Stock Mínimo</th>
                            <th>Estado</th>
                        </tr>
                    </thead>
                    <tbody id="tablaInventario">
                    </tbody>
                </table>
            </div>
        </div>
    `

  actualizarTablaInventario()
}

function actualizarTablaInventario() {
  const tabla = document.getElementById("tablaInventario")
  tabla.innerHTML = db.productos
    .map((prod) => {
      const categoria = db.categorias.find((c) => c.id === prod.categoriaId)
      const stockActual = 150 // Simulado
      const estado = stockActual <= prod.stockMinimo ? "Bajo Stock" : "Normal"
      const estadoColor = estado === "Bajo Stock" ? "#f44336" : "#4caf50"

      return `
            <tr>
                <td>${prod.id}</td>
                <td>${prod.nombre}</td>
                <td>${categoria?.nombre || "Sin categoría"}</td>
                <td>2025-12-31</td>
                <td>${stockActual}</td>
                <td>${prod.stockMinimo}</td>
                <td><span style="color: ${estadoColor}; font-weight: 600;">${estado}</span></td>
            </tr>
        `
    })
    .join("")
}

// ============================================
// PROVEEDORES
// ============================================

function mostrarProveedores() {
  contentArea.innerHTML = `
        <div class="content-section">
            <h2 class="section-title">Gestión de Proveedores</h2>
            
            <div class="btn-group">
                <button class="btn-primary" onclick="mostrarModalProveedor()">+ Agregar Proveedor</button>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Dirección</th>
                            <th>Teléfono</th>
                            <th>Límite Crédito</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="tablaProveedores">
                    </tbody>
                </table>
            </div>
        </div>

        <div id="modalProveedor" class="modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title" id="tituloModalProveedor">Nuevo Proveedor</h3>
                    <button class="btn-close" onclick="cerrarModal('modalProveedor')">×</button>
                </div>
                <div class="modal-body">
                    <form id="formProveedor">
                        <div class="form-group">
                            <label>ID</label>
                            <input type="text" id="provId" readonly>
                        </div>
                        <div class="form-group">
                            <label>Nombre</label>
                            <input type="text" id="provNombre" required>
                        </div>
                        <div class="form-group">
                            <label>Dirección</label>
                            <input type="text" id="provDireccion" required>
                        </div>
                        <div class="form-group">
                            <label>Teléfono</label>
                            <input type="text" id="provTelefono" required>
                        </div>
                        <div class="form-group">
                            <label>Límite de Crédito</label>
                            <input type="number" id="provLimiteCredito" step="0.01" required>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="cerrarModal('modalProveedor')">Cancelar</button>
                    <button class="btn-primary" onclick="guardarProveedor()">Guardar</button>
                </div>
            </div>
        </div>
    `

  actualizarTablaProveedores()
}

function actualizarTablaProveedores() {
  const tabla = document.getElementById("tablaProveedores")
  tabla.innerHTML = db.proveedores
    .map(
      (prov) => `
        <tr>
            <td>${prov.id}</td>
            <td>${prov.nombre}</td>
            <td>${prov.direccion}</td>
            <td>${prov.telefono}</td>
            <td>$${prov.limiteCredito.toFixed(2)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editarProveedor(${prov.id})">Editar</button>
                    <button class="btn-delete" onclick="eliminarProveedor(${prov.id})">Eliminar</button>
                </div>
            </td>
        </tr>
    `,
    )
    .join("")
}

function mostrarModalProveedor() {
  document.getElementById("tituloModalProveedor").textContent = "Nuevo Proveedor"
  document.getElementById("provId").value = ""
  document.getElementById("provNombre").value = ""
  document.getElementById("provDireccion").value = ""
  document.getElementById("provTelefono").value = ""
  document.getElementById("provLimiteCredito").value = ""
  document.getElementById("modalProveedor").classList.add("active")
}

function editarProveedor(id) {
  const prov = db.proveedores.find((p) => p.id === id)
  if (prov) {
    document.getElementById("tituloModalProveedor").textContent = "Editar Proveedor"
    document.getElementById("provId").value = prov.id
    document.getElementById("provNombre").value = prov.nombre
    document.getElementById("provDireccion").value = prov.direccion
    document.getElementById("provTelefono").value = prov.telefono
    document.getElementById("provLimiteCredito").value = prov.limiteCredito
    document.getElementById("modalProveedor").classList.add("active")
  }
}

function guardarProveedor() {
  const id = document.getElementById("provId").value
  const nombre = document.getElementById("provNombre").value
  const direccion = document.getElementById("provDireccion").value
  const telefono = document.getElementById("provTelefono").value
  const limiteCredito = Number.parseFloat(document.getElementById("provLimiteCredito").value)

  if (!nombre || !direccion || !telefono || !limiteCredito) {
    alert("Todos los campos son requeridos")
    return
  }

  if (id) {
    const prov = db.proveedores.find((p) => p.id == id)
    if (prov) {
      prov.nombre = nombre
      prov.direccion = direccion
      prov.telefono = telefono
      prov.limiteCredito = limiteCredito
    }
  } else {
    const newId = db.proveedores.length > 0 ? Math.max(...db.proveedores.map((p) => p.id)) + 1 : 1
    db.proveedores.push({ id: newId, nombre, direccion, telefono, limiteCredito })
  }

  guardarDatos()
  cerrarModal("modalProveedor")
  actualizarTablaProveedores()
}

function eliminarProveedor(id) {
  if (confirm("¿Estás seguro?")) {
    db.proveedores = db.proveedores.filter((p) => p.id !== id)
    guardarDatos()
    actualizarTablaProveedores()
  }
}

// ============================================
// ÓRDENES DE COMPRA
// ============================================

function mostrarOrdenCompra() {
  contentArea.innerHTML = `
        <div class="content-section">
            <h2 class="section-title">Órdenes de Compra</h2>
            
            <div class="btn-group">
                <button class="btn-primary" onclick="mostrarModalOrdenCompra()">+ Nueva Orden</button>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Proveedor</th>
                            <th>Fecha</th>
                            <th>Total</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="tablaOrdenes">
                    </tbody>
                </table>
            </div>
        </div>

        <div id="modalOrdenCompra" class="modal">
            <div class="modal-content" style="max-width: 700px;">
                <div class="modal-header">
                    <h3 class="modal-title">Nueva Orden de Compra</h3>
                    <button class="btn-close" onclick="cerrarModal('modalOrdenCompra')">×</button>
                </div>
                <div class="modal-body">
                    <form id="formOrdenCompra">
                        <div class="form-grid">
                            <div class="form-group">
                                <label>Proveedor</label>
                                <select id="ordenProveedor" required>
                                    <option value="">Seleccionar...</option>
                                    ${db.proveedores.map((prov) => `<option value="${prov.id}">${prov.nombre}</option>`).join("")}
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Estado</label>
                                <select id="ordenEstado" required>
                                    <option value="Pendiente">Pendiente</option>
                                    <option value="Aceptada">Aceptada</option>
                                </select>
                            </div>
                        </div>

                        <div style="margin-bottom: 20px;">
                            <h4 style="margin-bottom: 10px; color: var(--text-dark); font-weight: 600;">Productos</h4>
                            <div id="productosOrden"></div>
                            <button type="button" class="btn-secondary" onclick="agregarProductoOrden()" style="width: 100%; margin-top: 10px;">+ Agregar Producto</button>
                        </div>

                        <div style="background-color: var(--light-gray); padding: 15px; border-radius: 4px;">
                            <h4 style="color: var(--text-dark); font-weight: 600; margin-bottom: 10px;">Total: <span id="totalOrden">$0.00</span></h4>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="cerrarModal('modalOrdenCompra')">Cancelar</button>
                    <button class="btn-primary" onclick="guardarOrdenCompra()">Guardar</button>
                </div>
            </div>
        </div>
    `

  actualizarTablaOrdenes()
}

function actualizarTablaOrdenes() {
  const tabla = document.getElementById("tablaOrdenes")
  tabla.innerHTML = db.ordenes
    .map((orden) => {
      const proveedor = db.proveedores.find((p) => p.id === orden.proveedorId)
      const total = orden.productos.reduce((sum, p) => sum + p.cantidad * p.precioUnitario, 0)
      return `
            <tr>
                <td>${orden.id}</td>
                <td>${proveedor?.nombre || "Sin proveedor"}</td>
                <td>${orden.fecha}</td>
                <td>$${total.toFixed(2)}</td>
                <td>
                    <span style="
                        padding: 4px 8px;
                        border-radius: 4px;
                        font-size: 12px;
                        font-weight: 600;
                        ${orden.estado === "Aceptada" ? "background-color: #4caf50; color: white;" : "background-color: #ff9800; color: white;"}
                    ">${orden.estado}</span>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-edit" onclick="editarOrdenCompra(${orden.id})">Ver</button>
                        <button class="btn-delete" onclick="eliminarOrdenCompra(${orden.id})">Eliminar</button>
                    </div>
                </td>
            </tr>
        `
    })
    .join("")
}

function mostrarModalOrdenCompra() {
  document.getElementById("ordenProveedor").value = ""
  document.getElementById("ordenEstado").value = "Pendiente"
  document.getElementById("productosOrden").innerHTML = ""
  agregarProductoOrden()
  document.getElementById("modalOrdenCompra").classList.add("active")
}

function agregarProductoOrden() {
  const container = document.getElementById("productosOrden")
  const index = container.children.length
  const newRow = document.createElement("div")
  newRow.style.cssText =
    "display: grid; grid-template-columns: 1fr 100px 100px 50px; gap: 10px; margin-bottom: 10px; align-items: end;"
  newRow.innerHTML = `
        <div class="form-group">
            <label>Producto</label>
            <select class="producto-select" onchange="actualizarTotalOrden()">
                <option value="">Seleccionar...</option>
                ${db.productos.map((prod) => `<option value="${prod.id}">${prod.nombre}</option>`).join("")}
            </select>
        </div>
        <div class="form-group">
            <label>Cantidad</label>
            <input type="number" class="cantidad-input" min="1" onchange="actualizarTotalOrden()">
        </div>
        <div class="form-group">
            <label>Precio Unit.</label>
            <input type="number" class="precio-input" step="0.01" onchange="actualizarTotalOrden()">
        </div>
        <button type="button" class="btn-danger" onclick="this.parentElement.remove(); actualizarTotalOrden();" style="height: 40px; padding: 0;">✕</button>
    `
  container.appendChild(newRow)
}

function actualizarTotalOrden() {
  const container = document.getElementById("productosOrden")
  let total = 0

  container.querySelectorAll('div[style*="grid"]').forEach((row) => {
    const cantidad = Number.parseFloat(row.querySelector(".cantidad-input").value) || 0
    const precio = Number.parseFloat(row.querySelector(".precio-input").value) || 0
    total += cantidad * precio
  })

  document.getElementById("totalOrden").textContent = "$" + total.toFixed(2)
}

function guardarOrdenCompra() {
  const proveedorId = Number.parseInt(document.getElementById("ordenProveedor").value)
  const estado = document.getElementById("ordenEstado").value
  const container = document.getElementById("productosOrden")
  const productos = []

  if (!proveedorId) {
    alert("Debes seleccionar un proveedor")
    return
  }

  container.querySelectorAll('div[style*="grid"]').forEach((row) => {
    const productoId = Number.parseInt(row.querySelector(".producto-select").value)
    const cantidad = Number.parseInt(row.querySelector(".cantidad-input").value)
    const precioUnitario = Number.parseFloat(row.querySelector(".precio-input").value)

    if (productoId && cantidad && precioUnitario) {
      productos.push({ productoId, cantidad, precioUnitario })
    }
  })

  if (productos.length === 0) {
    alert("Debes agregar al menos un producto")
    return
  }

  const newId = db.ordenes.length > 0 ? Math.max(...db.ordenes.map((o) => o.id)) + 1 : 1
  const fecha = new Date().toISOString().split("T")[0]

  db.ordenes.push({ id: newId, proveedorId, fecha, estado, productos })
  guardarDatos()
  cerrarModal("modalOrdenCompra")
  actualizarTablaOrdenes()
}

function editarOrdenCompra(id) {
  const orden = db.ordenes.find((o) => o.id === id)
  if (orden) {
    alert(
      `Orden #${orden.id}\nProveedor: ${db.proveedores.find((p) => p.id === orden.proveedorId)?.nombre}\nEstado: ${orden.estado}\nProductos: ${orden.productos.length}`,
    )
  }
}

function eliminarOrdenCompra(id) {
  if (confirm("¿Estás seguro?")) {
    db.ordenes = db.ordenes.filter((o) => o.id !== id)
    guardarDatos()
    actualizarTablaOrdenes()
  }
}

// ============================================
// RECEPCIÓN
// ============================================

function mostrarRecepcion() {
  contentArea.innerHTML = `
        <div class="content-section">
            <h2 class="section-title">Recepciones</h2>
            
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Orden Original</th>
                            <th>Proveedor</th>
                            <th>Fecha</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="tablaRecepciones">
                    </tbody>
                </table>
            </div>
        </div>
    `

  actualizarTablaRecepciones()
}

function actualizarTablaRecepciones() {
  const tabla = document.getElementById("tablaRecepciones")

  // Generar recepciones desde órdenes aceptadas
  const recepciones = db.ordenes
    .filter((o) => o.estado === "Aceptada")
    .map((o) => ({
      id: o.id,
      ordenOriginal: o.id,
      proveedorId: o.proveedorId,
      fecha: o.fecha,
      estado: "Pendiente",
    }))

  tabla.innerHTML = recepciones
    .map((rec) => {
      const proveedor = db.proveedores.find((p) => p.id === rec.proveedorId)
      return `
            <tr>
                <td>${rec.id}</td>
                <td>#${rec.ordenOriginal}</td>
                <td>${proveedor?.nombre || "Sin proveedor"}</td>
                <td>${rec.fecha}</td>
                <td>
                    <span style="
                        padding: 4px 8px;
                        border-radius: 4px;
                        font-size: 12px;
                        font-weight: 600;
                        background-color: #ff9800;
                        color: white;
                    ">Pendiente</span>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-success" onclick="completarRecepcion(${rec.id})">Completar</button>
                        <button class="btn-view" onclick="verDetallesRecepcion(${rec.id})">Ver</button>
                    </div>
                </td>
            </tr>
        `
    })
    .join("")
}

function completarRecepcion(id) {
  if (confirm("¿Completar esta recepción?")) {
    alert("Recepción completada exitosamente")
    actualizarTablaRecepciones()
  }
}

function verDetallesRecepcion(id) {
  const orden = db.ordenes.find((o) => o.id === id)
  if (orden) {
    const detalles = orden.productos
      .map((p) => {
        const prod = db.productos.find((pr) => pr.id === p.productoId)
        return `${prod?.nombre} - Cantidad: ${p.cantidad}`
      })
      .join("\n")
    alert(`Recepción #${id}\n\n${detalles}`)
  }
}

// ============================================
// DEVOLUCIÓN A PROVEEDORES
// ============================================

function mostrarDevolucionProveedores() {
  contentArea.innerHTML = `
        <div class="content-section">
            <h2 class="section-title">Devolución a Proveedores</h2>
            
            <div class="btn-group">
                <button class="btn-primary" onclick="mostrarModalDevolucion()">+ Nueva Devolución</button>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Proveedor</th>
                            <th>Motivo</th>
                            <th>Fecha</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="tablaDevoluciones">
                    </tbody>
                </table>
            </div>
        </div>

        <div id="modalDevolucion" class="modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title" id="tituloModalDevolucion">Nueva Devolución</h3>
                    <button class="btn-close" onclick="cerrarModal('modalDevolucion')">×</button>
                </div>
                <div class="modal-body">
                    <form id="formDevolucion">
                        <div class="form-group">
                            <label>ID</label>
                            <input type="text" id="devId" readonly>
                        </div>
                        <div class="form-group">
                            <label>Proveedor</label>
                            <select id="devProveedor" required>
                                <option value="">Seleccionar...</option>
                                ${db.proveedores.map((prov) => `<option value="${prov.id}">${prov.nombre}</option>`).join("")}
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Motivo</label>
                            <select id="devMotivo" required>
                                <option value="">Seleccionar...</option>
                                <option value="Producto Vencido">Producto Vencido</option>
                                <option value="Recepción Parcial">Recepción Parcial</option>
                                <option value="Defecto">Defecto</option>
                                <option value="Otro">Otro</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Fecha</label>
                            <input type="date" id="devFecha" required>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="cerrarModal('modalDevolucion')">Cancelar</button>
                    <button class="btn-primary" onclick="guardarDevolucion()">Guardar</button>
                </div>
            </div>
        </div>
    `

  // Establecer fecha actual
  const hoy = new Date().toISOString().split("T")[0]
  const input = document.getElementById("devFecha")
  if (input) input.value = hoy

  actualizarTablaDevolucion()
}

function actualizarTablaDevolucion() {
  const tabla = document.getElementById("tablaDevoluciones")
  tabla.innerHTML = db.devoluciones
    .map((dev) => {
      const proveedor = db.proveedores.find((p) => p.id === dev.proveedorId)
      return `
        <tr>
            <td>${dev.id}</td>
            <td>${proveedor?.nombre || "Sin proveedor"}</td>
            <td>${dev.motivo}</td>
            <td>${dev.fecha}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editarDevolucion(${dev.id})">Editar</button>
                    <button class="btn-delete" onclick="eliminarDevolucion(${dev.id})">Eliminar</button>
                </div>
            </td>
        </tr>
    `
    })
    .join("")
}

function mostrarModalDevolucion() {
  document.getElementById("tituloModalDevolucion").textContent = "Nueva Devolución"
  document.getElementById("devId").value = ""
  document.getElementById("devProveedor").value = ""
  document.getElementById("devMotivo").value = ""
  document.getElementById("devFecha").value = new Date().toISOString().split("T")[0]
  document.getElementById("modalDevolucion").classList.add("active")
}

function editarDevolucion(id) {
  const dev = db.devoluciones.find((d) => d.id === id)
  if (dev) {
    document.getElementById("tituloModalDevolucion").textContent = "Editar Devolución"
    document.getElementById("devId").value = dev.id
    document.getElementById("devProveedor").value = dev.proveedorId
    document.getElementById("devMotivo").value = dev.motivo
    document.getElementById("devFecha").value = dev.fecha
    document.getElementById("modalDevolucion").classList.add("active")
  }
}

function guardarDevolucion() {
  const id = document.getElementById("devId").value
  const proveedorId = Number.parseInt(document.getElementById("devProveedor").value)
  const motivo = document.getElementById("devMotivo").value
  const fecha = document.getElementById("devFecha").value

  if (!proveedorId || !motivo || !fecha) {
    alert("Todos los campos son requeridos")
    return
  }

  if (id) {
    const dev = db.devoluciones.find((d) => d.id == id)
    if (dev) {
      dev.proveedorId = proveedorId
      dev.motivo = motivo
      dev.fecha = fecha
    }
  } else {
    const newId = db.devoluciones.length > 0 ? Math.max(...db.devoluciones.map((d) => d.id)) + 1 : 1
    db.devoluciones.push({ id: newId, proveedorId, motivo, fecha })
  }

  guardarDatos()
  cerrarModal("modalDevolucion")
  actualizarTablaDevolucion()
}

function eliminarDevolucion(id) {
  if (confirm("¿Estás seguro?")) {
    db.devoluciones = db.devoluciones.filter((d) => d.id !== id)
    guardarDatos()
    actualizarTablaDevolucion()
  }
}

// ============================================
// CLIENTES
// ============================================

function mostrarClientes() {
  contentArea.innerHTML = `
        <div class="content-section">
            <h2 class="section-title">Gestión de Clientes</h2>
            
            <div class="btn-group">
                <button class="btn-primary" onclick="mostrarModalCliente()">+ Agregar Cliente</button>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Tipo</th>
                            <th>Nombre</th>
                            <th>Dirección</th>
                            <th>Teléfono</th>
                            <th>Límite Crédito</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="tablaClientes">
                    </tbody>
                </table>
            </div>
        </div>

        <div id="modalCliente" class="modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title" id="tituloModalCliente">Nuevo Cliente</h3>
                    <button class="btn-close" onclick="cerrarModal('modalCliente')">×</button>
                </div>
                <div class="modal-body">
                    <form id="formCliente">
                        <div class="form-group">
                            <label>ID</label>
                            <input type="text" id="cliId" readonly>
                        </div>
                        <div class="form-group">
                            <label>Tipo</label>
                            <select id="cliTipo" required>
                                <option value="">Seleccionar...</option>
                                <option value="Persona">Persona</option>
                                <option value="Empresa">Empresa</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Nombre</label>
                            <input type="text" id="cliNombre" required>
                        </div>
                        <div class="form-group">
                            <label>Dirección</label>
                            <input type="text" id="cliDireccion" required>
                        </div>
                        <div class="form-group">
                            <label>Teléfono</label>
                            <input type="text" id="cliTelefono" required>
                        </div>
                        <div class="form-group">
                            <label>Límite de Crédito</label>
                            <input type="number" id="cliLimiteCredito" step="0.01" required>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="cerrarModal('modalCliente')">Cancelar</button>
                    <button class="btn-primary" onclick="guardarCliente()">Guardar</button>
                </div>
            </div>
        </div>
    `

  actualizarTablaClientes()
}

function actualizarTablaClientes() {
  const tabla = document.getElementById("tablaClientes")
  tabla.innerHTML = db.clientes
    .map(
      (cli) => `
        <tr>
            <td>${cli.id}</td>
            <td>${cli.tipo}</td>
            <td>${cli.nombre}</td>
            <td>${cli.direccion}</td>
            <td>${cli.telefono}</td>
            <td>$${cli.limiteCredito.toFixed(2)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editarCliente(${cli.id})">Editar</button>
                    <button class="btn-delete" onclick="eliminarCliente(${cli.id})">Eliminar</button>
                </div>
            </td>
        </tr>
    `,
    )
    .join("")
}

function mostrarModalCliente() {
  document.getElementById("tituloModalCliente").textContent = "Nuevo Cliente"
  document.getElementById("cliId").value = ""
  document.getElementById("cliTipo").value = ""
  document.getElementById("cliNombre").value = ""
  document.getElementById("cliDireccion").value = ""
  document.getElementById("cliTelefono").value = ""
  document.getElementById("cliLimiteCredito").value = ""
  document.getElementById("modalCliente").classList.add("active")
}

function editarCliente(id) {
  const cli = db.clientes.find((c) => c.id === id)
  if (cli) {
    document.getElementById("tituloModalCliente").textContent = "Editar Cliente"
    document.getElementById("cliId").value = cli.id
    document.getElementById("cliTipo").value = cli.tipo
    document.getElementById("cliNombre").value = cli.nombre
    document.getElementById("cliDireccion").value = cli.direccion
    document.getElementById("cliTelefono").value = cli.telefono
    document.getElementById("cliLimiteCredito").value = cli.limiteCredito
    document.getElementById("modalCliente").classList.add("active")
  }
}

function guardarCliente() {
  const id = document.getElementById("cliId").value
  const tipo = document.getElementById("cliTipo").value
  const nombre = document.getElementById("cliNombre").value
  const direccion = document.getElementById("cliDireccion").value
  const telefono = document.getElementById("cliTelefono").value
  const limiteCredito = Number.parseFloat(document.getElementById("cliLimiteCredito").value)

  if (!tipo || !nombre || !direccion || !telefono || !limiteCredito) {
    alert("Todos los campos son requeridos")
    return
  }

  if (id) {
    const cli = db.clientes.find((c) => c.id == id)
    if (cli) {
      cli.tipo = tipo
      cli.nombre = nombre
      cli.direccion = direccion
      cli.telefono = telefono
      cli.limiteCredito = limiteCredito
    }
  } else {
    const newId = db.clientes.length > 0 ? Math.max(...db.clientes.map((c) => c.id)) + 1 : 1
    db.clientes.push({ id: newId, tipo, nombre, direccion, telefono, limiteCredito })
  }

  guardarDatos()
  cerrarModal("modalCliente")
  actualizarTablaClientes()
}

function eliminarCliente(id) {
  if (confirm("¿Estás seguro?")) {
    db.clientes = db.clientes.filter((c) => c.id !== id)
    guardarDatos()
    actualizarTablaClientes()
  }
}

// ============================================
// REQUISICIONES DE CLIENTE
// ============================================

function mostrarRequisiciones() {
  contentArea.innerHTML = `
        <div class="content-section">
            <h2 class="section-title">Requisiciones de Cliente</h2>
            
            <div class="btn-group">
                <button class="btn-primary" onclick="mostrarModalRequisicion()">+ Nueva Requisición</button>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Cliente</th>
                            <th>Fecha</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="tablaRequisiciones">
                    </tbody>
                </table>
            </div>
        </div>

        <div id="modalRequisicion" class="modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title" id="tituloModalRequisicion">Nueva Requisición</h3>
                    <button class="btn-close" onclick="cerrarModal('modalRequisicion')">×</button>
                </div>
                <div class="modal-body">
                    <form id="formRequisicion">
                        <div class="form-group">
                            <label>ID</label>
                            <input type="text" id="reqId" readonly>
                        </div>
                        <div class="form-group">
                            <label>Cliente</label>
                            <select id="reqCliente" required>
                                <option value="">Seleccionar...</option>
                                ${db.clientes.map((cli) => `<option value="${cli.id}">${cli.nombre}</option>`).join("")}
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Fecha</label>
                            <input type="date" id="reqFecha" required>
                        </div>
                        <div class="form-group">
                            <label>Estado</label>
                            <select id="reqEstado" required>
                                <option value="Pendiente">Pendiente</option>
                                <option value="Aceptada">Aceptada</option>
                                <option value="Rechazada">Rechazada</option>
                            </select>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="cerrarModal('modalRequisicion')">Cancelar</button>
                    <button class="btn-primary" onclick="guardarRequisicion()">Guardar</button>
                </div>
            </div>
        </div>
    `

  const hoy = new Date().toISOString().split("T")[0]
  const input = document.getElementById("reqFecha")
  if (input) input.value = hoy

  actualizarTablaRequisiciones()
}

function actualizarTablaRequisiciones() {
  const tabla = document.getElementById("tablaRequisiciones")
  tabla.innerHTML = db.requisiciones
    .map((req) => {
      const cliente = db.clientes.find((c) => c.id === req.clienteId)
      const colorEstado = req.estado === "Aceptada" ? "#4caf50" : req.estado === "Rechazada" ? "#f44336" : "#ff9800"
      return `
        <tr>
            <td>${req.id}</td>
            <td>${cliente?.nombre || "Sin cliente"}</td>
            <td>${req.fecha}</td>
            <td>
                <span style="padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600; background-color: ${colorEstado}; color: white;">
                    ${req.estado}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editarRequisicion(${req.id})">Editar</button>
                    <button class="btn-delete" onclick="eliminarRequisicion(${req.id})">Eliminar</button>
                </div>
            </td>
        </tr>
    `
    })
    .join("")
}

function mostrarModalRequisicion() {
  document.getElementById("tituloModalRequisicion").textContent = "Nueva Requisición"
  document.getElementById("reqId").value = ""
  document.getElementById("reqCliente").value = ""
  document.getElementById("reqFecha").value = new Date().toISOString().split("T")[0]
  document.getElementById("reqEstado").value = "Pendiente"
  document.getElementById("modalRequisicion").classList.add("active")
}

function editarRequisicion(id) {
  const req = db.requisiciones.find((r) => r.id === id)
  if (req) {
    document.getElementById("tituloModalRequisicion").textContent = "Editar Requisición"
    document.getElementById("reqId").value = req.id
    document.getElementById("reqCliente").value = req.clienteId
    document.getElementById("reqFecha").value = req.fecha
    document.getElementById("reqEstado").value = req.estado
    document.getElementById("modalRequisicion").classList.add("active")
  }
}

function guardarRequisicion() {
  const id = document.getElementById("reqId").value
  const clienteId = Number.parseInt(document.getElementById("reqCliente").value)
  const fecha = document.getElementById("reqFecha").value
  const estado = document.getElementById("reqEstado").value

  if (!clienteId || !fecha || !estado) {
    alert("Todos los campos son requeridos")
    return
  }

  if (id) {
    const req = db.requisiciones.find((r) => r.id == id)
    if (req) {
      req.clienteId = clienteId
      req.fecha = fecha
      req.estado = estado
    }
  } else {
    const newId = db.requisiciones.length > 0 ? Math.max(...db.requisiciones.map((r) => r.id)) + 1 : 1
    db.requisiciones.push({ id: newId, clienteId, fecha, estado })
  }

  guardarDatos()
  cerrarModal("modalRequisicion")
  actualizarTablaRequisiciones()
}

function eliminarRequisicion(id) {
  if (confirm("¿Estás seguro?")) {
    db.requisiciones = db.requisiciones.filter((r) => r.id !== id)
    guardarDatos()
    actualizarTablaRequisiciones()
  }
}

// ============================================
// FACTURACIÓN
// ============================================

function mostrarFacturacion() {
  contentArea.innerHTML = `
        <div class="content-section">
            <h2 class="section-title">Facturación</h2>
            
            <div class="btn-group">
                <button class="btn-primary" onclick="mostrarModalFactura()">+ Nueva Factura</button>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Cliente</th>
                            <th>Tipo Venta</th>
                            <th>Total</th>
                            <th>Tipo Pago</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="tablaFacturas">
                    </tbody>
                </table>
            </div>
        </div>

        <div id="modalFactura" class="modal">
            <div class="modal-content" style="max-width: 700px;">
                <div class="modal-header">
                    <h3 class="modal-title" id="tituloModalFactura">Nueva Factura</h3>
                    <button class="btn-close" onclick="cerrarModal('modalFactura')">×</button>
                </div>
                <div class="modal-body">
                    <form id="formFactura">
                        <div class="form-grid">
                            <div class="form-group">
                                <label>Cliente</label>
                                <select id="facCliente" required>
                                    <option value="">Seleccionar...</option>
                                    ${db.clientes.map((cli) => `<option value="${cli.id}">${cli.nombre}</option>`).join("")}
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Tipo Venta</label>
                                <select id="facTipoVenta" required>
                                    <option value="Crédito">Crédito</option>
                                    <option value="Contado">Contado</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Tipo Pago</label>
                                <select id="facTipoPago" required>
                                    <option value="Efectivo">Efectivo</option>
                                    <option value="Tarjeta">Tarjeta</option>
                                    <option value="Cheque">Cheque</option>
                                    <option value="Transferencia">Transferencia</option>
                                </select>
                            </div>
                        </div>

                        <div style="margin-bottom: 20px;">
                            <h4 style="margin-bottom: 10px; color: var(--text-dark); font-weight: 600;">Productos</h4>
                            <div id="productosFactura"></div>
                            <button type="button" class="btn-secondary" onclick="agregarProductoFactura()" style="width: 100%; margin-top: 10px;">+ Agregar Producto</button>
                        </div>

                        <div style="background-color: var(--light-gray); padding: 15px; border-radius: 4px;">
                            <h4 style="color: var(--text-dark); font-weight: 600; margin-bottom: 10px;">Total: <span id="totalFactura">$0.00</span></h4>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="cerrarModal('modalFactura')">Cancelar</button>
                    <button class="btn-primary" onclick="guardarFactura()">Guardar</button>
                </div>
            </div>
        </div>
    `

  actualizarTablaFacturas()
}

function actualizarTablaFacturas() {
  const tabla = document.getElementById("tablaFacturas")
  tabla.innerHTML = db.facturas
    .map((fac) => {
      const cliente = db.clientes.find((c) => c.id === fac.clienteId)
      const detalles = db.facturasDetalle.filter((d) => d.facturaId === fac.id)
      const total = detalles.reduce((sum, d) => sum + d.cantidad * d.precioUnitario, 0)
      return `
        <tr>
            <td>${fac.id}</td>
            <td>${cliente?.nombre || "Sin cliente"}</td>
            <td>${fac.tipoVenta}</td>
            <td>$${total.toFixed(2)}</td>
            <td>${fac.tipoPago}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-view" onclick="verFactura(${fac.id})">Ver</button>
                    <button class="btn-delete" onclick="eliminarFactura(${fac.id})">Eliminar</button>
                </div>
            </td>
        </tr>
    `
    })
    .join("")
}

function mostrarModalFactura() {
  document.getElementById("tituloModalFactura").textContent = "Nueva Factura"
  document.getElementById("facCliente").value = ""
  document.getElementById("facTipoVenta").value = "Crédito"
  document.getElementById("facTipoPago").value = "Efectivo"
  document.getElementById("productosFactura").innerHTML = ""
  agregarProductoFactura()
  document.getElementById("modalFactura").classList.add("active")
}

function agregarProductoFactura() {
  const container = document.getElementById("productosFactura")
  const index = container.children.length
  const newRow = document.createElement("div")
  newRow.style.cssText =
    "display: grid; grid-template-columns: 1fr 100px 100px 50px; gap: 10px; margin-bottom: 10px; align-items: end;"
  newRow.innerHTML = `
        <div class="form-group">
            <label>Producto</label>
            <select class="producto-fac-select" onchange="actualizarTotalFactura()">
                <option value="">Seleccionar...</option>
                ${db.productos.map((prod) => `<option value="${prod.id}" data-precio="${prod.precioCompra}">${prod.nombre}</option>`).join("")}
            </select>
        </div>
        <div class="form-group">
            <label>Cantidad</label>
            <input type="number" class="cantidad-fac-input" min="1" onchange="actualizarTotalFactura()">
        </div>
        <div class="form-group">
            <label>Precio Unit.</label>
            <input type="number" class="precio-fac-input" step="0.01" onchange="actualizarTotalFactura()">
        </div>
        <button type="button" class="btn-danger" onclick="this.parentElement.remove(); actualizarTotalFactura();" style="height: 40px; padding: 0;">✕</button>
    `
  container.appendChild(newRow)
}

function actualizarTotalFactura() {
  const container = document.getElementById("productosFactura")
  let total = 0

  container.querySelectorAll('div[style*="grid"]').forEach((row) => {
    const cantidad = Number.parseFloat(row.querySelector(".cantidad-fac-input").value) || 0
    const precio = Number.parseFloat(row.querySelector(".precio-fac-input").value) || 0
    total += cantidad * precio
  })

  document.getElementById("totalFactura").textContent = "$" + total.toFixed(2)
}

function guardarFactura() {
  const clienteId = Number.parseInt(document.getElementById("facCliente").value)
  const tipoVenta = document.getElementById("facTipoVenta").value
  const tipoPago = document.getElementById("facTipoPago").value
  const container = document.getElementById("productosFactura")
  const productos = []

  if (!clienteId) {
    alert("Debes seleccionar un cliente")
    return
  }

  container.querySelectorAll('div[style*="grid"]').forEach((row) => {
    const productoId = Number.parseInt(row.querySelector(".producto-fac-select").value)
    const cantidad = Number.parseInt(row.querySelector(".cantidad-fac-input").value)
    const precioUnitario = Number.parseFloat(row.querySelector(".precio-fac-input").value)

    if (productoId && cantidad && precioUnitario) {
      productos.push({ productoId, cantidad, precioUnitario })
    }
  })

  if (productos.length === 0) {
    alert("Debes agregar al menos un producto")
    return
  }

  const newFacturaId = db.facturas.length > 0 ? Math.max(...db.facturas.map((f) => f.id)) + 1 : 1
  const fecha = new Date().toISOString().split("T")[0]

  db.facturas.push({ id: newFacturaId, clienteId, tipoVenta, tipoPago, fecha })

  // Guardar detalles de factura
  productos.forEach((prod) => {
    const newDetalleId = db.facturasDetalle.length > 0 ? Math.max(...db.facturasDetalle.map((d) => d.id)) + 1 : 1
    db.facturasDetalle.push({
      id: newDetalleId,
      facturaId: newFacturaId,
      productoId: prod.productoId,
      cantidad: prod.cantidad,
      precioUnitario: prod.precioUnitario,
    })
  })

  guardarDatos()
  cerrarModal("modalFactura")
  actualizarTablaFacturas()
}

function verFactura(id) {
  const factura = db.facturas.find((f) => f.id === id)
  const detalles = db.facturasDetalle.filter((d) => d.facturaId === id)
  const cliente = db.clientes.find((c) => c.id === factura.clienteId)

  let detalleText = `FACTURA #${id}\nCliente: ${cliente?.nombre}\nTipo Venta: ${factura.tipoVenta}\nTipo Pago: ${factura.tipoPago}\n\nPRODUCTOS:\n`

  let total = 0
  detalles.forEach((det) => {
    const prod = db.productos.find((p) => p.id === det.productoId)
    const subtotal = det.cantidad * det.precioUnitario
    detalleText += `${prod?.nombre} - Cant: ${det.cantidad} x $${det.precioUnitario.toFixed(2)} = $${subtotal.toFixed(2)}\n`
    total += subtotal
  })

  detalleText += `\nTOTAL: $${total.toFixed(2)}`
  alert(detalleText)
}

function eliminarFactura(id) {
  if (confirm("¿Estás seguro?")) {
    db.facturas = db.facturas.filter((f) => f.id !== id)
    db.facturasDetalle = db.facturasDetalle.filter((d) => d.facturaId !== id)
    guardarDatos()
    actualizarTablaFacturas()
  }
}

// ============================================
// DEPÓSITOS DIARIOS
// ============================================

function mostrarDepositosDiarios() {
  contentArea.innerHTML = `
        <div class="content-section">
            <h2 class="section-title">Depósitos Diarios</h2>
            
            <div class="btn-group">
                <button class="btn-primary" onclick="mostrarModalDeposito()">+ Registrar Depósito</button>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Fecha</th>
                            <th>Total Depositado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="tablaDepositos">
                    </tbody>
                </table>
            </div>
        </div>

        <div id="modalDeposito" class="modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title" id="tituloModalDeposito">Registrar Depósito</h3>
                    <button class="btn-close" onclick="cerrarModal('modalDeposito')">×</button>
                </div>
                <div class="modal-body">
                    <form id="formDeposito">
                        <div class="form-group">
                            <label>ID</label>
                            <input type="text" id="depId" readonly>
                        </div>
                        <div class="form-group">
                            <label>Fecha</label>
                            <input type="date" id="depFecha" required>
                        </div>
                        <div class="form-group">
                            <label>Total Depositado</label>
                            <input type="number" id="depTotal" step="0.01" required>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="cerrarModal('modalDeposito')">Cancelar</button>
                    <button class="btn-primary" onclick="guardarDeposito()">Guardar</button>
                </div>
            </div>
        </div>
    `

  const hoy = new Date().toISOString().split("T")[0]
  const input = document.getElementById("depFecha")
  if (input) input.value = hoy

  actualizarTablaDepositos()
}

function actualizarTablaDepositos() {
  const tabla = document.getElementById("tablaDepositos")
  tabla.innerHTML = db.depositosDiarios
    .map(
      (dep) => `
        <tr>
            <td>${dep.id}</td>
            <td>${dep.fecha}</td>
            <td>$${dep.total.toFixed(2)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editarDeposito(${dep.id})">Editar</button>
                    <button class="btn-delete" onclick="eliminarDeposito(${dep.id})">Eliminar</button>
                </div>
            </td>
        </tr>
    `,
    )
    .join("")
}

function mostrarModalDeposito() {
  document.getElementById("tituloModalDeposito").textContent = "Registrar Depósito"
  document.getElementById("depId").value = ""
  document.getElementById("depFecha").value = new Date().toISOString().split("T")[0]
  document.getElementById("depTotal").value = ""
  document.getElementById("modalDeposito").classList.add("active")
}

function editarDeposito(id) {
  const dep = db.depositosDiarios.find((d) => d.id === id)
  if (dep) {
    document.getElementById("tituloModalDeposito").textContent = "Editar Depósito"
    document.getElementById("depId").value = dep.id
    document.getElementById("depFecha").value = dep.fecha
    document.getElementById("depTotal").value = dep.total
    document.getElementById("modalDeposito").classList.add("active")
  }
}

function guardarDeposito() {
  const id = document.getElementById("depId").value
  const fecha = document.getElementById("depFecha").value
  const total = Number.parseFloat(document.getElementById("depTotal").value)

  if (!fecha || !total) {
    alert("Todos los campos son requeridos")
    return
  }

  if (id) {
    const dep = db.depositosDiarios.find((d) => d.id == id)
    if (dep) {
      dep.fecha = fecha
      dep.total = total
    }
  } else {
    const newId = db.depositosDiarios.length > 0 ? Math.max(...db.depositosDiarios.map((d) => d.id)) + 1 : 1
    db.depositosDiarios.push({ id: newId, fecha, total })
  }

  guardarDatos()
  cerrarModal("modalDeposito")
  actualizarTablaDepositos()
}

function eliminarDeposito(id) {
  if (confirm("¿Estás seguro?")) {
    db.depositosDiarios = db.depositosDiarios.filter((d) => d.id !== id)
    guardarDatos()
    actualizarTablaDepositos()
  }
}

// ============================================
// CRÉDITOS A PROVEEDORES
// ============================================

function mostrarCreditosProveedores() {
  contentArea.innerHTML = `
        <div class="content-section">
            <h2 class="section-title">Créditos a Proveedores</h2>
            
            <div class="btn-group">
                <button class="btn-primary" onclick="mostrarModalCreditoProveedor()">+ Nuevo Crédito</button>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Proveedor</th>
                            <th>Capital</th>
                            <th>Tasa (%)</th>
                            <th>Plazo (años)</th>
                            <th>Fecha</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="tablaCreditosProveedores">
                    </tbody>
                </table>
            </div>
        </div>

        <div id="modalCreditoProveedor" class="modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title" id="tituloModalCreditoProveedor">Nuevo Crédito a Proveedor</h3>
                    <button class="btn-close" onclick="cerrarModal('modalCreditoProveedor')">×</button>
                </div>
                <div class="modal-body">
                    <form id="formCreditoProveedor">
                        <div class="form-group">
                            <label>ID</label>
                            <input type="text" id="credProvId" readonly>
                        </div>
                        <div class="form-group">
                            <label>Proveedor</label>
                            <select id="credProvProveedor" required>
                                <option value="">Seleccionar...</option>
                                ${db.proveedores.map((prov) => `<option value="${prov.id}">${prov.nombre}</option>`).join("")}
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Capital Crédito</label>
                            <input type="number" id="credProvCapital" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label>Tasa (%)</label>
                            <input type="number" id="credProvTasa" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label>Plazo (años)</label>
                            <input type="number" id="credProvPlazo" min="1" required>
                        </div>
                        <div class="form-group">
                            <label>Fecha</label>
                            <input type="date" id="credProvFecha" required>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="cerrarModal('modalCreditoProveedor')">Cancelar</button>
                    <button class="btn-primary" onclick="guardarCreditoProveedor()">Guardar</button>
                </div>
            </div>
        </div>
    `

  const hoy = new Date().toISOString().split("T")[0]
  const input = document.getElementById("credProvFecha")
  if (input) input.value = hoy

  actualizarTablaCreditosProveedores()
}

function actualizarTablaCreditosProveedores() {
  const tabla = document.getElementById("tablaCreditosProveedores")
  tabla.innerHTML = db.creditosProveedores
    .map((cred) => {
      const proveedor = db.proveedores.find((p) => p.id === cred.proveedorId)
      return `
        <tr>
            <td>${cred.id}</td>
            <td>${proveedor?.nombre || "Sin proveedor"}</td>
            <td>$${cred.capital.toFixed(2)}</td>
            <td>${cred.tasa.toFixed(2)}%</td>
            <td>${cred.plazo}</td>
            <td>${cred.fecha}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editarCreditoProveedor(${cred.id})">Editar</button>
                    <button class="btn-delete" onclick="eliminarCreditoProveedor(${cred.id})">Eliminar</button>
                </div>
            </td>
        </tr>
    `
    })
    .join("")
}

function mostrarModalCreditoProveedor() {
  document.getElementById("tituloModalCreditoProveedor").textContent = "Nuevo Crédito a Proveedor"
  document.getElementById("credProvId").value = ""
  document.getElementById("credProvProveedor").value = ""
  document.getElementById("credProvCapital").value = ""
  document.getElementById("credProvTasa").value = ""
  document.getElementById("credProvPlazo").value = ""
  document.getElementById("credProvFecha").value = new Date().toISOString().split("T")[0]
  document.getElementById("modalCreditoProveedor").classList.add("active")
}

function editarCreditoProveedor(id) {
  const cred = db.creditosProveedores.find((c) => c.id === id)
  if (cred) {
    document.getElementById("tituloModalCreditoProveedor").textContent = "Editar Crédito a Proveedor"
    document.getElementById("credProvId").value = cred.id
    document.getElementById("credProvProveedor").value = cred.proveedorId
    document.getElementById("credProvCapital").value = cred.capital
    document.getElementById("credProvTasa").value = cred.tasa
    document.getElementById("credProvPlazo").value = cred.plazo
    document.getElementById("credProvFecha").value = cred.fecha
    document.getElementById("modalCreditoProveedor").classList.add("active")
  }
}

function guardarCreditoProveedor() {
  const id = document.getElementById("credProvId").value
  const proveedorId = Number.parseInt(document.getElementById("credProvProveedor").value)
  const capital = Number.parseFloat(document.getElementById("credProvCapital").value)
  const tasa = Number.parseFloat(document.getElementById("credProvTasa").value)
  const plazo = Number.parseInt(document.getElementById("credProvPlazo").value)
  const fecha = document.getElementById("credProvFecha").value

  if (!proveedorId || !capital || !tasa || !plazo || !fecha) {
    alert("Todos los campos son requeridos")
    return
  }

  if (id) {
    const cred = db.creditosProveedores.find((c) => c.id == id)
    if (cred) {
      cred.proveedorId = proveedorId
      cred.capital = capital
      cred.tasa = tasa
      cred.plazo = plazo
      cred.fecha = fecha
    }
  } else {
    const newId = db.creditosProveedores.length > 0 ? Math.max(...db.creditosProveedores.map((c) => c.id)) + 1 : 1
    db.creditosProveedores.push({ id: newId, proveedorId, capital, tasa, plazo, fecha })
  }

  guardarDatos()
  cerrarModal("modalCreditoProveedor")
  actualizarTablaCreditosProveedores()
}

function eliminarCreditoProveedor(id) {
  if (confirm("¿Estás seguro?")) {
    db.creditosProveedores = db.creditosProveedores.filter((c) => c.id !== id)
    guardarDatos()
    actualizarTablaCreditosProveedores()
  }
}

// ============================================
// FUNCIONES UTILITARIAS
// ============================================

function cerrarModal(modalId) {
  document.getElementById(modalId).classList.remove("active")
}

// Cerrar modal al hacer click fuera
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal")) {
    e.target.classList.remove("active")
  }
})

// Toggle sidebar en móvil
document.getElementById("toggleSidebar")?.addEventListener("click", () => {
  document.querySelector(".sidebar").classList.toggle("collapsed")
})

