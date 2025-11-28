'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui';
import { Settings, Store, Users, Bell, Database, Shield } from 'lucide-react';

export default function ConfiguracionPage() {
  const settingsGroups = [
    {
      icon: Store,
      title: 'Tiendas',
      description: 'Gestiona tus puntos de venta y sus configuraciones',
      color: '#00B894',
    },
    {
      icon: Users,
      title: 'Usuarios',
      description: 'Administra empleados, roles y permisos de acceso',
      color: '#00CEC9',
    },
    {
      icon: Bell,
      title: 'Notificaciones',
      description: 'Configura alertas y notificaciones automáticas',
      color: '#FDCB6E',
    },
    {
      icon: Database,
      title: 'Integraciones',
      description: 'Conecta con POS, contabilidad y otras herramientas',
      color: '#74B9FF',
    },
    {
      icon: Shield,
      title: 'Seguridad',
      description: 'Configura autenticación y políticas de acceso',
      color: '#A29BFE',
    },
    {
      icon: Settings,
      title: 'General',
      description: 'Preferencias generales del sistema',
      color: '#636E72',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Settings grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {settingsGroups.map((group, index) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover className="cursor-pointer">
              <div className="flex items-start gap-4">
                <div
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: `${group.color}15` }}
                >
                  <group.icon size={24} style={{ color: group.color }} />
                </div>
                <div>
                  <h3 className="font-bold text-[#2D3436] mb-1">
                    {group.title}
                  </h3>
                  <p className="text-sm text-[#636E72]">
                    {group.description}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Info card */}
      <Card>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <motion.div
            animate={{
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="w-16 h-16 bg-[#636E72]/10 rounded-full flex items-center justify-center mb-4"
          >
            <Settings size={32} className="text-[#636E72]" />
          </motion.div>
          <h3 className="text-xl font-bold text-[#2D3436] mb-2">
            Configuración - En construcción
          </h3>
          <p className="text-[#636E72] max-w-md">
            Próximamente podrás personalizar cada aspecto de tu dashboard
            y gestionar integraciones con tus sistemas existentes.
          </p>
        </div>
      </Card>
    </div>
  );
}
