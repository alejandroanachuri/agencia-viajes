# 🌎 Agencia de Viajes - Landing Page

Landing page para una agencia de viajes construida con [Astro](https://astro.build) y [TailwindCSS](https://tailwindcss.com).

## ✨ Características

- **Navbar**: Sticky con menú responsive (hamburguesa en mobile)
- **Hero**: Imagen de fondo con llamada a la acción
- **Destinos**: 5 destinos destacados (París, Roma, Bali, Patagonia, Japón)
- **Beneficios**: 4 razones para elegir la agencia
- **Testimonios**: Opiniones de clientes satisfechos
- **CTA**: Sección de llamada a la acción
- **Formulario de contacto**: Validaciones y mensaje de éxito
- **Footer**: Links, redes sociales y información de contacto

## 🛠️ Tech Stack

- [Astro](https://astro.build) - Framework web
- [TailwindCSS](https://tailwindcss.com) - Framework de estilos
- [TypeScript](https://www.typescriptlang.org/) - Lenguaje

## 📋 Requisitos Previos

- Node.js 18.x o superior
- npm 9.x o superior

## 🚀 Instalación

1. Clona el repositorio:
```bash
cd projects/agencia-viajes
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre [http://localhost:4321](http://localhost:4321) en tu navegador.

## 📦 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la build de producción |
| `npm run preview` | Previsualiza la build de producción |
| `npm runastro check` | Verifica tipos y errores |

## 📁 Estructura del Proyecto

```
agencia-viajes/
├── public/
│   └── images/          # Imágenes estáticas
├── src/
│   ├── components/      # Componentes Astro
│   │   ├── Navbar.astro
│   │   ├── Hero.astro
│   │   ├── Destinations.astro
│   │   ├── Benefits.astro
│   │   ├── Testimonials.astro
│   │   ├── CTA.astro
│   │   ├── ContactForm.astro
│   │   └── Footer.astro
│   ├── data/            # Datos estáticos
│   │   ├── destinations.ts
│   │   ├── testimonials.ts
│   │   └── benefits.ts
│   ├── layouts/         # Layouts base
│   │   └── Layout.astro
│   ├── pages/           # Páginas
│   │   └── index.astro
│   └── styles/          # Estilos globales
│       └── global.css
├── astro.config.mjs     # Configuración de Astro
├── tailwind.config.mjs # Configuración de Tailwind
├── tsconfig.json        # Configuración de TypeScript
└── package.json
```

## 🌐 Deployment

### Netlify

```bash
npm run build
netlify deploy --prod
```

O conecta tu repositorio a Netlify para deployment automático.

### Vercel

```bash
npm run build
vercel --prod
```

O conecta tu repositorio a Vercel para deployment automático.

### Cloudflare Pages

```bash
npm run build
npx wrangler pages deploy dist
```

## 📝 Licencia

MIT License
