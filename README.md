🦷 Consultorio Dental Sonrisa Vital - Sistema de Gestión 🗓️
Este proyecto tiene como objetivo principal optimizar la gestión de la agenda de citas y el manejo de expedientes de pacientes para el Consultorio Dental Sonrisa Vital. La meta es reducir errores manuales, agilizar los procesos administrativos y mejorar la capacidad de seguimiento y comunicación con los pacientes.

Características Principales (Fase 2 - Actividad Integradora)
Gestión de Citas: Interfaz para agendar, modificar y cancelar citas de forma eficiente, reemplazando la agenda manual.

Manejo de Expedientes Digitales: Almacenamiento y acceso rápido a historiales clínicos de pacientes, eliminando las carpetas físicas.

Recordatorios Automatizados: Implementación de un sistema para enviar recordatorios de citas, liberando tiempo del personal.

Tecnologías Utilizadas
Frontend: React 19+ con Next.js

Lenguaje: TypeScript

Estilos: Tailwind CSS, Sass/SCSS, Flexbox/CSS Grid

Control de Versiones: Git, GitHub

Configuración y Ejecución del Proyecto
Sigue estos pasos para configurar y ejecutar el proyecto en tu entorno local.

Prerrequisitos
Asegúrate de tener instalado lo siguiente:

Node.js (versión 18 o superior)

npm (Node Package Manager)

Git

Pasos de Instalación
Clonar el repositorio:

git clone https://github.com/tu-usuario/consultorio-dental-sonrisa-vital.git
cd consultorio-dental-sonrisa-vital


(Nota: Reemplaza https://github.com/tu-usuario/consultorio-dental-sonrisa-vital.git con la URL real de tu repositorio en GitHub.)

Instalar dependencias:
Abre la terminal en la raíz del proyecto (consultorio-dental-sonrisa-vital/) y ejecuta:

npm install


Ejecutar la aplicación en modo desarrollo:
En la misma terminal, ejecuta:

npm run dev


La aplicación estará disponible en http://localhost:3000 (o el puerto que Next.js asigne).

Estructura de Carpetas Sugerida
consultorio-dental-sonrisa-vital/
├── .git/
├── node_modules/
├── public/                # Archivos estáticos (imágenes, favicons)
├── src/
│   ├── app/               # Next.js App Router (rutas, layouts, pages)
│   │   ├── layout.tsx     # Layout principal de la aplicación
│   │   ├── page.tsx       # Página principal (Home)
│   │   ├── citas/         # Rutas y componentes para la gestión de citas
│   │   │   ├── page.tsx
│   │   │   └── components/
│   │   ├── pacientes/     # Rutas y componentes para expedientes de pacientes
│   │   │   ├── page.tsx
│   │   │   └── [id]/      # Rutas dinámicas para un paciente específico
│   │   │       └── page.tsx
│   │   │   └── components/
│   │   └── api/           # Rutas de API de Next.js (si se usa un backend integrado)
│   ├── components/        # Componentes reutilizables (Botones, Inputs, etc.)
│   ├── hooks/             # Custom React Hooks
│   ├── contexts/          # Context API para estado global
│   ├── lib/               # Utilidades, funciones de ayuda, configuraciones
│   ├── styles/            # Archivos Sass/SCSS y configuración de Tailwind
│   │   ├── globals.css    # Archivo CSS principal (Tailwind base, componentes, utilidades)
│   │   └── _variables.scss # Variables Sass
│   │   └── _mixins.scss   # Mixins Sass
│   │   └── _components.scss # Estilos para componentes custom
│   ├── types/             # Definiciones de tipos TypeScript (interfaces, types)
│   └── utils/             # Funciones de utilidad diversas
├── .env.local             # Variables de entorno (no versionadas)
├── .gitignore
├── next.config.mjs        # Configuración de Next.js
├── package.json
├── postcss.config.mjs     # Configuración de PostCSS (para Tailwind)
├── tailwind.config.ts     # Configuración de Tailwind CSS
├── tsconfig.json          # Configuración de TypeScript
├── README.md


Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
