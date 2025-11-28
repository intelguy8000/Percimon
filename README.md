# Percimon Analytics Dashboard

Dashboard de analítica empresarial para Percimon, cadena colombiana de helados de yogurt saludable con 22 tiendas.

**URL en producción:** https://percimon-loop-ai.vercel.app

## Stack Tecnológico

- **Framework:** Next.js 16 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Gráficos:** Recharts
- **Animaciones:** Framer Motion
- **Iconos:** Lucide React
- **Deploy:** Vercel

## Estructura del Proyecto

```
percimon-dashboard/
├── app/
│   ├── layout.tsx           # Layout principal con sidebar
│   ├── page.tsx             # Redirect a /dashboard
│   ├── dashboard/
│   │   └── page.tsx         # Dashboard principal con 5 tabs
│   ├── limon/
│   │   └── page.tsx         # Asistente IA conversacional
│   ├── predicciones/
│   │   └── page.tsx         # Predicciones de demanda
│   ├── pyg/
│   │   └── page.tsx         # Estado de Pérdidas y Ganancias
│   ├── configuracion/
│   │   └── page.tsx         # Configuración de tiendas
│   └── implementacion/
│       └── page.tsx         # Roadmap de implementación
├── components/
│   ├── ui/                  # Componentes base (Card, Button, etc.)
│   ├── layout/
│   │   └── Sidebar.tsx      # Navegación lateral
│   └── dashboard/           # Componentes de visualización
│       ├── KPICard.tsx
│       ├── SalesLineChart.tsx
│       ├── HourlyBarChart.tsx
│       ├── CategoryTable.tsx
│       ├── EmployeeRanking.tsx
│       ├── YearComparisonChart.tsx
│       ├── MonthComparisonChart.tsx
│       ├── WeeklyPatternChart.tsx
│       ├── SalesHeatmap.tsx
│       └── TemperatureChart.tsx
├── contexts/
│   └── FilterContext.tsx    # Estado global de filtros
├── data/
│   └── mockData.ts          # Datos de demostración
└── lib/
    └── utils.ts             # Utilidades compartidas
```

## Páginas

### Dashboard (`/dashboard`)
Dashboard principal organizado en 5 tabs:
- **Resumen:** KPIs principales y gráficos resumen
- **Ventas:** Análisis detallado de ventas por hora y categoría
- **Comparativo:** Comparación año vs año, mes vs mes, patrón semanal
- **Análisis:** Mapa de calor de ventas y correlación con temperatura
- **Equipo:** Ranking de empleados y métricas por persona

### Limón (`/limon`)
Asistente IA conversacional estilo ChatGPT para consultas de negocio.

### Predicciones (`/predicciones`)
Sistema de predicción de demanda con modelo de IA.

### P&G (`/pyg`)
Estado de Pérdidas y Ganancias estructurado con:
- Secciones: Ingresos, Costo de Ventas, Gastos Operativos, Impuestos
- Subtotales: Utilidad Bruta, Utilidad Operacional
- Total: Utilidad Neta destacada

### Configuración (`/configuracion`)
Gestión de tiendas y parámetros del sistema.

### Implementación (`/implementacion`)
Roadmap de implementación en 4 fases:
1. **Piloto** (Sem 1-4): Integración POS, Dashboard MVP
2. **Experimentación** (Sem 5-8): Modelo predictivo, Limón básico
3. **Refinamiento** (Sem 9-12): Sub-agentes, versión móvil
4. **Producción** (Sem 13-16): Rollout 22 tiendas

## Colores de Marca

```css
--percimon-green: #00B894
--percimon-teal: #00CEC9
--text-dark: #2D3436
--text-gray: #636E72
--text-light: #B2BEC3
```

## Desarrollo Local

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Build de producción
npm run build

# Deploy a Vercel
vercel --prod
```

## Variables de Entorno

No se requieren variables de entorno para este demo. Los datos son mock.

## Deploy

El proyecto está configurado para deploy automático en Vercel:
- **Producción:** https://percimon-loop-ai.vercel.app
- **Alias personalizado:** Configurado mediante `vercel alias`

## Contacto

Desarrollado por **Loopera** - https://www.loopera.co

---

*"Transformamos datos en decisiones inteligentes"*
