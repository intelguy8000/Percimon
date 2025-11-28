import { Employee } from '@/types';

export const employees: Employee[] = [
  // Laureles
  {
    id: 'emp-001',
    name: 'Mariana López',
    storeId: 'laureles',
    role: 'admin',
    isActive: true,
  },
  {
    id: 'emp-002',
    name: 'Sofía Cardona',
    storeId: 'laureles',
    role: 'employee',
    isActive: true,
  },
  {
    id: 'emp-003',
    name: 'Camila Herrera',
    storeId: 'laureles',
    role: 'employee',
    isActive: true,
  },
  // El Tesoro
  {
    id: 'emp-004',
    name: 'Carolina Mejía',
    storeId: 'tesoro',
    role: 'admin',
    isActive: true,
  },
  {
    id: 'emp-005',
    name: 'Valentina Gómez',
    storeId: 'tesoro',
    role: 'employee',
    isActive: true,
  },
  {
    id: 'emp-006',
    name: 'Daniela Restrepo',
    storeId: 'tesoro',
    role: 'employee',
    isActive: true,
  },
  // Viva Envigado
  {
    id: 'emp-007',
    name: 'Juliana Ospina',
    storeId: 'viva-envigado',
    role: 'admin',
    isActive: true,
  },
  {
    id: 'emp-008',
    name: 'Sara Londoño',
    storeId: 'viva-envigado',
    role: 'employee',
    isActive: true,
  },
  {
    id: 'emp-009',
    name: 'Natalia Ruiz',
    storeId: 'viva-envigado',
    role: 'employee',
    isActive: true,
  },
  // Origen Santillana
  {
    id: 'emp-010',
    name: 'Andrea Muñoz',
    storeId: 'santillana',
    role: 'admin',
    isActive: true,
  },
  {
    id: 'emp-011',
    name: 'Laura Vélez',
    storeId: 'santillana',
    role: 'employee',
    isActive: true,
  },
  {
    id: 'emp-012',
    name: 'Isabella Ríos',
    storeId: 'santillana',
    role: 'employee',
    isActive: true,
  },
  // Parque La 93
  {
    id: 'emp-013',
    name: 'Alejandra Torres',
    storeId: 'parque-93',
    role: 'admin',
    isActive: true,
  },
  {
    id: 'emp-014',
    name: 'Paula Martínez',
    storeId: 'parque-93',
    role: 'employee',
    isActive: true,
  },
  {
    id: 'emp-015',
    name: 'Ana María Castro',
    storeId: 'parque-93',
    role: 'employee',
    isActive: true,
  },
];

export function getEmployeesByStore(storeId: string): Employee[] {
  return employees.filter((emp) => emp.storeId === storeId);
}

export function getAdminByStore(storeId: string): Employee | undefined {
  return employees.find((emp) => emp.storeId === storeId && emp.role === 'admin');
}
