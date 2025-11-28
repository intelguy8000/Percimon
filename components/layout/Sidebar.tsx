'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Citrus,
  TrendingUp,
  DollarSign,
  Settings,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/limon', label: 'Limón', icon: Citrus },
  { href: '/predicciones', label: 'Predicciones', icon: TrendingUp },
  { href: '/pyg', label: 'P&G', icon: DollarSign },
  { href: '/configuracion', label: 'Configuración', icon: Settings },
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
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/20 z-30"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -250 }}
        animate={{ x: isMobileOpen ? 0 : -250 }}
        className={`
          fixed lg:static inset-y-0 left-0 z-40
          w-[250px] bg-white border-r border-gray-100
          flex flex-col
          lg:translate-x-0 transition-transform
        `}
        style={{ x: undefined }}
      >
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: 0 }}
          className="lg:block"
        >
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

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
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
                      {isActive && (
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
            <div className="bg-[#F8FFFE] rounded-xl p-4">
              <p className="text-xs text-[#636E72] mb-1">Powered by</p>
              <p className="text-sm font-semibold text-[#2D3436]">Alma Analytics</p>
            </div>
          </div>
        </motion.div>
      </motion.aside>
    </>
  );
}
