import { Store } from '@/types';

export const stores: Store[] = [
  {
    id: 'laureles',
    name: 'Pércimon Laureles',
    shortName: 'Laureles',
    city: 'Medellín',
    address: 'Cra 76 # 33-20, Laureles',
    isActive: true,
  },
  {
    id: 'tesoro',
    name: 'Pércimon C.C. El Tesoro',
    shortName: 'El Tesoro',
    city: 'Medellín',
    address: 'C.C. El Tesoro, Local 2145',
    isActive: true,
  },
  {
    id: 'viva-envigado',
    name: 'Pércimon C.C. Viva Envigado',
    shortName: 'Viva Envigado',
    city: 'Envigado',
    address: 'C.C. Viva Envigado, Local 1032',
    isActive: true,
  },
  {
    id: 'santillana',
    name: 'Pércimon Origen Santillana',
    shortName: 'Santillana',
    city: 'Medellín',
    address: 'Cra 43A # 1-50, El Poblado',
    isActive: true,
  },
  {
    id: 'parque-93',
    name: 'Pércimon Parque La 93',
    shortName: 'Parque La 93',
    city: 'Bogotá',
    address: 'Cra 13 # 93A-23',
    isActive: true,
  },
];

export function getStoreById(id: string): Store | undefined {
  return stores.find((store) => store.id === id);
}

export function getStoresByCity(city: string): Store[] {
  return stores.filter((store) => store.city === city);
}
