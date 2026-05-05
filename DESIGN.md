# Portfolio Design System: [Tu Nombre]

Este documento define los tokens de diseño y reglas para el sitio personal. 
Soporta temas light y dark.

## 1. Paleta de Colores

### Light Mode (Default)
- **Background:** `#FFFFFF`
- **Surface:** `#F4F4F4`
- **Text (Primary):** `#1A1A1A`
- **Text (Secondary):** `#555555`
- **Accent:** `#0070F3` (Azul moderno)
- **Border:** `#E0E0E0`

### Dark Mode
- **Background:** `#101010`
- **Surface:** `#1A1A1A`
- **Text (Primary):** `#FFFFFF`
- **Text (Secondary):** `#A0A0A0`
- **Accent:** `#0070F3`
- **Border:** `#333333`

## 2. Tipografía
- **Font Family:** 'Inter', sans-serif (o System UI)
- **Headings:** Bold, 700
- **Body:** Regular, 400
- **Scale:** Modular (1.25)
  - H1: 2.5rem
  - H2: 2rem
  - Body: 1rem
  - Small: 0.875rem

## 3. Espaciado y Layout
- **Layout:** Contenedor máximo `1200px`, centrado.
- **Spacing Scale (Base 8px):**
  - XS: 4px
  - S: 8px
  - M: 16px
  - L: 32px
  - XL: 64px
- **Border Radius:** `8px` (Small), `12px` (Medium)

## 4. Componentes y Estilos

### Tarjetas de Proyecto (Project Cards)
- **Background:** Surface
- **Border:** 1px solid Border
- **Hover:** Elevación sutil (`box-shadow: 0 4px 12px rgba(0,0,0,0.1)`)
- **Padding:** 24px

### Navegación
- **Estilo:** Glassmorphism (`backdrop-filter: blur(10px)`)
- **Posición:** Sticky top

## 5. Reglas de IA
- Mantener diseño minimalista y profesional.
- Usar transiciones suaves (`transition: all 0.3s ease`) al cambiar de tema.
- Priorizar la tipografía para destacar el rol.
