import type { ImageMetadata } from 'astro';
import expocafeImg from '../assets/expocafe-rubio.jpg';
import mercafacilImg from '../assets/mercafacil-bodegon.jpg';
import empaqueImg from '../assets/concafe-empaque-popular.jpg';
import datosCafeImg from '../assets/datos-sobre-el-cafe.jpg';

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
    id: 'clasico',
    name: 'Concafé Clásico',
    roast: 'Tueste tradicional',
    intensity: 4,
    notes: 'Aroma familiar, cuerpo redondo y sabor balanceado',
    description:
      'Nuestro empaque icónico de rayas azules y blancas que ha acompañado las mañanas tachirenses por más de 40 años.',
    image: empaqueImg,
    imageAlt: 'Empaque clásico de rayas azules y blancas de Café Concafé en presentación oficial',
  },
  {
    id: 'gourmet',
    name: 'Concafé Gourmet',
    roast: 'Tueste medio-claro',
    intensity: 3,
    notes: 'Notas limpias, dulzor andino y acidez brillante',
    description:
      'Granos de altura del Táchira en nuestra línea Gourmet de empaque azul, ideal para disfrutar métodos filtrados.',
    image: expocafeImg,
    imageAlt: 'Líneas Concafé Gourmet y Clásico exhibidas en Expocafé Rubio, Estado Táchira',
  },
  {
    id: 'intenso',
    name: 'Concafé Intenso',
    roast: 'Tueste oscuro',
    intensity: 5,
    notes: 'Cacao profundo, crema densa y carácter firme',
    description:
      'Tueste pronunciado para quienes prefieren una taza con mayor cuerpo, aroma persistente y extracción vigorosa.',
    image: datosCafeImg,
    imageAlt: 'Taza de café negro humeante junto a granos tostados de Café Concafé',
  },
  {
    id: 'premium',
    name: 'Concafé Premium',
    roast: 'Tueste medio',
    intensity: 4,
    notes: 'Caramelo suave, nuez tostada y equilibrio en taza',
    description:
      'Selección especial pensada para compartir en casa o en encuentros cafeteros, presente en los principales anaqueles de la región.',
    image: mercafacilImg,
    imageAlt: 'Presentación de productos Café Concafé en degustación comercial',
  },
];
