/* ================================================
   DATOS CENTRALIZADOS — Constructora El Progreso
   Modifica aquí para actualizar todo el sitio
   ================================================ */

export const empresa = {
  nombre: 'Constructora El Progreso',
  eslogan: 'Construyendo el futuro, un proyecto a la vez',
  direccion: 'Av. Principal #456, Cali, Colombia',
  telefono: '+57 2 123 4567',
  email: 'info@constructoraelprogreso.com',
  anio: 2024,
};

export const navLinks = [
  { label: 'Inicio',    href: '#inicio' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'En Venta',  href: '#venta' },
  { label: 'Contacto',  href: '#contacto' },
];

export const proyectos = [
  {
    id: 1,
    nombre: 'Edificio Central',
    descripcion: 'Torre de oficinas de 25 pisos en el corazón del centro de la ciudad, con diseño sostenible y certificación LEED.',
    imagen: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80',
    alt: 'Edificio de oficinas moderno de cristal y acero en el centro de Cali',
  },
  {
    id: 2,
    nombre: 'Conjunto Residencial',
    descripcion: 'Complejo de apartamentos con amplias zonas verdes, gimnasio, piscina y todas las amenidades para una vida cómoda.',
    imagen: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80',
    alt: 'Conjunto residencial moderno con jardines y zonas comunes en Cali',
  },
  {
    id: 3,
    nombre: 'Centro Comercial',
    descripcion: 'Moderno centro comercial con más de 100 locales comerciales, cine, restaurantes y amplio parqueadero.',
    imagen: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
    alt: 'Interior moderno de un centro comercial con locales y amplios pasillos',
  },
];

/* Precio almacenado como número (USD) y formateado en la vista. */
export const propiedadesEnVenta = [
  {
    id: 1,
    proyecto: 'Edificio Central',
    ubicacion: 'Centro, Cali',
    precio: 1000000,
    estado: 'disponible',
  },
  {
    id: 2,
    proyecto: 'Conjunto Residencial',
    ubicacion: 'Norte, Cali',
    precio: 800000,
    estado: 'disponible',
  },
  {
    id: 3,
    proyecto: 'Centro Comercial',
    ubicacion: 'Sur, Cali',
    precio: 2500000,
    estado: 'vendido',
  },
];

export const opcionesProyecto = [
  { value: '',          label: 'Seleccione un proyecto...' },
  { value: 'edificio',  label: 'Edificio Central' },
  { value: 'conjunto',  label: 'Conjunto Residencial' },
  { value: 'centro',    label: 'Centro Comercial' },
];
