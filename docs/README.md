# Documentación - Eslim Restaurant Website

## Descripción General

Sitio web profesional y moderno para el restaurante Eslim. Diseñado con un enfoque minimalista y lujoso, utilizando una paleta de colores earth-tone (negro, dorado, blanco) y tipografía elegante.

## Estructura del Proyecto

```
Eslim restaurant/
├── index.html          # Página principal
├── about.html          # Página "Nosotros"
├── menu.html           # Página "Menú"
├── gallery.html        # Página "Galería"
├── reservations.html   # Página "Reservaciones"
├── css/
│   ├── reset.css       # Reset y normalización
│   ├── variables.css   # Variables CSS (colores, tipografía, espaciado)
│   ├── base.css        # Estilos base y layout
│   ├── components.css  # Componentes reutilizables
│   └── utils.css       # Utilidades y estilos adicionales
├── js/
│   ├── main.js         # JavaScript principal (navegación, scroll)
│   ├── menu.js         # Funcionalidad del menú (filtros)
│   ├── gallery.js      # Funcionalidad de la galería (filtros)
│   └── reservations.js # Formulario de reservaciones
└── docs/
    └── README.md       # Esta documentación
```

## Características Principales

### Diseño
- **Responsive**: Diseño mobile-first, adaptable a todos los dispositivos
- **Moderno**: Estilo minimalista y lujoso con animaciones suaves
- **Tipografía**: Combinación de Playfair Display (serif) e Inter (sans-serif)
- **Paleta de Colores**: Earth-tone con acentos dorados

### Funcionalidades
- Navegación responsive con menú hamburguesa en móvil
- Hero section con call-to-action destacado
- Sección de platos destacados
- Testimonios de clientes
- Menú interactivo con filtros por categoría
- Galería de imágenes con filtros
- Formulario de reservaciones con validación
- Newsletter subscription
- Footer completo con información de contacto

## Componentes Principales

### Navegación (`navbar`)
- Barra de navegación fija con efecto de scroll
- Menú responsive que se adapta a dispositivos móviles
- Enlaces activos resaltados según la página actual

### Hero Section
- Imagen de fondo con overlay
- Título y subtítulo centrados
- Botón call-to-action principal
- Indicador de scroll animado

### Secciones de Contenido
- Diseño modular y reutilizable
- Títulos con estilo consistente
- Espaciado uniforme
- Animaciones al hacer scroll

## Variables CSS Clave

El proyecto utiliza variables CSS para mantener consistencia:

- **Colores**: `--color-primary`, `--color-accent`, `--color-black`, etc.
- **Tipografía**: `--font-primary` (Playfair Display), `--font-secondary` (Inter)
- **Espaciado**: Sistema de spacing desde `--spacing-xs` hasta `--spacing-3xl`
- **Transiciones**: `--transition-fast`, `--transition-base`, `--transition-slow`

## JavaScript

### `main.js`
- Manejo de navegación móvil
- Efectos de scroll en la navbar
- Formulario de newsletter
- Animaciones al hacer scroll (Intersection Observer)

### `menu.js`
- Filtrado de categorías del menú
- Animaciones fade in/out

### `gallery.js`
- Filtrado de imágenes de la galería
- Transiciones suaves entre filtros

### `reservations.js`
- Validación de formulario de reservaciones
- Validación en tiempo real de campos
- Mensajes de error personalizados

## Páginas

### Inicio (`index.html`)
- Hero section
- Sección introductoria
- Platos destacados
- Testimonios

### Nosotros (`about.html`)
- Historia del restaurante
- Filosofía culinaria
- Información del chef ejecutivo

### Menú (`menu.html`)
- Menú completo con categorías
- Filtros interactivos
- Precios y descripciones

### Galería (`gallery.html`)
- Grid de imágenes
- Filtros por categoría (platos, interior, eventos)
- Overlay con información al hover

### Reservaciones (`reservations.html`)
- Formulario de reservación completo
- Información de contacto
- Horarios de atención
- Ubicación (placeholder para mapa)

## Responsive Design

El sitio está diseñado con un enfoque mobile-first:

- **Mobile** (< 768px): Navegación hamburguesa, layout de una columna
- **Tablet** (768px - 1024px): Layout adaptativo de dos columnas
- **Desktop** (> 1024px): Layout completo con todas las características

## Próximos Pasos / Mejoras Futuras

1. **Integración de Imágenes Reales**: Reemplazar placeholders con fotos profesionales
2. **Integración de Backend**: Conectar formularios con API de reservaciones
3. **Google Maps**: Integrar mapa real en la página de reservaciones
4. **Sistema de Newsletter**: Integrar con servicio de email marketing
5. **SEO**: Agregar meta tags adicionales y estructura de datos
6. **Optimización**: Minificar CSS/JS y optimizar imágenes
7. **PWA**: Convertir en Progressive Web App

## Tecnologías Utilizadas

- HTML5 semántico
- CSS3 (Variables CSS, Grid, Flexbox)
- JavaScript Vanilla (ES6+)
- Google Fonts (Playfair Display, Inter)

## Compatibilidad de Navegadores

- Chrome (últimas 2 versiones)
- Firefox (últimas 2 versiones)
- Safari (últimas 2 versiones)
- Edge (últimas 2 versiones)

## Notas de Desarrollo

- Todos los archivos CSS están modularizados para facilitar mantenimiento
- Cada archivo JavaScript maneja funcionalidad específica de su página
- El código sigue principios SOLID y DRY
- Comentarios incluidos para explicar funcionalidad compleja






