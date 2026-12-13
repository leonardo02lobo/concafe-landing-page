import type { ImageMetadata } from 'astro';
import gourmetImg from '../assets/coffee-gourmet.jpg';
import premiumImg from '../assets/coffee-premium.jpg';
import intensoImg from '../assets/coffee-intenso.jpg';
import endulzadoImg from '../assets/coffee-endulzado.jpg';

export interface CoffeeLine {
  id: string;
  name: string;
  roast: string;
  intensity: number;
  notes: string;
  description: string;
  image: ImageMetadata;
  imageAlt: string;
}

export const coffeeLines: CoffeeLine[] = [
  {
    id: 'gourmet',
    name: 'Concafé Gourmet',
    roast: 'Tueste medio-claro',
    intensity: 3,
    notes: 'Cítricos suaves, caramelo y miel andina',
    description:
      'Selección de granos lavados de altura del Táchira, pensada para métodos de filtrado que resaltan su aroma limpio y acidez brillante.',
    image: gourmetImg,
    imageAlt: 'Jarra de café filtrado Concafé Gourmet junto a granos tostados sobre piedra clara',
  },
  {
    id: 'premium',
    name: 'Concafé Premium',
    roast: 'Tueste medio',
    intensity: 4,
    notes: 'Cacao tostado, nuez y cuerpo equilibrado',
    description:
      'Nuestro clásico de todos los días: balance perfecto entre dulzor natural y cuerpo redondo para disfrutar solo o con leche.',
    image: premiumImg,
    imageAlt: 'Taza de café Concafé Premium con cuchara de latón y café recién molido sobre madera',
  },
  {
    id: 'intenso',
    name: 'Concafé Intenso',
    roast: 'Tueste oscuro',
    intensity: 5,
    notes: 'Chocolate amargo, especias y crema densa',
    description:
      'Tueste profundo para paladares que buscan carácter firme, aroma persistente y una extracción con cuerpo en espresso o greca.',
    image: intensoImg,
    imageAlt: 'Taza demitasse de espresso Concafé Intenso rodeada de granos de tueste oscuro',
  },
  {
    id: 'endulzado',
    name: 'Concafé Endulzado',
    roast: 'Tueste tradicional',
    intensity: 3,
    notes: 'Caña dulce, tostado suave y calidez de hogar',
    description:
      'Inspirado en el cafecito venezolano de la mañana: listo para preparar una taza reconfortante con dulzor tradicional.',
    image: endulzadoImg,
    imageAlt: 'Cafecito tradicional Concafé Endulzado junto a papelón y granos tostados',
  },
];
