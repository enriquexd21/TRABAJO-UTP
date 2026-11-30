// Datos estructurados según la secuencia solicitada:
// 1. Materia Prima -> 2. Producción -> 3. Almacenamiento -> 4. Traslado -> 5. Entrega
const chainStages = [
  {
    number: "01",
    title: "Materia Prima y Aprovisionamiento",
    kpiTag: "KPI Clave: Fill Rate de Proveedores",
    summary:
      "Punto de partida de la cadena donde se gestionan recursos, insumos agrícolas e industriales y materiales de empaque bajo estrictos estándares de calidad.",
    activities: [
      "Selección y homologación de proveedores según calidad, cumplimiento y capacidad de respuesta.",
      "Abastecimiento de insumos principales: trigo, aceites vegetales, azúcar y aditivos alimentarios.",
      "Gestión de materiales de empaque: botellas PET, bolsas laminadas, cajas corrugadas y etiquetas.",
      "Control de especificaciones técnicas en recepción para garantizar continuidad operativa."
    ],
    example:
      "Para la línea de pastas Don Vittorio se requiere trigo seleccionado para molienda de harina, además de láminas de empaque con barrera protectora.",
    importance:
      "Asegura la calidad del producto desde el origen y evita paradas no programadas en las líneas de manufactura."
  },
  {
    number: "02",
    title: "Producción y Transformación Industrial",
    kpiTag: "KPI Clave: OEE (Eficiencia General de Equipos)",
    summary:
      "Transformación de las materias primas en productos terminados mediante procesos automatizados, maquinaria especializada y control de calidad en línea.",
    activities: [
      "Planeamiento y programación maestra de la producción (MPS/MRP) según pronósticos de demanda.",
      "Acondicionamiento, mezcla y procesamiento industrial en plantas de alimentos y cuidado del hogar.",
      "Inspección y aseguramiento de calidad fisicoquímica e inocuidad en cada lote.",
      "Envasado, codificado de lote y etiquetado automático para trazabilidad."
    ],
    example:
      "En la fabricación de fideos: dosificación de harina y agua, amasado, extrusión/moldeado, secado controlado y empaquetado.",
    importance:
      "Convierte los insumos en bienes comercializables manteniendo estándares de inocuidad, rendimiento y productividad."
  },
  {
    number: "03",
    title: "Almacenamiento y Gestión de Inventarios",
    kpiTag: "KPI Clave: Exactitud de Inventario (ERI)",
    summary:
      "Recepción, organización, conservación y control sistemático de materias primas y productos terminados en Centros de Distribución (CDs).",
    activities: [
      "Verificación física y documental de cantidades y estado de carga al ingreso al almacén.",
      "Zonificación y ubicación estratégica (layout) según rotación ABC y condiciones de conservación.",
      "Control de inventarios en tiempo real mediante sistemas WMS y gestión FEFO/FIFO.",
      "Preparación de pedidos (picking) y consolidación de carga para despacho."
    ],
    example:
      "Los lotes de aceites Primor y harinas Blanca Flor se paletizan, registran y organizan por rotación para abastecer pedidos sin quiebres.",
    importance:
      "Minimiza mermas, deterioros y obsolescencia, garantizando disponibilidad inmediata para la red comercial."
  },
  {
    number: "04",
    title: "Traslado y Transporte Logístico",
    kpiTag: "KPI Clave: Costo Logístico por Tonelada / Km",
    summary:
      "Conexión física entre proveedores, plantas industriales, centros de distribución y puntos de venta mediante transporte primario y secundario.",
    activities: [
      "Transporte primario (plantas a CDs) y transporte secundario (CDs a clientes y canales).",
      "Planificación dinámica de rutas, ventanas horarias y optimización de factor de carga.",
      "Monitoreo satelital (GPS) y trazabilidad de unidades durante todo el recorrido.",
      "Estiba adecuada y protección de la mercancía para evitar daños en tránsito."
    ],
    example:
      "Traslado consolidado en camiones de gran capacidad desde plantas industriales hacia centros logísticos regionales.",
    importance:
      "Integra geográficamente toda la cadena, reduciendo tiempos de tránsito, siniestros y costos operativos de flete."
  },
  {
    number: "05",
    title: "Entrega y Nivel de Servicio al Cliente",
    kpiTag: "KPI Clave: OTIF (On-Time In-Full)",
    summary:
      "Etapa final donde los productos terminados llegan de forma completa, oportuna y en óptimas condiciones a los canales de venta y consumidores.",
    activities: [
      "Recepción, validación y procesamiento comercial de pedidos de clientes.",
      "Verificación previa al despacho para asegurar pedidos completos y sin errores de surtido.",
      "Distribución capilar hacia supermercados, mayoristas, bodegas y clientes B2B.",
      "Confirmación de entrega (POD) y retroalimentación de satisfacción del cliente."
    ],
    example:
      "Una bodega o supermercado recibe su pedido surtido de aceite, fideos y detergente listo para reposición en anaquel.",
    importance:
      "Materializa la propuesta de valor de Alicorp asegurando presencia constante en el punto de venta y fidelización del consumidor."
  }
];

// Referencias al DOM
const stepButtons = document.querySelectorAll(".step-btn");
const stageDetail = document.getElementById("stageDetail");
const prevBtn = document.getElementById("prevStep");
const nextBtn = document.getElementById("nextStep");
const stepCounter = document.getElementById("stepCounter");

let currentStep = 0;

function renderStage(index) {
  const stage = chainStages[index];
  currentStep = index;

  // Actualizar estado activo de pestañas
  stepButtons.forEach((btn, idx) => {
    const isActive = idx === index;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive);
  });

  // Renderizar contenido de la etapa
  stageDetail.innerHTML = `
    <div class="stage-top">
      <div>
        <span class="section-kicker">ETAPA ${stage.number} DE 05</span>
        <h3>${stage.title}</h3>
      </div>
      <span class="stage-badge">${stage.kpiTag}</span>
    </div>
    <p>${stage.summary}</p>
    <div class="stage-grid">
      <div>
        <h4 style="margin-bottom: 12px; font-size: 0.95rem;">Actividades Clave del Proceso:</h4>
        <ul class="stage-list">
          ${stage.activities.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="stage-side">
        <div class="info-pill">
          <h4>Ejemplo Práctico en Alicorp</h4>
          <p>${stage.example}</p>
        </div>
        <div class="info-pill">
          <h4>Impacto en Ingeniería Industrial</h4>
          <p>${stage.importance}</p>
        </div>
      </div>
    </div>
  `;

  // Actualizar controles inferiores
  stepCounter.textContent = `Etapa ${index + 1} de ${chainStages.length}`;
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === chainStages.length - 1;
}

// Eventos de navegación de etapas
stepButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const stepIndex = Number(btn.dataset.step);
    renderStage(stepIndex);
  });
});

prevBtn.addEventListener("click", () => {
  if (currentStep > 0) renderStage(currentStep - 1);
});

nextBtn.addEventListener("click", () => {
  if (currentStep < chainStages.length - 1) renderStage(currentStep + 1);
});

// Simulador Interactivo de KPIs Logísticos
const sliders = {
  prov: document.getElementById("provCumplimiento"),
  oee: document.getElementById("eficienciaPlanta"),
  inv: document.getElementById("exactitudInv"),
  ruta: document.getElementById("optimizacionRuta")
};

function updateSimulator() {
  const vProv = Number(sliders.prov.value);
  const vOee = Number(sliders.oee.value);
  const vInv = Number(sliders.inv.value);
  const vRuta = Number(sliders.ruta.value);

  document.getElementById("valProv").textContent = `${vProv}%`;
  document.getElementById("valOee").textContent = `${vOee}%`;
  document.getElementById("valInv").textContent = `${vInv}%`;
  document.getElementById("valRuta").textContent = `${vRuta}%`;

  // Cálculo ponderado de desempeño logístico
  const otif = (vProv * 0.25 + vOee * 0.25 + vInv * 0.25 + vRuta * 0.25).toFixed(1);
  const stockout = Math.max(0.5, ((100 - (vProv * 0.4 + vInv * 0.6)) * 0.65)).toFixed(1);

  document.getElementById("kpiOtif").textContent = `${otif}%`;
  document.getElementById("kpiStockout").textContent = `${stockout}%`;
  document.getElementById("kpiEfficiency").textContent = `${otif} / 100`;

  const statusEl = document.getElementById("kpiStatus");
  const recEl = document.getElementById("simRecommendation");

  if (otif >= 90) {
    statusEl.textContent = "Operación Óptima • Alta Disponibilidad en Anaquel";
    statusEl.className = "status-good";
    recEl.textContent =
      "La sincronización entre abastecimiento, producción y centros de distribución mantiene costos logísticos controlados.";
  } else if (otif >= 80) {
    statusEl.textContent = "Operación Estable • Oportunidad de Mejora Continua";
    statusEl.className = "status-warn";
    recEl.textContent =
      "Se recomienda reforzar el control de inventarios y el ajuste de rutas secundarias para elevar el indicador OTIF sobre 90%.";
  } else {
    statusEl.textContent = "Alerta Operativa • Riesgo de Retrasos y Quiebres";
    statusEl.className = "status-warn";
    recEl.textContent =
      "Cuello de botella detectado: prioriza la homologación de proveedores y la programación maestra de producción.";
  }
}

Object.values(sliders).forEach((input) => {
  input.addEventListener("input", updateSimulator);
});

// Menú móvil
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Inicialización
renderStage(0);
updateSimulator();