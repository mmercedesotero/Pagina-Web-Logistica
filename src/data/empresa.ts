// DATOS DE EJEMPLO: reemplazar por la información real del cliente.
// Todo el contenido de la web sale de este archivo.

export const empresa = {
  nombre: 'Logística Federal',
  anioFundacion: 1998,
  telefono: '+54 11 4776-5624',
  whatsapp: '5491147765624', // formato internacional, sin + ni espacios
  whatsappTexto: 'Hola, quisiera consultar por un servicio logístico.',
  email: 'contacto@logisticafederal.example',
  direccion: 'Av. Ejemplo 1234, Buenos Aires, Argentina',
  horario: 'Lunes a viernes de 8 a 18 h',
  redes: {
    instagram: '#',
    linkedin: '#',
  },
};

export const nav = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nuestra historia', href: '#historia' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Flota y cobertura', href: '#flota' },
  { label: 'Trayectoria', href: '#trayectoria' },
  { label: 'Empleo', href: '#empleo' },
];

export const hero = {
  titulo: 'Soluciones logísticas con historia y trayectoria',
  texto:
    'Más de 25 años conectando el país. Almacenamiento inteligente, distribución nacional y gestión de flotas con control en tiempo real.',
};

export const stats = [
  { valor: '+25', unidad: 'años', detalle: 'De trayectoria nacional' },
  { valor: '14,5 M', unidad: 'km', detalle: 'Recorridos en ruta' },
  { valor: '+150', unidad: 'unidades', detalle: 'Flota propia monitoreada' },
  { valor: '99,4', unidad: '%', detalle: 'Cumplimiento en entregas' },
];

export const historia = {
  titulo: 'Nuestra historia y evolución',
  texto:
    'Desde 1998 comenzamos como una empresa familiar con dos camiones. Hoy somos un operador logístico integral con cobertura federal y tecnología de punta. Crecer junto a la producción argentina es nuestro mayor orgullo.',
  pie: '25 años de evolución constante',
};

export const hitos = [
  { anio: '1998', titulo: 'Inicios', texto: 'Nace la empresa con dos camiones y un depósito alquilado.' },
  { anio: '2006', titulo: 'Expansión', texto: 'Se abren las primeras rutas a todo el interior del país.' },
  { anio: '2015', titulo: 'Centros logísticos', texto: 'Inauguración de depósitos propios en puntos estratégicos.' },
  { anio: 'Hoy', titulo: 'Líder en distribución', texto: 'Flota monitoreada en tiempo real y cobertura en 24 provincias.' },
];

export const servicios = [
  {
    icono: 'warehouse',
    titulo: 'Almacenamiento y depósito',
    texto: 'Depósitos nacionales y control de stock en línea.',
  },
  {
    icono: 'truck',
    titulo: 'Transporte y distribución federal',
    texto: 'Flota propia de corta, media y larga distancia.',
  },
  {
    icono: 'box',
    titulo: 'Logística integral para empresas',
    texto: 'Tercerización punta a punta, cross-docking y última milla.',
  },
];

export const flota = [
  { tipo: 'Utilitarios', cantidad: 40, detalle: 'Reparto urbano y última milla' },
  { tipo: 'Camiones medianos', cantidad: 55, detalle: 'Distribución regional' },
  { tipo: 'Semirremolques', cantidad: 45, detalle: 'Larga distancia' },
  { tipo: 'Refrigerados', cantidad: 10, detalle: 'Cadena de frío' },
];

export const empleo = {
  titulo: 'Trabajá con nosotros',
  texto:
    'Somos un equipo de más de 300 personas y seguimos creciendo. Si querés formar parte de una empresa con historia, dejanos tu postulación.',
  beneficios: [
    'Estabilidad y crecimiento dentro de la empresa',
    'Capacitación continua',
    'Obra social y ART',
    'Buen clima de trabajo',
  ],
  // Poner la lista vacía [] si no hay búsquedas abiertas
  puestos: [
    { titulo: 'Chofer de larga distancia', lugar: 'Buenos Aires', tipo: 'Tiempo completo' },
    { titulo: 'Operario/a de depósito', lugar: 'Buenos Aires', tipo: 'Tiempo completo' },
    { titulo: 'Administrativo/a logístico/a', lugar: 'Córdoba', tipo: 'Tiempo completo' },
  ],
};

export const cobertura = [
  { zona: 'AMBA', tiempo: '24 h' },
  { zona: 'Centro (Córdoba, Santa Fe)', tiempo: '24–48 h' },
  { zona: 'Cuyo', tiempo: '48–72 h' },
  { zona: 'NOA y NEA', tiempo: '48–72 h' },
  { zona: 'Patagonia', tiempo: '72–96 h' },
];
