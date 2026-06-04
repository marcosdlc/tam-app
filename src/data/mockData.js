// Datos de ejemplo para TAM. En producción vendrían de una API/backend.
// Modelados según la tesis: campañas, ONGs verificadas, ODS, TAMPOINTS, evidencias.

export const ODS = {
  1: 'Fin de la pobreza',
  4: 'Educación de calidad',
  10: 'Reducción de desigualdades',
  11: 'Ciudades sostenibles',
  13: 'Acción por el clima',
  15: 'Vida de ecosistemas terrestres',
}

// --- ONGs verificadas dentro de la red curada de TAM ---
export const ongs = [
  {
    id: 'ong-verde',
    nombre: 'Fundación Verde',
    causa: 'Medio ambiente',
    zona: 'Tigre, Buenos Aires',
    ods: [13, 15],
    verificada: true,
    descripcion:
      'Restauración de humedales y reforestación con voluntariado corporativo en la cuenca del Tigre.',
    necesita: ['Voluntarios', 'Donación'],
  },
  {
    id: 'ong-crecer',
    nombre: 'Fundación Crecer',
    causa: 'Educación',
    zona: 'CABA',
    ods: [4, 10],
    verificada: true,
    descripcion: 'Apoyo escolar y mentorías para jóvenes en contextos de vulnerabilidad.',
    necesita: ['Voluntarios', 'Mentoría'],
  },
  {
    id: 'ong-red',
    nombre: 'Red Solidaria',
    causa: 'Comunidad',
    zona: 'Gran Buenos Aires',
    ods: [1, 11],
    verificada: true,
    descripcion: 'Banco de alimentos y logística de donaciones para comedores comunitarios.',
    necesita: ['Voluntarios', 'Donación'],
  },
]

// --- Empresa cliente de ejemplo (multi-tenant en producción) ---
export const empresa = {
  id: 'acme',
  nombre: 'Acme SA',
  plan: 'Premium', // Básico | Premium (ver modelo SaaS de la tesis)
  precioPorEmpleado: 25, // USD/mes
  empleadosInvitados: 320,
  empleadosActivos: 218,
}

// --- Campañas / iniciativas sociales ---
export const campanas = [
  {
    id: 'camp-ambiente',
    titulo: 'Mes del ambiente',
    ongId: 'ong-verde',
    estado: 'activa', // borrador | activa | finalizada
    modalidad: 'Presencial', // Presencial | Virtual | Donación
    ods: [13, 15],
    fecha: '2025-06-14',
    cuposTotales: 60,
    inscriptos: 42,
    horasAcumuladas: 168,
    evidencias: 54,
    puntos: 200,
    lugar: 'Tigre',
  },
  {
    id: 'camp-apoyo',
    titulo: 'Apoyo escolar',
    ongId: 'ong-crecer',
    estado: 'activa',
    modalidad: 'Virtual',
    ods: [4, 10],
    fecha: 'Flexible',
    cuposTotales: 30,
    inscriptos: 19,
    horasAcumuladas: 90,
    evidencias: 22,
    puntos: 150,
    lugar: 'Online',
  },
  {
    id: 'camp-alimentos',
    titulo: 'Banco de alimentos',
    ongId: 'ong-red',
    estado: 'finalizada',
    modalidad: 'Presencial',
    ods: [1, 11],
    fecha: '2025-04-20',
    cuposTotales: 40,
    inscriptos: 40,
    horasAcumuladas: 160,
    evidencias: 38,
    puntos: 180,
    lugar: 'San Martín',
  },
]

// --- Colaborador (empleado) de ejemplo ---
export const colaborador = {
  id: 'martina',
  nombre: 'Martina Rossi',
  iniciales: 'MR',
  empresaId: 'acme',
  tampoints: 1240,
  intereses: ['Medio ambiente', 'Educación'],
  // inscripciones del colaborador a campañas
  inscripciones: [
    { campanaId: 'camp-ambiente', estado: 'proxima' }, // proxima | completada
    { campanaId: 'camp-apoyo', estado: 'completada', puntosGanados: 150 },
  ],
}

// --- Catálogo de recompensas TAMPOINTS ---
export const recompensas = [
  { id: 'r1', nombre: 'Día libre solidario', costo: 800, icono: 'CalendarHeart' },
  { id: 'r2', nombre: 'Donación a tu causa', costo: 300, icono: 'HandHeart' },
  { id: 'r3', nombre: 'Merch sustentable', costo: 500, icono: 'ShoppingBag' },
]

// --- KPIs agregados de la empresa (para el dashboard) ---
export const kpisEmpresa = {
  participacion: 68, // %
  horasVoluntariado: 1420,
  campanasActivas: campanas.filter((c) => c.estado === 'activa').length,
  odsImpactados: 7,
  // serie mensual de participación para el gráfico de barras
  serieMensual: [40, 60, 55, 80, 95, 68],
}

// --- Solicitudes que ve una ONG (empresas interesadas) ---
export const solicitudesOng = [
  {
    id: 'sol-1',
    empresa: 'Acme SA',
    estado: 'nueva', // nueva | activa
    detalle: '42 voluntarios · Mes del ambiente',
    tipo: 'Voluntarios',
    empleados: [
      { id: 'e1', nombre: 'Martina Rossi', iniciales: 'MR' },
      { id: 'e2', nombre: 'Lucas Pereyra', iniciales: 'LP' },
      { id: 'e3', nombre: 'Sofía Méndez', iniciales: 'SM' },
    ],
  },
  {
    id: 'sol-2',
    empresa: 'Globex',
    estado: 'activa',
    detalle: 'Donación · 50 árboles',
    tipo: 'Donación',
    empleados: [
      { id: 'e4', nombre: 'Tomás Ruiz', iniciales: 'TR' },
      { id: 'e5', nombre: 'Valentina García', iniciales: 'VG' },
    ],
  },
]

// --- Mensajes entre empresa y ONG ---
export const mensajes = [
  {
    id: 'msg-1',
    empresaId: 'acme',
    empresa: 'Acme SA',
    ong: 'Fundación Verde',
    ongId: 'ong-verde',
    preview: '¿Podemos coordinar el día de la jornada?',
    hora: '10:32',
    noLeidos: 2,
    hilo: [
      { de: 'empresa', texto: 'Hola! Queremos confirmar el 14 de junio para la jornada.', hora: '10:30' },
      { de: 'empresa', texto: '¿Podemos coordinar el día de la jornada?', hora: '10:32' },
    ],
  },
  {
    id: 'msg-2',
    empresaId: 'acme',
    empresa: 'Acme SA',
    ong: 'Fundación Crecer',
    ongId: 'ong-crecer',
    preview: 'Enviamos la donación esta semana.',
    hora: 'Ayer',
    noLeidos: 0,
    hilo: [
      { de: 'empresa', texto: 'Enviamos la donación esta semana.', hora: 'Ayer' },
      { de: 'ong', texto: 'Perfecto, muchas gracias!', hora: 'Ayer' },
    ],
  },
]

// --- Objetivos de participación social (configurados por la empresa) ---
export const objetivosEmpresa = [
  {
    id: 'obj-1',
    titulo: 'Voluntariado mensual',
    horarioLaboral: true,
    nivel: 'recomendado', // obligatorio | recomendado | opcional
    metaParticipacion: 70,
    incentivo: {
      activo: true,
      tipo: 'Día libre solidario',
      meta: 500,
    },
  },
  {
    id: 'obj-2',
    titulo: 'Apoyo escolar virtual',
    horarioLaboral: false,
    nivel: 'opcional',
    metaParticipacion: 40,
    incentivo: {
      activo: true,
      tipo: 'Bono económico',
      meta: 300,
    },
  },
]

// --- Progreso del colaborador hacia objetivos ---
export const progresoColaborador = {
  metaTrimestral: 500,
  puntosAcumulados: 1240,
  porcentaje: 100,
  logros: [
    { id: 'l1', icono: '🌱', titulo: 'Primer voluntariado', desbloqueado: true },
    { id: 'l2', icono: '🔥', titulo: '3 causas distintas', desbloqueado: true },
    { id: 'l3', icono: '⭐', titulo: 'Top 10% de la empresa', desbloqueado: false },
    { id: 'l4', icono: '🎯', titulo: 'Meta trimestral', desbloqueado: true },
  ],
}

// --- Métricas de impacto de la ONG ---
export const impactoOng = {
  voluntarios: 92,
  donaciones: 340000, // ARS
  empresasAliadas: 6,
  proyectos: 11,
}

// --- Dashboard de impacto (datos ficticios realistas para Acme SA) ---
export const dashboardData = {
  periodo: 'Q2 2025',
  kpis: {
    participacion: 68,
    horasVoluntariado: 1420,
    empleadosActivos: 218,
    empleadosTotales: 320,
    odsImpactados: 5,
    co2Compensado: 8.5,      // toneladas equivalentes
    inversionSocial: 16350,  // USD (empleados activos × plan Premium)
    retencion: 78,           // % que participó más de una vez
  },
  variaciones: {
    participacion: +12,
    horasVoluntariado: +18,
    co2Compensado: +23,
    retencion: +5,
  },
  serieMensual: [
    { mes: 'Ene', participacion: 40, horas: 180 },
    { mes: 'Feb', participacion: 60, horas: 240 },
    { mes: 'Mar', participacion: 55, horas: 210 },
    { mes: 'Abr', participacion: 80, horas: 320 },
    { mes: 'May', participacion: 95, horas: 380 },
    { mes: 'Jun', participacion: 68, horas: 290 },
  ],
  odsImpacto: [
    { ods: 13, nombre: 'Acción por el clima',        horas: 580, color: '#3B82F6' },
    { ods: 15, nombre: 'Ecosistemas terrestres',     horas: 430, color: '#10B981' },
    { ods: 4,  nombre: 'Educación de calidad',       horas: 270, color: '#F59E0B' },
    { ods: 10, nombre: 'Reducción desigualdades',    horas: 140, color: '#8B5CF6' },
    { ods: 1,  nombre: 'Fin de la pobreza',          horas:  80, color: '#EC4899' },
  ],
  tiposActividad: [
    { tipo: 'Presencial', pct: 55, color: '#0F6E56' },
    { tipo: 'Virtual',    pct: 30, color: '#34C491' },
    { tipo: 'Donación',   pct: 15, color: '#A7D4C4' },
  ],
  topEmpleados: [
    { nombre: 'Martina Rossi',    iniciales: 'MR', horas: 24, coins: 1240, campanas: 3 },
    { nombre: 'Lucas Pereyra',    iniciales: 'LP', horas: 20, coins: 980,  campanas: 2 },
    { nombre: 'Sofía Méndez',     iniciales: 'SM', horas: 18, coins: 860,  campanas: 2 },
    { nombre: 'Tomás Ruiz',       iniciales: 'TR', horas: 16, coins: 720,  campanas: 2 },
    { nombre: 'Valentina García', iniciales: 'VG', horas: 12, coins: 580,  campanas: 1 },
  ],
}

// helper
export const getOng = (id) => ongs.find((o) => o.id === id)
export const getCampana = (id) => campanas.find((c) => c.id === id)
