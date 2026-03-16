// ========================================
// REFERENCIAS DEL DOM
// Obtiene los elementos del HTML que serán
// leídos o modificados desde JavaScript
// ========================================
const tituloMes = document.getElementById("tituloMes");
const totalPresupuesto = document.getElementById("totalPresupuesto");
const totalIngresosElemento = document.getElementById("totalIngresos");
const totalEgresosElemento = document.getElementById("totalEgresos");
const porcentajeGastosElemento = document.getElementById("porcentajeGastos");

const tipoInput = document.getElementById("tipo");
const descripcionInput = document.getElementById("descripcion");
const montoInput = document.getElementById("monto");
const btnAgregar = document.getElementById("btnAgregar");

const listaIngresos = document.getElementById("listaIngresos");
const listaEgresos = document.getElementById("listaEgresos");

const tabIngresos = document.getElementById("tabIngresos");
const tabEgresos = document.getElementById("tabEgresos");
const seccionIngresos = document.getElementById("seccionIngresos");
const seccionEgresos = document.getElementById("seccionEgresos");

// ========================================
// DATOS DE LA APLICACIÓN
// Arreglo principal donde se almacenan
// todas las transacciones
// ========================================
let transacciones = [
  { id: 1, tipo: "ingreso", descripcion: "Salario 1", monto: 400 },
  { id: 2, tipo: "ingreso", descripcion: "Salario 2", monto: 400 },
  { id: 3, tipo: "egreso", descripcion: "Supermercado", monto: 200 },
  { id: 4, tipo: "egreso", descripcion: "Servicios básicos", monto: 100 }
];

// ========================================
// FUNCIONES DE FECHA
// Devuelve el mes y año actual para
// mostrarlo en el encabezado
// ========================================
function obtenerMesActual() {
  const fecha = new Date();

  const meses = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];

  return `${meses[fecha.getMonth()]} ${fecha.getFullYear()}`;
}

// ========================================
// FUNCIONES DE CÁLCULO
// Calculan ingresos, egresos, presupuesto
// disponible y porcentaje de gastos
// ========================================
function calcularTotalIngresos() {
  return transacciones
    .filter(transaccion => transaccion.tipo === "ingreso")
    .reduce((acumulado, transaccion) => acumulado + transaccion.monto, 0);
}

function calcularTotalEgresos() {
  return transacciones
    .filter(transaccion => transaccion.tipo === "egreso")
    .reduce((acumulado, transaccion) => acumulado + transaccion.monto, 0);
}

function calcularPresupuesto() {
  return calcularTotalIngresos() - calcularTotalEgresos();
}

function calcularPorcentajeGastos() {
  const ingresos = calcularTotalIngresos();
  const egresos = calcularTotalEgresos();

  if (ingresos === 0) {
    return 0;
  }

  return ((egresos * 100) / ingresos).toFixed(2);
}

// ========================================
// FUNCIÓN DE FORMATO
// Convierte cualquier valor numérico al
// formato con 2 decimales
// ========================================
function formatearNumero(valor) {
  return Number(valor).toFixed(2);
}

// ========================================
// RENDERIZADO DEL ENCABEZADO
// Actualiza el título del mes, total del
// presupuesto, ingresos, egresos y porcentaje
// ========================================
function renderizarEncabezado() {
  const ingresos = calcularTotalIngresos();
  const egresos = calcularTotalEgresos();
  const presupuesto = calcularPresupuesto();
  const porcentaje = calcularPorcentajeGastos();

  tituloMes.innerHTML = `
    <span class="linea1">Presupuesto de</span>
    <span class="linea2">${obtenerMesActual()}</span>
  `;

  if (presupuesto >= 0) {
    totalPresupuesto.textContent = `+ ${formatearNumero(presupuesto)}`;
  } else {
    totalPresupuesto.textContent = `- ${formatearNumero(Math.abs(presupuesto))}`;
  }

  totalIngresosElemento.textContent = `+ ${formatearNumero(ingresos)}`;
  totalEgresosElemento.textContent = `- ${formatearNumero(egresos)}`;
  porcentajeGastosElemento.textContent = `${porcentaje}%`;
}

// ========================================
// RENDERIZADO DE INGRESOS
// Muestra en pantalla únicamente las
// transacciones de tipo ingreso
// ========================================
function renderizarIngresos() {
  listaIngresos.innerHTML = "";

  const ingresos = transacciones.filter(
    transaccion => transaccion.tipo === "ingreso"
  );

  if (ingresos.length === 0) {
    listaIngresos.innerHTML = `<p>No hay ingresos registrados.</p>`;
    return;
  }

  ingresos.forEach(transaccion => {
    const div = document.createElement("div");
    div.classList.add("item");

    div.innerHTML = `
      <span>${transaccion.descripcion}</span>
      <span>+ ${formatearNumero(transaccion.monto)}</span>
    `;

    listaIngresos.appendChild(div);
  });
}

// ========================================
// RENDERIZADO DE EGRESOS
// Muestra en pantalla únicamente las
// transacciones de tipo egreso, junto
// con su porcentaje individual
// ========================================
function renderizarEgresos() {
  listaEgresos.innerHTML = "";

  const egresos = transacciones.filter(
    transaccion => transaccion.tipo === "egreso"
  );
  const ingresosTotales = calcularTotalIngresos();

  if (egresos.length === 0) {
    listaEgresos.innerHTML = `<p>No hay egresos registrados.</p>`;
    return;
  }

  egresos.forEach(transaccion => {
    let porcentajeIndividual = 0;

    if (ingresosTotales > 0) {
      porcentajeIndividual = (
        (transaccion.monto * 100) / ingresosTotales
      ).toFixed(2);
    }

    const div = document.createElement("div");
    div.classList.add("item");

    div.innerHTML = `
      <span>${transaccion.descripcion}</span>
      <span>- ${formatearNumero(transaccion.monto)}</span>
      <span class="badge-egreso">${porcentajeIndividual}%</span>
    `;

    listaEgresos.appendChild(div);
  });
}

// ========================================
// ACTUALIZACIÓN GENERAL DE LA INTERFAZ
// Ejecuta todos los renderizados necesarios
// para mantener la vista sincronizada
// ========================================
function actualizarUI() {
  renderizarEncabezado();
  renderizarIngresos();
  renderizarEgresos();
}

// ========================================
// AGREGAR TRANSACCIÓN
// Valida los datos del formulario y, si son
// correctos, agrega una nueva transacción
// ========================================
function agregarTransaccion() {
  const tipo = tipoInput.value;
  const descripcion = descripcionInput.value.trim();
  const montoTexto = montoInput.value.trim();
  const monto = parseFloat(montoTexto);

  // Solo permite letras, tildes, números y espacios
  const descripcionValida = /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s]+$/;

  // Estados de validación del formulario
  const tipoVacio = tipo === "";
  const descripcionVacia = descripcion === "";
  const descripcionIncorrecta =
    !descripcionVacia && !descripcionValida.test(descripcion);

  const montoVacio = montoTexto === "";
  const montoIncorrecto = montoVacio || isNaN(monto) || monto <= 0;

  // Si todo está vacío, limpia y enfoca el tipo
  if (tipoVacio && descripcionVacia && montoVacio) {
    alert("Por favor, completa correctamente todos los campos.");
    tipoInput.value = "";
    tipoInput.classList.remove("option-seleccionada");
    descripcionInput.value = "";
    montoInput.value = "";
    tipoInput.focus();
    return;
  }

  // Valida que el tipo haya sido seleccionado
  if (tipoVacio) {
    alert("Selecciona el tipo de transacción.");
    tipoInput.focus();
    return;
  }

  // Si descripción y monto son inválidos, limpia ambos
  if (descripcionIncorrecta && montoIncorrecto) {
    alert("La descripción y el monto son inválidos.");
    descripcionInput.value = "";
    montoInput.value = "";
    descripcionInput.focus();
    return;
  }

  // Valida descripción vacía
  if (descripcionVacia) {
    alert("Ingresa una descripción.");
    descripcionInput.focus();
    return;
  }

  // Valida caracteres permitidos en descripción
  if (descripcionIncorrecta) {
    alert("La descripción solo puede contener letras, tildes, números y espacios.");
    descripcionInput.value = "";
    descripcionInput.focus();
    return;
  }

  // Valida monto correcto
  if (montoIncorrecto) {
    alert("El monto debe ser un número mayor que 0.");
    montoInput.value = "";
    montoInput.focus();
    return;
  }

  // Crea y guarda la nueva transacción
  const nuevaTransaccion = {
    id: Date.now(),
    tipo,
    descripcion,
    monto
  };

  transacciones.push(nuevaTransaccion);

  // Limpia el formulario después de agregar
  tipoInput.value = "";
  tipoInput.classList.remove("option-seleccionada");
  descripcionInput.value = "";
  montoInput.value = "";

  // Refresca la interfaz
  actualizarUI();
}

// ========================================
// EVENTOS
// Manejan interacciones del usuario
// ========================================

// Agrega una nueva transacción al hacer clic en el botón
btnAgregar.addEventListener("click", agregarTransaccion);

// Cambia el color del select cuando ya se elige una opción válida
tipoInput.addEventListener("change", function () {
  if (this.value !== "") {
    this.classList.add("option-seleccionada");
  } else {
    this.classList.remove("option-seleccionada");
  }
});

// Muestra la pestaña de ingresos y oculta la de egresos
tabIngresos.addEventListener("click", () => {
  seccionIngresos.classList.remove("oculto");
  seccionEgresos.classList.add("oculto");

  tabIngresos.classList.add("activo");
  tabEgresos.classList.remove("activo");
});

// Muestra la pestaña de egresos y oculta la de ingresos
tabEgresos.addEventListener("click", () => {
  seccionEgresos.classList.remove("oculto");
  seccionIngresos.classList.add("oculto");

  tabEgresos.classList.add("activo");
  tabIngresos.classList.remove("activo");
});

// ========================================
// INICIO DE LA APLICACIÓN
// Carga el estado inicial de la interfaz
// ========================================
actualizarUI();