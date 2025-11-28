'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Citrus,
  TrendingUp,
  DollarSign,
  Settings,
  Menu,
  X,
  Rocket,
} from 'lucide-react';
import { useState } from 'react';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/limon', label: 'Limón', icon: Citrus },
  { href: '/predicciones', label: 'Predicciones', icon: TrendingUp },
  { href: '/pyg', label: 'P&G', icon: DollarSign },
  { href: '/configuracion', label: 'Configuración', icon: Settings },
  { href: '/implementacion', label: '✨ Implementación', icon: Rocket, badge: 'Propuesta' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md border border-gray-100"
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/20 z-30"
            onClick={() => setIsMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.aside
            initial={{ x: -250 }}
            animate={{ x: 0 }}
            exit={{ x: -250 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="lg:hidden fixed inset-y-0 left-0 z-40 w-[250px] bg-white border-r border-gray-100 flex flex-col"
          >
            <SidebarContent pathname={pathname} onItemClick={() => setIsMobileOpen(false)} />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-[250px] bg-white border-r border-gray-100 flex-col flex-shrink-0">
        <SidebarContent pathname={pathname} />
      </aside>
    </>
  );
}

function SidebarContent({
  pathname,
  onItemClick
}: {
  pathname: string;
  onItemClick?: () => void;
}) {
  return (
    <>
      {/* Logo */}
      <div className="h-20 flex items-center justify-center border-b border-gray-50 px-6">
        <img
          src="https://www.percimon.com/wp-content/themes/percimon/images/logo-percimon.svg?v=2"
          alt="Percimon"
          className="h-12 w-auto"
        />
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            const badge = 'badge' in item ? item.badge : null;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onItemClick}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-xl
                    transition-all duration-200 group
                    ${isActive
                      ? 'bg-[#00B894]/10 text-[#00B894]'
                      : 'text-[#636E72] hover:bg-gray-50 hover:text-[#2D3436]'
                    }
                  `}
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon
                      size={20}
                      className={isActive ? 'text-[#00B894]' : 'text-[#B2BEC3] group-hover:text-[#636E72]'}
                    />
                  </motion.div>
                  <span className="font-medium">{item.label}</span>
                  {badge && (
                    <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-[#00B894]/10 text-[#00B894] font-medium">
                      {badge}
                    </span>
                  )}
                  {isActive && !badge && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="ml-auto w-1.5 h-1.5 rounded-full bg-[#00B894]"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-50">
        <a
          href="https://www.loopera.co/"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-[#F8FFFE] rounded-xl p-4 hover:bg-[#00B894]/5 transition-colors"
        >
          <p className="text-xs text-[#636E72] mb-1">Powered by</p>
          <p className="text-sm font-semibold text-[#00B894]">Loopera</p>
        </a>
      </div>
    </>
  );
}
