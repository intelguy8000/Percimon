import { Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'helado-yogurt',
    name: 'Helado de Yogurt',
    color: '#00B894',
    icon: 'IceCream',
  },
  {
    id: 'helado-almendras',
    name: 'Helado de Almendras',
    color: '#FDCB6E',
    icon: 'Nut',
  },
  {
    id: 'helado-sin-azucar',
    name: 'Helado Sin Azúcar',
    color: '#00CEC9',
    icon: 'Leaf',
  },
  {
    id: 'yogurt-griego',
    name: 'Yogurt Griego',
    color: '#74B9FF',
    icon: 'Cup',
  },
  {
    id: 'mixo',
    name: 'Mixo',
    color: '#A29BFE',
    icon: 'Blend',
  },
  {
    id: 'paletas',
    name: 'Paletas Artesanales',
    color: '#E17055',
    icon: 'Popsicle',
  },
  {
    id: 'linea-origen',
    name: 'Línea Origen',
    color: '#00A085',
    icon: 'Star',
  },
  {
    id: 'bebidas-adiciones',
    name: 'Bebidas y Adiciones',
    color: '#636E72',
    icon: 'Coffee',
  },
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find((cat) => cat.id === id);
}
