export interface Destination {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  imageUrl: string;
  imageAlt: string;
  slug: string;
}

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'París',
    description: 'La Ciudad de la Luz te espera con sus icónicos monumentos, gastronomía refinada y romanticismo sin igual.',
    price: 1299,
    currency: 'EUR',
    imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
    imageAlt: 'Torre Eiffel y París de noche',
    slug: 'paris'
  },
  {
    id: '2',
    name: 'Roma',
    description: 'Explora la Ciudad Eterna con su historia milenaria, arte renacentista y deliciosa cocina italiana.',
    price: 1099,
    currency: 'EUR',
    imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80',
    imageAlt: 'Coliseo Romano al atardecer',
    slug: 'roma'
  },
  {
    id: '3',
    name: 'Bali',
    description: 'Descubre el paraíso tropical con sus templos ancestrales, arrozales verdes y playas vírgenes.',
    price: 1499,
    currency: 'EUR',
    imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    imageAlt: 'Templos de Bali al amanecer',
    slug: 'bali'
  },
  {
    id: '4',
    name: 'Patagonia',
    description: 'Vive la aventura en el fin del mundo con glaciares imponentes, montañas majestuos y fauna única.',
    price: 1899,
    currency: 'EUR',
    imageUrl: 'https://images.unsplash.com/photo-1531761535209-180857e963b9?w=800&q=80',
    imageAlt: 'Glaciar Perito Moreno en Patagonia',
    slug: 'patagonia'
  },
  {
    id: '5',
    name: 'Japón',
    description: 'Sumérgete en la fusión única de tradición y modernidad, desde templos antiguos hasta ciudades futuristas.',
    price: 1699,
    currency: 'EUR',
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
    imageAlt: 'Monte Fuji y cerezos en flor',
    slug: 'japon'
  }
];
