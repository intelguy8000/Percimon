'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Play, RotateCcw, Pause, ChevronLeft } from 'lucide-react';
import { useState, useRef, useEffect, useCallback } from 'react';

// Agent definitions
interface Agent {
  id: string;
  name: string;
  emoji: string;
  color: string;
  role: string;
}

const agents: Record<string, Agent> = {
  limon: { id: 'limon', name: 'Limón', emoji: '🍋', color: '#00B894', role: 'Asistente Principal' },
  naranja: { id: 'naranja', name: 'Naranja', emoji: '🍊', color: '#F39C12', role: 'Finanzas' },
  uva: { id: 'uva', name: 'Uva', emoji: '🍇', color: '#9B59B6', role: 'Predicciones' },
  fresa: { id: 'fresa', name: 'Fresa', emoji: '🍓', color: '#E74C3C', role: 'Operaciones' },
  kiwi: { id: 'kiwi', name: 'Kiwi', emoji: '🥝', color: '#27AE60', role: 'Marketing' },
  user: { id: 'user', name: 'Usuario', emoji: '👤', color: '#00B894', role: '' },
};

// Message types
interface ScenarioMessage {
  agent: string;
  content: string;
  isSystem?: boolean;
  joiningAgents?: string[];
}

interface Scenario {
  id: string;
  title: string;
  description: string;
  icon: string;
  messages: ScenarioMessage[];
}

// Scenario 1: CEO returns from vacation
const scenario1: Scenario = {
  id: 'ceo-vacation',
  title: 'El CEO vuelve de vacaciones',
  description: 'Rafael Estrada (CEO) regresa después de 2 semanas de vacaciones y quiere saber cómo va todo.',
  icon: '🏖️',
  messages: [
    { agent: 'limon', content: '¡Rafael! ¡Qué gusto verte de vuelta! 🍋 ¿Cómo estuvo el descanso?' },
    { agent: 'user', content: 'Muy bien Limón, necesitaba desconectar. Ya estoy listo, ponme al día con todo.' },
    { agent: 'limon', content: `¡Claro que sí! Te doy el resumen ejecutivo de las últimas 2 semanas:

📊 **Resumen General:**
💰 Ventas: $142M (+5% vs mismo período año pasado)
🏆 Mejor punto: Parque 93 con $38M
⚠️ Atención: Envigado tuvo 3 días flojos por lluvias
📈 vs Presupuesto: 92% (recuperable)

👥 **Novedades del equipo:**
- Mariana (Envigado) regresó de incapacidad ✅
- Nueva vendedora en Laureles: Isabella, va excelente
- Carolina cumplió 3 años en El Tesoro 🎂

🔧 **Operaciones:**
- Se reparó el congelador de Santillana
- Nuevo proveedor de frutas (mejor precio)

En resumen: Todo bajo control, sin incendios 🔥` },
    { agent: 'user', content: 'Bien, bien. ¿Pero cómo está la rentabilidad? Vi un correo de contabilidad sobre márgenes...' },
    { agent: 'limon', content: 'Ahh sí, hay un tema ahí. Deja invito a Naranja que es la experta en finanzas...' },
    { agent: 'system', content: '', isSystem: true, joiningAgents: ['naranja'] },
    { agent: 'naranja', content: `¡Hola Rafael, bienvenido! 📊

Te explico: el margen consolidado está en 21.1%, que está bien. PERO hay un punto que me preocupa:

⚠️ **Santillana bajó de 28% a 25%**

¿La razón? El arriendo subió 8% en la renovación de octubre y no compensamos con más ventas.

📉 Impacto: ~$2.8M menos de utilidad mensual

💡 **Mis recomendaciones:**
1. Renegociar el arriendo en enero (hay cláusula)
2. O lanzar campaña local para subir tráfico 15%

Los otros puntos están saludables, especialmente El Tesoro con 34% de margen 💪` },
    { agent: 'user', content: 'Entendido. ¿Y cómo se viene diciembre? ¿Vamos a poder recuperar?' },
    { agent: 'limon', content: 'Esa pregunta es perfecta para Uva, ella tiene los modelos predictivos...' },
    { agent: 'system', content: '', isSystem: true, joiningAgents: ['uva'] },
    { agent: 'uva', content: `¡Rafael! Tengo buenas noticias 🔮

El modelo proyecta para Diciembre:

💰 **Venta total:** $695.3M
📈 Eso es +54% vs noviembre
🎯 Confianza del modelo: 96%

**Por tienda:**
- El Tesoro: $165M
- Parque 93: $152M
- Laureles: $138M
- Viva Envigado: $125M
- Santillana: $115M

🎄 **Semana pico:** 22-28 dic (~$200M)

Los factores: temporada navideña + vacaciones escolares + historial de 3 años que confirma el patrón.` },
    { agent: 'user', content: 'Wow, eso es mucho. ¿Estamos preparados operativamente?' },
    { agent: 'limon', content: 'Buena pregunta. Fresa, ¿puedes darnos el status operativo?' },
    { agent: 'system', content: '', isSystem: true, joiningAgents: ['fresa'] },
    { agent: 'fresa', content: `¡Hola Rafael! Te doy el status 🔧

✅ Equipos: Todos funcionando, mantenimiento al día
✅ Personal: Contratamos 3 refuerzos para temporada

⚠️ **ALERTA IMPORTANTE:**
El año pasado se agotaron conos y paletas el 24 dic.

📦 **Mi recomendación:**
- Pedir 50% más inventario de conos
- Pedir 40% más de paletas
- Reforzar turnos del 20-31 dic

Ya le pasé el pedido a Daniela (Dir. Operaciones) para aprobación.` },
    { agent: 'user', content: 'Perfecto. Última pregunta: ¿cómo nos ve la competencia?' },
    { agent: 'limon', content: 'Kiwi tiene ese análisis...' },
    { agent: 'system', content: '', isSystem: true, joiningAgents: ['kiwi'] },
    { agent: 'kiwi', content: `¡Rafael! Tengo el análisis de mercado 📱

🔍 **Competencia:**
- Yoguen Früz abrió 2 puntos nuevos en Medellín
- Cosechas sigue fuerte en batidos pero no en helados
- Crepes & Waffles lanzó línea de postres helados

💪 **Nuestra posición:**
- Seguimos líderes en yogurt helado premium
- El Helado de Almendras nos diferencia (vegano)
- La Línea Origen nos abre nuevo mercado

🚀 **Oportunidad que estoy viendo:**
Delivery es solo 8% de ventas pero creció 45%. Sugiero alianza con Rappi para enero.

📱 Redes sociales: +12K seguidores este mes, el post del Yogurt Griego tuvo 15K likes.` },
    { agent: 'limon', content: `Bueno Rafael, ese es el panorama completo 🍋

**En resumen:**
✅ Ventas estables y creciendo
⚠️ Ojo con Santillana (márgenes)
🚀 Diciembre viene muy fuerte
💪 Operaciones preparadas
📈 Mercado a nuestro favor

¿Necesitas algo más o vemos algo específico?` },
    { agent: 'user', content: 'No Limón, excelente equipo. Gracias a todos, hablamos luego.' },
    { agent: 'limon', content: `¡Para eso estamos! Que tengas excelente día 🍋

PD: Mañana te mando el reporte semanal automático 📊` },
  ],
};

// Scenario 2: Visit to El Tesoro
const scenario2: Scenario = {
  id: 'visit-tesoro',
  title: 'Visita sorpresa a El Tesoro',
  description: 'Manuela (Directora Financiera) va de camino a hacer una visita a El Tesoro.',
  icon: '🏪',
  messages: [
    { agent: 'user', content: 'Limón, voy llegando a El Tesoro. Ponme al día rápido.' },
    { agent: 'limon', content: '¡Manuela! Perfecto, te preparo el briefing express. Deja llamo a Fresa para lo operativo...' },
    { agent: 'system', content: '', isSystem: true, joiningAgents: ['fresa'] },
    { agent: 'fresa', content: `¡Manuela! Te doy el contexto de El Tesoro 🏪

👤 **Administradora:** Carolina Mejía
   → 3 años con nosotros
   → Excelente desempeño, candidata a promoción
   → Hoy está de cumplemes (3 años en la empresa) 🎂

👥 **Equipo hoy:** Carolina, Valentina, Daniela
   → Valentina lleva la mejor venta: $1.8M
   → Equipo completo, sin novedades

📊 Venta del día: $4.2M (hasta las 2pm)
📈 +8% vs ayer
🎫 Ticket promedio: $23,500

✅ Equipos funcionando perfecto
✅ Inventario al 85%` },
    { agent: 'user', content: '¿Cómo van vs el presupuesto del mes?' },
    { agent: 'limon', content: 'Esa es para Naranja...' },
    { agent: 'system', content: '', isSystem: true, joiningAgents: ['naranja'] },
    { agent: 'naranja', content: `¡Manuela! El Tesoro va excelente 📊

📈 **vs Presupuesto Noviembre:**
- Meta: $98M
- Actual: $82M (al día 27)
- Proyección cierre: $102M
- Status: 104% ✅🎯

💰 **Margen del punto:** 34%
→ Es el MEJOR de los 5 puntos
→ 6 puntos arriba del promedio

💡 **Razón del éxito:**
- Ubicación premium = ticket alto
- Carolina maneja muy bien los costos
- Buen mix de productos (mucho Yogurt Griego)

Este punto es nuestra estrella financiera ⭐` },
    { agent: 'user', content: 'Perfecto. ¿Qué producto está vendiendo más hoy?' },
    { agent: 'limon', content: 'Kiwi tiene esos datos comerciales...' },
    { agent: 'system', content: '', isSystem: true, joiningAgents: ['kiwi'] },
    { agent: 'kiwi', content: `¡Hola Manuela! Los datos de hoy en El Tesoro 🍦

🏆 **Top 5 productos del día:**
1. Yogurt Griego → 45 uds ($486K) 🔥
2. Mixo Tradicional → 38 uds ($836K)
3. Helado de Yogurt → 52 uds ($520K)
4. Helado de Almendras → 28 uds ($356K)
5. Bowl Origen → 15 uds ($525K)

📱 Dato curioso: El Yogurt Griego está volando por un post de Instagram de ayer (12K likes).

💡 **Sugerencia para tu visita:**
Podrías felicitar al equipo y mencionar que queremos impulsar el Helado de Almendras esta semana.` },
    { agent: 'user', content: 'Buena idea. ¿Algo que deba revisar cuando esté allá?' },
    { agent: 'fresa', content: `Te sugiero:

✅ Revisar la vitrina de paletas (reorganizarla)
✅ Felicitar a Carolina por sus 3 años 🎂
✅ Preguntarle a Valentina su técnica de venta

⚠️ **Pequeño pendiente:**
La luz del baño de clientes parpadea, ya está reportado pero podrías confirmar.` },
    { agent: 'limon', content: `Y Manuela, un tip personal 🍋

Carolina es muy dedicada pero algo tímida para pedir cosas. Si le preguntas si necesita algo para su equipo, probablemente tenga ideas.

¡Éxito en la visita! Nos cuentas cómo te fue 💪` },
    { agent: 'user', content: 'Gracias equipo, ya estoy entrando.' },
    { agent: 'limon', content: '¡Dale! Cualquier cosa nos escribes 🍋' },
  ],
};

// Scenario 3: Board meeting prep
const scenario3: Scenario = {
  id: 'board-meeting',
  title: 'Preparación para Junta Directiva',
  description: 'Daniela (Dir. Operaciones) tiene junta mañana y necesita preparar su presentación con datos.',
  icon: '📊',
  messages: [
    { agent: 'user', content: 'Limón, mañana tengo junta directiva y necesito preparar mi presentación. ¿Me ayudas?' },
    { agent: 'limon', content: '¡Claro Daniela! 🍋 Vamos a armar tu presentación con todo el equipo. ¿Qué temas necesitas cubrir?' },
    { agent: 'user', content: 'Necesito: resumen de ventas, proyección diciembre, status operativo, y algo de finanzas porque siempre preguntan márgenes.' },
    { agent: 'limon', content: 'Perfecto. Voy a traer a todo el equipo para que cada uno te dé sus datos clave.' },
    { agent: 'system', content: '', isSystem: true, joiningAgents: ['naranja', 'uva', 'fresa', 'kiwi'] },
    { agent: 'limon', content: `Empiezo yo con el resumen ejecutivo:

📊 **NOVIEMBRE 2025 - RESUMEN**
━━━━━━━━━━━━━━━━━━━━━━━━━━━
💰 Venta acumulada: $415.5M
📈 vs año anterior: +18.5%
📈 vs presupuesto: 105.1%
🎫 Ticket promedio: $21,246
📝 Facturas: 21,174` },
    { agent: 'naranja', content: `Mi turno - **FINANZAS** 💰

📊 **ESTADO DE RESULTADOS**
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Ventas: $456.8M (100%)
Costo de ventas: -$146.2M (32%)
━━━━━━━━━━━━━━━━━━━━━━━━━━━
**Utilidad Bruta:** $310.6M (68%) ✅

Gastos operativos: -$191.8M (42%)
━━━━━━━━━━━━━━━━━━━━━━━━━━━
**Utilidad Operacional:** $118.8M (26%)

Impuestos: -$22.6M
━━━━━━━━━━━━━━━━━━━━━━━━━━━
**UTILIDAD NETA: $96.2M (21.1%)** ✅

💡 Punto clave para junta: Margen neto 21% vs benchmark del sector 12-15%.` },
    { agent: 'uva', content: `Mi turno - **PREDICCIONES** 🔮

📊 **PROYECCIÓN DICIEMBRE**
━━━━━━━━━━━━━━━━━━━━━━━━━━━
💰 Venta proyectada: $695.3M
📈 Crecimiento vs Nov: +54%
🎯 Confianza modelo: 96%

📅 **Semanas clave:**
- Sem 1 (1-7 dic): $153M
- Sem 2 (8-14 dic): $164M
- Sem 3 (15-21 dic): $178M
- Sem 4 (22-28 dic): $200M 🔥 PICO

💡 El modelo tiene MAPE 2.8% (97.2% de precisión).` },
    { agent: 'fresa', content: `Mi turno - **OPERACIONES** 🔧

📊 **STATUS OPERATIVO**
━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ 5/5 puntos operando normal
✅ 0 incidentes críticos en nov
✅ Personal: 15 empleadas activas
✅ Rotación: 0% este mes

📦 **Preparación Diciembre:**
- +3 empleadas temporales contratadas
- Inventario +50% en conos pedido
- Mantenimiento preventivo completado

⚠️ Riesgo: Si demanda supera 15% proyección, podríamos tener colas. Plan B: delivery express.` },
    { agent: 'kiwi', content: `Mi turno - **MARKETING** 📱

📊 **MÉTRICAS DE MARCA**
━━━━━━━━━━━━━━━━━━━━━━━━━━━
📱 Instagram: 45.2K seguidores (+12K mes)
❤️ Engagement: 4.8%
⭐ Rating Rappi: 4.4/5

🏆 Producto estrella: Yogurt Griego (+35%)

🆚 **Competencia:**
- Yoguen Früz: 2 nuevos puntos (atentos)
- Seguimos líderes en yogurt premium

🚀 Oportunidad: Delivery 8% → propuesta alianza Rappi Q1.` },
    { agent: 'limon', content: `Daniela, con eso tienes TODO para la junta 📋

¿Quieres que te arme un documento resumen o una presentación con estos datos?` },
    { agent: 'user', content: 'Increíble equipo. Sí Limón, ¿puedes armarme un resumen ejecutivo de 1 página?' },
    { agent: 'limon', content: `¡Listo! Te lo preparo y te lo envío en 5 minutos al correo 📧

Tip para mañana: El dato del margen 21% vs benchmark 15% es muy potente. Úsalo al inicio 💪

¡Éxito en la junta! 🍋` },
  ],
};

const scenarios = [scenario1, scenario2, scenario3];

// Display message interface
interface DisplayMessage {
  id: string;
  agent: Agent;
  content: string;
  isSystem?: boolean;
  joiningAgents?: Agent[];
}

export default function LimonPage() {
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  const [displayMessages, setDisplayMessages] = useState<DisplayMessage[]>([]);
  const [activeAgents, setActiveAgents] = useState<string[]>(['limon']);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const playbackRef = useRef<NodeJS.Timeout | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [displayMessages, isTyping]);

  const playNextMessage = useCallback(() => {
    if (!selectedScenario || isPaused) return;

    if (currentMessageIndex >= selectedScenario.messages.length) {
      setIsPlaying(false);
      setIsComplete(true);
      setIsTyping(false);
      return;
    }

    const message = selectedScenario.messages[currentMessageIndex];

    if (message.isSystem && message.joiningAgents) {
      // Add system message for joining agents
      const joiningAgentObjects = message.joiningAgents.map((id) => agents[id]);
      const newActiveAgents = [...new Set([...activeAgents, ...message.joiningAgents])];
      setActiveAgents(newActiveAgents);

      const systemMessage: DisplayMessage = {
        id: `msg-${currentMessageIndex}`,
        agent: agents.limon,
        content: '',
        isSystem: true,
        joiningAgents: joiningAgentObjects,
      };

      setDisplayMessages((prev) => [...prev, systemMessage]);
      setCurrentMessageIndex((prev) => prev + 1);

      // Continue to next message after a short delay
      playbackRef.current = setTimeout(() => {
        playNextMessage();
      }, 1000);
    } else {
      // Show typing indicator
      setIsTyping(true);

      // Calculate delay based on message length
      const typingDelay = 1500 + Math.random() * 1000;

      playbackRef.current = setTimeout(() => {
        setIsTyping(false);

        const displayMsg: DisplayMessage = {
          id: `msg-${currentMessageIndex}`,
          agent: agents[message.agent],
          content: message.content,
        };

        setDisplayMessages((prev) => [...prev, displayMsg]);
        setCurrentMessageIndex((prev) => prev + 1);

        // Schedule next message
        playbackRef.current = setTimeout(() => {
          playNextMessage();
        }, 800);
      }, typingDelay);
    }
  }, [selectedScenario, currentMessageIndex, isPaused, activeAgents]);

  useEffect(() => {
    if (isPlaying && !isPaused && selectedScenario) {
      playNextMessage();
    }

    return () => {
      if (playbackRef.current) {
        clearTimeout(playbackRef.current);
      }
    };
  }, [isPlaying, isPaused, playNextMessage, selectedScenario]);

  const startScenario = (scenario: Scenario) => {
    setSelectedScenario(scenario);
    setDisplayMessages([]);
    setActiveAgents(['limon']);
    setCurrentMessageIndex(0);
    setIsComplete(false);
    setIsPlaying(true);
    setIsPaused(false);
  };

  const resetScenario = () => {
    if (playbackRef.current) {
      clearTimeout(playbackRef.current);
    }
    setDisplayMessages([]);
    setActiveAgents(['limon']);
    setCurrentMessageIndex(0);
    setIsComplete(false);
    setIsPlaying(true);
    setIsPaused(false);
    setIsTyping(false);
  };

  const togglePause = () => {
    if (isPaused) {
      setIsPaused(false);
      // Resume playback
      playNextMessage();
    } else {
      setIsPaused(true);
      if (playbackRef.current) {
        clearTimeout(playbackRef.current);
      }
    }
  };

  const goBack = () => {
    if (playbackRef.current) {
      clearTimeout(playbackRef.current);
    }
    setSelectedScenario(null);
    setDisplayMessages([]);
    setActiveAgents(['limon']);
    setCurrentMessageIndex(0);
    setIsComplete(false);
    setIsPlaying(false);
    setIsPaused(false);
    setIsTyping(false);
  };

  // Scenario selection view
  if (!selectedScenario) {
    return (
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[#FDCB6E] to-[#00B894] rounded-2xl p-8 text-white"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/20 rounded-xl">
              <span className="text-4xl">🍋</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold mb-2">Limón y su Equipo de Agentes</h1>
              <p className="text-white/90 max-w-2xl">
                Experimenta cómo Limón coordina con sus agentes especialistas para resolver consultas complejas del negocio.
                Cada agente tiene un rol específico: 🍊 Naranja (Finanzas), 🍇 Uva (Predicciones), 🍓 Fresa (Operaciones) y 🥝 Kiwi (Marketing).
              </p>
            </div>
          </div>
        </motion.div>

        {/* Scenario Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {scenarios.map((scenario, index) => (
            <motion.div
              key={scenario.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="text-4xl mb-4">{scenario.icon}</div>
                <h3 className="text-lg font-bold text-[#2D3436] mb-2">{scenario.title}</h3>
                <p className="text-sm text-[#636E72] mb-4">{scenario.description}</p>
                <div className="flex items-center gap-2 text-xs text-[#636E72] mb-4">
                  <span>{scenario.messages.length} mensajes</span>
                  <span>•</span>
                  <span>~{Math.ceil(scenario.messages.length * 2.5 / 60)} min</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => startScenario(scenario)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#00B894] text-white rounded-xl hover:bg-[#00A085] transition-colors"
                >
                  <Play size={18} />
                  <span>Ver escenario</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Agent Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
        >
          <h3 className="text-lg font-bold text-[#2D3436] mb-4">Conoce al equipo</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.values(agents).filter((a) => a.id !== 'user').map((agent) => (
              <div key={agent.id} className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${agent.color}20` }}
                >
                  <span className="text-xl">{agent.emoji}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#2D3436]">{agent.name}</p>
                  <p className="text-xs text-[#636E72]">{agent.role}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  // Chat playback view
  return (
    <div className="h-[calc(100vh-140px)] flex flex-col bg-gray-50 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={goBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft size={20} className="text-[#636E72]" />
            </button>
            <div>
              <h1 className="text-sm font-bold text-[#2D3436]">{selectedScenario.title}</h1>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#00B894] rounded-full animate-pulse"></span>
                <span className="text-xs text-[#636E72]">
                  {activeAgents.length} agente{activeAgents.length > 1 ? 's' : ''} activo{activeAgents.length > 1 ? 's' : ''}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {activeAgents.map((agentId) => (
              <motion.div
                key={agentId}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-8 h-8 rounded-full flex items-center justify-center -ml-2 first:ml-0 border-2 border-white"
                style={{ backgroundColor: `${agents[agentId].color}20` }}
              >
                <span className="text-sm">{agents[agentId].emoji}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {displayMessages.map((message) => {
            if (message.isSystem && message.joiningAgents) {
              return (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  className="flex items-center gap-3 py-2"
                >
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                  <div className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full">
                    {message.joiningAgents.map((agent) => (
                      <span key={agent.id} className="text-sm">{agent.emoji}</span>
                    ))}
                    <span className="text-xs text-[#636E72]">
                      {message.joiningAgents.map((a) => a.name).join(', ')} se {message.joiningAgents.length > 1 ? 'unieron' : 'unió'} a la conversación
                    </span>
                  </div>
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                </motion.div>
              );
            }

            const isUser = message.agent.id === 'user';

            return (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`flex gap-3 max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  {!isUser && (
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm"
                      style={{ backgroundColor: `${message.agent.color}20` }}
                    >
                      <span className="text-sm">{message.agent.emoji}</span>
                    </div>
                  )}
                  <div>
                    {!isUser && (
                      <p className="text-xs font-medium mb-1" style={{ color: message.agent.color }}>
                        {message.agent.name}
                      </p>
                    )}
                    <div
                      className={`px-4 py-3 rounded-2xl ${
                        isUser
                          ? 'bg-[#00B894] text-white rounded-br-md'
                          : 'bg-white text-[#2D3436] rounded-bl-md shadow-sm'
                      }`}
                      style={!isUser ? { borderLeft: `3px solid ${message.agent.color}` } : {}}
                    >
                      <div
                        className="text-sm whitespace-pre-wrap"
                        dangerouslySetInnerHTML={{
                          __html: message.content
                            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                            .replace(/\n/g, '<br />'),
                        }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Typing indicator */}
        {isTyping && !isComplete && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#FDCB6E] to-[#F6E05E] rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
                <span className="text-sm">🍋</span>
              </div>
              <div className="bg-white border-l-3 border-[#00B894] px-4 py-3 rounded-2xl rounded-bl-md shadow-sm">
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

        {/* End of scenario */}
        {isComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center py-4"
          >
            <div className="flex items-center gap-2 px-4 py-2 bg-[#00B894]/10 rounded-full">
              <Sparkles size={16} className="text-[#00B894]" />
              <span className="text-sm text-[#00B894] font-medium">Fin del escenario</span>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Controls */}
      <div className="bg-white border-t border-gray-100 p-4">
        <div className="flex items-center justify-center gap-3">
          {!isComplete ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={togglePause}
              className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-[#2D3436] rounded-xl hover:bg-gray-200 transition-colors"
            >
              {isPaused ? <Play size={18} /> : <Pause size={18} />}
              <span>{isPaused ? 'Continuar' : 'Pausar'}</span>
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetScenario}
              className="flex items-center gap-2 px-6 py-3 bg-[#00B894] text-white rounded-xl hover:bg-[#00A085] transition-colors"
            >
              <RotateCcw size={18} />
              <span>Reiniciar</span>
            </motion.button>
          )}
        </div>
        <p className="text-xs text-[#B2BEC3] mt-2 text-center">
          {isComplete
            ? 'El escenario ha terminado. Puedes reiniciar o volver a elegir otro.'
            : `Mensaje ${Math.min(currentMessageIndex + 1, selectedScenario.messages.length)} de ${selectedScenario.messages.length}`}
        </p>
      </div>
    </div>
  );
}
