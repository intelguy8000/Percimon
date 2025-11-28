'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui';
import { Citrus, Send, Sparkles } from 'lucide-react';
import { useState } from 'react';

export default function LimonPage() {
  const [message, setMessage] = useState('');

  const suggestedQuestions = [
    '¿Cuál fue la tienda con mejores ventas este mes?',
    '¿Qué producto es el más vendido en El Tesoro?',
    'Compara las ventas de esta semana vs la anterior',
    '¿Cuántas transacciones hubo ayer?',
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Chat area */}
      <Card className="flex-1 flex flex-col">
        {/* Empty state */}
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="w-24 h-24 bg-gradient-to-br from-[#FDCB6E] to-[#00B894] rounded-full flex items-center justify-center mb-6 shadow-lg"
          >
            <Citrus size={48} className="text-white" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl font-bold text-[#2D3436] mb-2"
          >
            Hola, soy Limón
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-[#636E72] max-w-md mb-8"
          >
            Tu asistente inteligente para analizar datos de Percimon.
            Pregúntame sobre ventas, tendencias, comparativas y más.
          </motion.p>

          {/* Suggested questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl"
          >
            {suggestedQuestions.map((question, index) => (
              <motion.button
                key={question}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setMessage(question)}
                className="flex items-center gap-3 p-4 bg-[#F8FFFE] border border-gray-200 rounded-xl text-left text-sm text-[#2D3436] hover:border-[#00B894] transition-colors"
              >
                <Sparkles size={16} className="text-[#FDCB6E] flex-shrink-0" />
                <span>{question}</span>
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Input area */}
        <div className="border-t border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Escribe tu pregunta..."
              className="flex-1 px-4 py-3 bg-[#F8FFFE] border border-gray-200 rounded-xl text-[#2D3436] placeholder:text-[#B2BEC3] focus:outline-none focus:border-[#00B894] focus:ring-2 focus:ring-[#00B894]/20"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-[#00B894] text-white rounded-xl hover:bg-[#00A085] transition-colors"
            >
              <Send size={20} />
            </motion.button>
          </div>
          <p className="text-xs text-[#B2BEC3] mt-2 text-center">
            Limón está en desarrollo. Próximamente respuestas inteligentes basadas en tus datos.
          </p>
        </div>
      </Card>
    </div>
  );
}
