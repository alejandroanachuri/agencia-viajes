export interface Testimonial {
  id: string;
  name: string;
  comment: string;
  destination: string;
  photoUrl?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'María García',
    comment: 'Una experiencia inolvidable. El equipo de la agencia se encargó de cada detalle. Viajamos a París y fue simplemente mágico. ¡Definitivamente volveremos a confiar en ellos para nuestro próximo destino!',
    destination: 'París',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80'
  },
  {
    id: '2',
    name: 'Carlos Rodríguez',
    comment: 'Excelente atención desde el primer momento. Nos ayudaron a planificar nuestro viaje a Japón y todo salió perfecto. Los guías locales fueron muy profesionales y conocedores.',
    destination: 'Japón',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80'
  },
  {
    id: '3',
    name: 'Ana Martínez',
    comment: 'Nuestra luna de miel en Bali fue soñada. La agencia supo entender exactamente lo que buscábamos y nos sorprendió gratamente en cada momento. ¡Totalmente recomendados!',
    destination: 'Bali',
    photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80'
  }
];
