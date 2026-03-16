export interface Benefit {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const benefits: Benefit[] = [
  {
    id: '1',
    icon: 'user-group',
    title: 'Atención Personalizada',
    description: 'Te asignamos un asesor de viajes dedicado que te acompañará en todo momento, desde la planificación hasta tu regreso.'
  },
  {
    id: '2',
    icon: 'currency-euro',
    title: 'Mejores Precios Garantizados',
    description: 'Gracias a nuestras alianzas con proveedores globales, te ofreciendo los mejores precios del mercado sin comprometer la calidad.'
  },
  {
    id: '3',
    icon: 'map',
    title: 'Guías Locales Experientes',
    description: 'Contamos con guías locales en cada destino que conocen los secretos mejor guardados y te mostrarán la verdadera esencia de cada lugar.'
  },
  {
    id: '4',
    icon: 'phone',
    title: 'Soporte 24/7',
    description: 'Estás atendido en cualquier momento y lugar. Nuestro equipo de emergencias está disponible las 24 horas del día, los 7 días de la semana.'
  }
];
