# Tejada Web — Spec de diseño

**Fecha:** 2026-06-17
**Proyecto:** `tejada-web`
**Tipo:** Landing page de campaña (frontend estático, una sola página)

---

## 1. Objetivo

Construir el sitio web de campaña de **Dr. Alberto Tejada — candidato a la Alcaldía de Lima 2026**, fiel al diseño existente en Adobe XD, sobre el scaffold React 19 + Vite + TypeScript ya iniciado.

- **Mensaje central:** "¡MUÉVETE LIMA!" · marca **DR. TEJADA** · lema **"¡Volvamos a la acción!"**
- **Fuente de verdad del diseño:** Adobe XD `https://xd.adobe.com/view/af8990ad-c0e9-47ef-b8a7-33cd82373397-fada/` (+ `/specs/`).
- **Naturaleza del diseño:** una sola landing desktop de **1920×8241px**. Las "3 pantallas" del prototipo son estados de interacción (landing completo, slider de Trayectoria, panorámica Plaza de Armas), **no** hay artboard mobile → el responsive se deriva.
- **Referencias locales:** `design-ref/desktop-full.png`, `design-ref/desktop-part-1..7.png`, `design-ref/trayectoria-interaccion.png`, `design-ref/plaza-de-armas-lima.png`.

## 2. Alcance y decisiones

| Decisión | Resolución |
|---|---|
| **Contenido / copy** | Transcribir el copy real del XD; marcar `TODO` donde hay lorem ipsum (algunas descripciones de Propuestas y notas). |
| **Formulario "Quiero sumarme"** | Stub frontend: maqueta + validación de cliente, **sin** backend. El destino del envío se conecta después. |
| **Agenda / Artículos** | Tarjetas estáticas. **Sin** páginas de detalle (los "Leer nota completa" quedan inertes / `href="#"` por ahora). |
| **Fotos** | Extraer las imágenes embebidas del XD en la mayor resolución disponible (modo specs / CDN). Reemplazables luego por las originales de la sesión. |

**Fuera de alcance (v1):** backend/API, CMS, páginas de detalle de notas, i18n, analítica, autenticación, deploy/infra (se define aparte).

## 3. Sistema de diseño

Extraído del modo `/specs/` de Adobe XD.

### Colores (tokens)
| Token | Hex | Uso |
|---|---|---|
| `--color-primary` | `#C51F25` | Rojo de marca (acentos, botones, badges). Variante `#C61E22`. |
| `--color-ink` | `#2E3135` | Texto principal sobre claro. |
| `--color-ink-strong` | `#222326` / `#1B1F28` | Titulares oscuros, fondos dark. |
| `--color-bg` | `#FFFFFF` | Fondo base. |
| `--color-bg-muted` | `#F3F5F7` | Fondo de secciones claras alternas. |
| `--color-accent` | `#7DBDEB` | Celeste de acento (uso puntual). |
| `--color-slate` | `#454A50` | Texto secundario. |
| `--color-muted` | `#777777` / `#B4BDC7` | Texto terciario / sobre dark. |

### Tipografía
- **Display / titulares:** **Montserrat** — pesos Medium, SemiBold, Bold, ExtraBold, **Black Italic**. Tamaños grandes (hero ~90px Black Italic; títulos de sección ~70–85px ExtraBold). Mayúsculas frecuentes.
- **Cuerpo:** **Source Sans 3** — Regular / Bold (16–20px).
- Provisión: Google Fonts o self-hosted (`@fontsource`). Definir escala con `clamp()` para responsive.

### Tokens adicionales
- Escala de espaciado (4/8px base), radios (cards ~12–16px, botones ~8px), sombras suaves para cards, ancho de contenedor (~1200–1280px centrado dentro del lienzo de 1920).

## 4. Arquitectura técnica

Single-page app, sin router (todo en `App.tsx` componiendo secciones). Mobile-first responsive.

```
src/
  styles/
    tokens.css        # variables CSS: colores, tipografía, espaciado, radios
    globals.css       # reset + base + fuentes
  components/          # primitivos reutilizables
    Button.tsx        # variantes: primary (rojo), dark, ghost
    Section.tsx       # wrapper con padding + variante de fondo (claro/muted/dark)
    Container.tsx     # ancho máximo + centrado
    Eyebrow.tsx       # label pequeño en mayúsculas (rojo)
  data/                # contenido estructurado (separa copy de markup)
    legado.ts
    trayectoria.ts    # 8 hitos
    propuestas.ts     # 5 propuestas
    articulos.ts      # tarjetas de agenda
  sections/            # ya existentes, se completan
    Header/ Hero/ Aprendizajes/ Legado/ Trayectoria/
    Propuestas/ MiAgenda/ Formulario/ Footer/
  assets/              # fotos extraídas del XD + íconos
```

**Principios:** contenido en `data/*` (no hardcodeado en JSX), cada sección consume tokens, componentes chicos y enfocados, sin librerías de UI pesadas (CSS propio + quizá un helper de animación liviano).

## 5. Especificación por sección

> Orden de la landing. El copy listado es el real del XD; lo no legible/placeholder se marca `TODO`.

### 5.1 Header (`Header`)
- Sticky, fondo blanco; se compacta al scrollear.
- Logo **DR. TEJADA** (badge rojo, izquierda).
- Nav: **Sobre mí · Legado · Trayectoria · Propuestas · Artículos** (scroll suave a anclas).
- Mobile: menú hamburguesa.

### 5.2 Hero (`Hero`) — `#hero`
- Fondo: panorámica **Plaza de Armas de Lima**; retrato de Tejada (traje azul, señalando) recortado a la izquierda.
- H1: **¡MUÉVETE LIMA!** (Montserrat Black Italic, blanco).
- Badge rojo: **DR. TEJADA**. Lema script: **¡Volvamos a la acción!**
- CTAs: **CONOCE MIS PROPUESTAS** (oscuro) · **SÚMATE A LA ACCIÓN** (claro).
- Botón **WhatsApp** flotante (fijo, esquina inferior derecha; visible en todo el sitio).

### 5.3 Sobre mí / Aprendizajes (`Aprendizajes`) — `#sobre-mi`
- Eyebrow: **UNA VIDA DE APRENDIZAJES**.
- H2: **Aprendí en muchas canchas** ("muchas canchas" en rojo).
- Foto (casual). 3 bullets con check:
  1. En el fútbol, en la medicina y en las calles de mi distrito.
  2. Mi padre me enseñó el valor de las reglas, la justicia y el servicio.
  3. Desde ahí nace mi compromiso: trabajar por una Lima más ordenada, más segura y más humana.
- CTA rojo: **CONOCE AQUÍ**.

### 5.4 Legado (`Legado`) — `#legado`
- Sección de fondo oscuro. H2: **Legado**.
- Sub: "Cada identidad aporta una manera única de mirar la ciudad. Juntas forman un enfoque integral para gobernar Lima."
- 3 cards (icono + título + texto):
  - **Árbitro** — "Su trayectoria como árbitro FIFA evidencia capacidad de liderazgo, justicia y toma de decisiones en contextos complejos."
  - **Médico** — "Su experiencia como médico urólogo refleja vocación de servicio y compromiso con el bienestar de las familias."
  - **Gestor** — "Su tiempo como alcalde y exministro demuestra capacidad de gestión y resultados comprobados."

### 5.5 Trayectoria (`Trayectoria`) — `#trayectoria`
- H2: **Trayectoria**. Sub: "Cada capítulo es una decisión, una responsabilidad, una lección."
- **Timeline interactiva** (slider con prev/next): al seleccionar un hito muestra foto + período + cargo + descripción.
- 8 hitos:
  1. **1981–2000 — Médico Urólogo** — "Inicié mi carrera médica en el Hospital de la Fuerza Aérea del Perú, donde consolidé mi vocación por la salud, el cuidado y el servicio."
  2. **1993–1998 — Árbitro FIFA** — `TODO descripción`
  3. **2003–2006 — Alcalde de San Borja** — `TODO`
  4. **2006–Actualidad — Director Médico de Andromed** — `TODO`
  5. **2007–2010 — Alcalde de San Borja** — `TODO`
  6. **2011–2012 — Ministro de Salud** — `TODO`
  7. **2019–2022 — Alcalde de San Borja** — `TODO`
  8. **2026 — Candidato a Lima** — `TODO`
- Mobile: timeline scroll horizontal o stack vertical.

### 5.6 Propuestas (`Propuestas`) — `#propuestas`
- Sección de fondo oscuro. H2: **Propuestas**.
- **Accordion** de 5 (numeradas, una abierta a la vez); foto de apoyo al costado:
  - **01 · Salud** — "Acerquemos la salud al vecino." — body `TODO`
  - **02 · Deporte** — "Espacio de prevención, integración y desarrollo humano." — body `TODO`
  - **03 · Áreas verdes** — "Lima merece respirar mejor y ser más vivible para sus vecinos." — body `TODO`
  - **04 · Tecnología** — "Lima inteligente: datos y herramientas digitales para mejorar la ciudad." — body `TODO`
  - **05 · Seguridad** — "Lima necesita recuperar la tranquilidad con autoridad, orden y prevención." — body `TODO`

### 5.7 Agenda Metropolitana / Artículos (`MiAgenda`) — `#articulos`
- Eyebrow: **Agenda** (rojo). H2: **Metropolitana**.
- Grid de notas (1 destacada + 3): cada tarjeta = imagen + categoría + título + "Leer nota completa" (inerte en v1).
  - Destacada: **"Lima posible: un plan para los próximos mil días"**
  - **SEGURIDAD** — "Seguridad metropolitana: del patrullaje al dato."
  - **ESPACIO PÚBLICO** — "Más verde: un nuevo cinturón urbano."
  - **SALUD** — "Atención primaria como puerta de entrada a la ciudad."

### 5.8 Banda CTA
- Fondo gris. **MUÉVETE LIMA** + lema **¡Volvamos a la acción!** (puede ser parte del wrapper del Formulario).

### 5.9 Formulario (`Formulario`) — `#formulario`
- Foto de Tejada (gesto de bienvenida) + formulario "Quiero sumarme".
- Campos (confirmar set exacto — `TODO`): **Nombres, Apellidos, Correo, Celular, Distrito, Mensaje (opcional)**.
- Botón: **QUIERO SUMARME**. Validación de cliente; envío stub (sin backend).

### 5.10 Footer (`Footer`)
- Fondo oscuro. Logo **DR. TEJADA**, enlaces de navegación, redes **@albertotejada** (Instagram, Facebook) y un **QR** (caja roja). `TODO`: URLs reales de redes y destino del QR.

## 6. Interacciones y animación
- Scroll suave a anclas desde el nav.
- Header sticky que se compacta.
- Slider de Trayectoria; accordion de Propuestas.
- Scroll-reveal sutil (fade/slide) por sección.
- Botón WhatsApp flotante persistente.

## 7. Responsive
Mobile-first; breakpoints aprox. 480 / 768 / 1024 / 1280. Grids (Legado, Propuestas, Agenda) colapsan a 1 columna; nav → hamburguesa; titulares con `clamp()`; hero reordena foto/texto en columna.

## 8. Assets
- Extraer del XD: retrato hero, panorámica Plaza de Armas, foto casual (Aprendizajes), fotos de Trayectoria, foto Propuestas, foto Formulario, íconos de Legado, logo, QR.
- Optimizar (WebP + dimensiones razonables) en `src/assets/` o `public/`.

## 9. Pendientes abiertos (`TODO`)
- Descripciones de Propuestas (body) y de los hitos 2–8 de Trayectoria.
- Contenido real de las 4 notas de Agenda.
- Set exacto de campos del Formulario + destino del envío.
- URLs de redes (@albertotejada) y destino del QR.
- Fuente/calidad final de fotos (XD vs. originales de la sesión).
- Dominio y deploy (fuera de v1).

## 10. Criterios de aceptación
- Las 9 secciones implementadas y fieles al XD en desktop (≥1280px).
- Responsive funcional en mobile/tablet sin romper layout.
- Tokens de diseño centralizados; copy en `data/*`.
- Trayectoria (slider) y Propuestas (accordion) interactivos.
- Formulario con validación; sin errores de TypeScript ni de build (`npm run build`).
- Marcadores `TODO` visibles donde falta contenido real.
