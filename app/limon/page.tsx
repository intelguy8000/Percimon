'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

// Conversation responses based on intent detection
const responses: { triggers: string[]; response: string }[] = [
  {
    triggers: ['llegando a el tesoro', 'voy a el tesoro', 'camino a el tesoro', 'el tesoro'],
    response: `¡Vas a El Tesoro! 🏪

👤 **Administradora:** Carolina Mejía (3 años con nosotros)
📊 **Venta de hoy:** $4.2M (+8% vs ayer)
🎫 **Ticket promedio:** $23,500
📈 Van al 82% del presupuesto mensual

El equipo hoy: Carolina, Valentina y Daniela. Valentina lleva la mejor venta del día con $1.8M.

💡 **Tip:** El Yogurt Griego está volando hoy, llevan 45 unidades. ¡Felicítalas!`,
  },
  {
    triggers: ['llegando a laureles', 'voy a laureles', 'camino a laureles', 'laureles'],
    response: `¡Vas a Laureles! 🏪

👤 **Administrador:** Miguel Ángel Rodríguez (2 años con nosotros)
📊 **Venta de hoy:** $3.8M (+5% vs ayer)
🎫 **Ticket promedio:** $21,200
📈 Van al 78% del presupuesto mensual

El equipo hoy: Miguel, Isabella y Sebastián. Isabella es nueva y está rindiendo muy bien.

💡 **Tip:** Los Mixos están siendo los más pedidos. ¡El combo de fresa-mango es el favorito!`,
  },
  {
    triggers: ['llegando a viva', 'voy a viva', 'camino a viva', 'envigado', 'viva envigado'],
    response: `¡Vas a Viva Envigado! 🏪

👤 **Administradora:** Mariana López (4 años con nosotros)
📊 **Venta de hoy:** $2.9M (-15% vs ayer) ⚠️
🎫 **Ticket promedio:** $19,800
📈 Van al 65% del presupuesto mensual

El equipo hoy: Mariana y Laura. Camila está incapacitada.

⚠️ **Atención:** Las ventas están abajo hoy. El centro comercial reportó menos tráfico por lluvias en la zona.

💡 **Tip:** Considera reforzar con personal mañana para recuperar.`,
  },
  {
    triggers: ['llegando a santillana', 'voy a santillana', 'camino a santillana', 'santillana'],
    response: `¡Vas a Santillana! 🏪

👤 **Administradora:** Andrea Gómez (1 año con nosotros)
📊 **Venta de hoy:** $2.1M (+3% vs ayer)
🎫 **Ticket promedio:** $18,500
📈 Van al 71% del presupuesto mensual

El equipo hoy: Andrea, Paula y Diana.

💡 **Tip:** El congelador nuevo está funcionando perfecto después de la reparación de la semana pasada.`,
  },
  {
    triggers: ['llegando a parque', 'voy a parque', 'camino a parque', 'parque 93', 'bogotá'],
    response: `¡Vas a Parque 93 en Bogotá! 🏪

👤 **Administrador:** Juan Pablo Torres (2 años con nosotros)
📊 **Venta de hoy:** $5.1M (+12% vs ayer) 🚀
🎫 **Ticket promedio:** $25,300
📈 Van al 89% del presupuesto mensual

El equipo hoy: Juan Pablo, Catalina, María y Andrés.

💡 **Tip:** ¡Excelente día! El tráfico del centro comercial está muy alto. La Línea Origen está vendiendo muy bien con el público fitness de la zona.`,
  },
  {
    triggers: ['ventas hoy', 'cómo vamos', 'resumen del día', 'cómo van', 'como vamos', 'como van'],
    response: `📊 **Resumen de hoy** (hasta las 2:30pm):

💰 **Venta total:** $18.7M (5 tiendas)
📈 +12% vs mismo día semana pasada
🏆 **Líder:** El Tesoro con $4.2M
⚠️ **Atención:** Viva Envigado está 15% abajo

🎫 847 facturas | Ticket promedio: $22,100

**Por tienda:**
- El Tesoro: $4.2M ✅
- Parque 93: $5.1M 🚀
- Laureles: $3.8M ✅
- Santillana: $2.1M ✅
- Viva Envigado: $2.9M ⚠️

¿Quieres que profundice en algún punto específico?`,
  },
  {
    triggers: ['por qué', 'qué pasa con', 'envigado abajo', 'problema', 'por que', 'que pasa'],
    response: `Analicé Viva Envigado y encontré 3 factores:

1️⃣ 🌧️ **Lluvia fuerte** desde las 2pm en la zona
2️⃣ 👥 **Solo 2 vendedoras** hoy (Camila está incapacitada)
3️⃣ 📉 El centro comercial reportó **20% menos tráfico**

📅 Históricamente, Envigado recupera los fines de semana.

💡 **Recomendación:**
- Mañana reforzar con 1 persona extra
- Activar promoción de "día lluvioso" en redes
- El helado de chocolate caliente funciona bien en clima frío

¿Quieres que revise opciones para reforzar mañana?`,
  },
  {
    triggers: ['predicción', 'proyección', 'próximo mes', 'diciembre', 'qué esperar', 'proximo mes', 'que esperar'],
    response: `🔮 **Predicción para Diciembre:**

El modelo proyecta **$695.3M** (+54% vs noviembre) con 96% de confianza.

📈 **Factores positivos:**
- Temporada navideña 🎄
- Vacaciones escolares
- Historial de los últimos 3 años

🎯 **Semana pico:** 22-28 dic (~$200M)

**Por tienda (proyección):**
- El Tesoro: $165M
- Parque 93: $152M
- Laureles: $138M
- Viva Envigado: $125M
- Santillana: $115M

⚠️ **Ojo:** Asegura inventario extra de conos y paletas, el año pasado se agotaron.

¿Quieres ver el desglose semanal?

💡 *Pronto tendré amigos especialistas: 🍊 Naranja (Finanzas), 🍇 Uva (Predicciones), 🍓 Fresa (Operaciones) y 🥝 Kiwi (Marketing) para ayudarte aún mejor.*`,
  },
  {
    triggers: ['lluvia', 'clima', 'temperatura', 'calor', 'frío', 'frio'],
    response: `🌡️ **Análisis de impacto del clima:**

La correlación clima-ventas es **+0.70**. Por cada 5°C más de temperatura, las ventas suben ~8%.

Esta semana ha llovido mucho y estamos **12% abajo** vs proyección.

📊 **Impacto por categoría:**
- Helado Yogurt: -18% ❄️
- Mixo: -12%
- Yogurt Griego: -4% ✅
- Línea Origen: +2% 🔥

💡 **Recomendación:** Impulsa en redes los productos para clima frío:
- Yogurt Griego (aguanta mejor)
- Línea Origen (ensaladas, bowls)
- Bebidas calientes

¿Quieres que prepare un post para redes?`,
  },
  {
    triggers: ['cómo ves el negocio', 'visión general', 'estado general', 'salud', 'como ves'],
    response: `🍋 **Mi visión del negocio:**

En una palabra: **SÓLIDO** 💪

📈 **Crecimiento:** +43.5% año vs año
💰 **Margen neto:** 21% (saludable)
👥 **Rotación baja** de personal
🏆 **Estrellas:** El Tesoro y Parque 93

⚠️ **En mi radar:**
- Santillana necesita más estrategia de marketing local
- Costos de insumos subiendo 12%
- Yoguen Früz abrió 2 puntos nuevos (competencia)

🚀 **Oportunidad grande:**
Delivery solo es 8% de ventas pero creció 45% este año. ¡Hay mucho potencial sin explotar!

**Calificación general:** 8.5/10 ⭐

¿Quieres profundizar en algún tema?`,
  },
  {
    triggers: ['volví', 'regresé', 'vacaciones', 'ponme al día', 'qué me perdí', 'que me perdi', 'regrese'],
    response: `¡Bienvenido de vuelta! 🍋

📋 **Resumen de las últimas 2 semanas:**

💰 **Ventas:** $142M (+5% vs mismo período año pasado)
🏆 **Mejor punto:** Parque 93 con $38M
⚠️ **Atención:** Envigado tuvo 3 días flojos por lluvias

👥 **Equipo:**
- Mariana (Envigado) regresó de incapacidad ✅
- Nueva vendedora en Laureles: Isabella, va muy bien 🌟
- Carolina cumplió 3 años en El Tesoro 🎂

🔧 **Operaciones:**
- Se reparó congelador de Santillana
- Nuevo proveedor de frutas (mejor precio)
- Todo funcionando normal

📊 **vs Presupuesto:** 92% (recuperable)

En resumen: **Todo bajo control, sin incendios** 🔥

¿Quieres revisar algo específico o vemos el dashboard?`,
  },
  {
    triggers: ['mejor punto', 'mejor tienda', 'cuál vende más', 'cual vende mas', 'top tienda'],
    response: `🏆 **Ranking de tiendas (este mes):**

1. **Parque 93** - $89.2M (🥇 Líder)
   - Ticket más alto: $25,300
   - Crecimiento: +18% vs año pasado

2. **El Tesoro** - $82.5M
   - Equipo más estable
   - Mejor en Yogurt Griego

3. **Laureles** - $71.3M
   - Nueva vendedora rindiendo bien
   - Fuerte en Mixos

4. **Viva Envigado** - $58.7M
   - Afectado por lluvias
   - Potencial de recuperación

5. **Santillana** - $52.1M
   - Necesita más tráfico
   - Oportunidad en marketing local

💡 **Insight:** Parque 93 tiene el ticket promedio más alto porque la zona tiene mayor poder adquisitivo.

¿Quieres ver el detalle de alguna tienda?`,
  },
  {
    triggers: ['resumen del mes', 'mes actual', 'noviembre', 'cómo va el mes', 'como va el mes'],
    response: `📊 **Resumen de Noviembre** (hasta hoy):

💰 **Venta acumulada:** $353.8M
🎯 **Presupuesto:** $385M
📈 **Cumplimiento:** 92%

**Por tienda:**
| Tienda | Venta | vs Meta |
|--------|-------|---------|
| Parque 93 | $89.2M | 96% ✅ |
| El Tesoro | $82.5M | 94% ✅ |
| Laureles | $71.3M | 91% |
| Viva Envigado | $58.7M | 85% ⚠️ |
| Santillana | $52.1M | 83% ⚠️ |

📈 **vs Noviembre 2024:** +18.5%

🎫 **Facturas:** 15,847
💳 **Ticket promedio:** $22,340

**Top productos:**
1. Helado Yogurt Natural - $98M
2. Mixo Fresa-Mango - $67M
3. Yogurt Griego - $45M

¿Quieres que analice algo específico?`,
  },
];

const welcomeMessage: Message = {
  id: 'welcome',
  role: 'assistant',
  content: `¡Hola! 🍋 Soy **Limón**, tu asistente inteligente de Percimon.

Conozco todo sobre tus tiendas, ventas, equipo y tendencias. Puedo ayudarte con:

- 📊 Resúmenes de ventas y KPIs
- 🏪 Información de puntos de venta
- 👥 Análisis de tu equipo
- 🔮 Proyecciones y predicciones
- 💡 Recomendaciones para el negocio

¿En qué te puedo ayudar hoy?`,
  timestamp: new Date(),
};

const defaultResponse = `Hmm, déjame pensar... 🤔

No estoy 100% seguro de lo que necesitas. ¿Podrías ser más específico?

Puedo ayudarte con:
- 📊 Ventas y KPIs de cualquier tienda
- 👥 Información del equipo
- 🔮 Predicciones y tendencias
- 🌡️ Análisis de factores externos

O prueba preguntarme algo como: "¿Cómo van las ventas hoy?" o "Voy llegando a Laureles"`;

const suggestedQuestions = [
  '¿Cómo van las ventas hoy?',
  'Voy llegando a El Tesoro',
  'Dame el resumen del mes',
  '¿Cuál es el mejor punto?',
];

function detectIntent(message: string): string {
  const lowerMessage = message.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  for (const { triggers, response } of responses) {
    for (const trigger of triggers) {
      const normalizedTrigger = trigger.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      if (lowerMessage.includes(normalizedTrigger)) {
        return response;
      }
    }
  }

  return defaultResponse;
}

export default function LimonPage() {
  const [messages, setMessages] = useState<Message[]>([welcomeMessage]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate typing delay
    await new Promise((resolve) => setTimeout(resolve, 1500 + Math.random() * 1000));

    const response = detectIntent(userMessage.content);

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: response,
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, assistantMessage]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestionClick = (question: string) => {
    setInput(question);
    inputRef.current?.focus();
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col bg-gray-50 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-[#FDCB6E] to-[#F6E05E] rounded-full flex items-center justify-center shadow-md">
            <span className="text-2xl">🍋</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#2D3436]">Limón</h1>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#00B894] rounded-full animate-pulse"></span>
              <span className="text-sm text-[#636E72]">En línea</span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`flex gap-3 max-w-[85%] ${
                  message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="w-8 h-8 bg-gradient-to-br from-[#FDCB6E] to-[#F6E05E] rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
                    <span className="text-sm">🍋</span>
                  </div>
                )}
                <div
                  className={`px-4 py-3 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-[#00B894] text-white rounded-br-md'
                      : 'bg-white border border-[#00B894]/20 text-[#2D3436] rounded-bl-md shadow-sm'
                  }`}
                >
                  <div
                    className={`text-sm whitespace-pre-wrap ${
                      message.role === 'assistant' ? 'prose prose-sm max-w-none' : ''
                    }`}
                    dangerouslySetInnerHTML={{
                      __html: message.content
                        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                        .replace(/\n/g, '<br />'),
                    }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#FDCB6E] to-[#F6E05E] rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
                <span className="text-sm">🍋</span>
              </div>
              <div className="bg-white border border-[#00B894]/20 px-4 py-3 rounded-2xl rounded-bl-md shadow-sm">
                <div className="flex gap-1">
                  <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                    className="w-2 h-2 bg-[#00B894] rounded-full"
                  />
                  <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                    className="w-2 h-2 bg-[#00B894] rounded-full"
                  />
                  <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                    className="w-2 h-2 bg-[#00B894] rounded-full"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Suggested questions (only show after welcome message if no other messages) */}
        {messages.length === 1 && !isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-2 justify-center mt-4"
          >
            {suggestedQuestions.map((question) => (
              <button
                key={question}
                onClick={() => handleSuggestionClick(question)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-[#2D3436] hover:border-[#00B894] hover:bg-[#00B894]/5 transition-colors"
              >
                <Sparkles size={14} className="text-[#FDCB6E]" />
                {question}
              </button>
            ))}
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-gray-100 p-4">
        <div className="flex items-center gap-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Escribe tu pregunta a Limón..."
            disabled={isTyping}
            className="flex-1 px-4 py-3 bg-[#F8FFFE] border border-gray-200 rounded-xl text-[#2D3436] placeholder:text-[#B2BEC3] focus:outline-none focus:border-[#00B894] focus:ring-2 focus:ring-[#00B894]/20 disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="p-3 bg-[#00B894] text-white rounded-xl hover:bg-[#00A085] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={20} />
          </motion.button>
        </div>
        <p className="text-xs text-[#B2BEC3] mt-2 text-center">
          Limón conoce todo sobre Percimon. Pregúntale lo que quieras.
        </p>
      </div>
    </div>
  );
}
