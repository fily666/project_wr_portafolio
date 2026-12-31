/** Lo que hago, mis áreas y mi stack: lo que muestra el inicio. */
export const HAGO = [
  ['Aplicaciones web', 'Sistemas con cuentas, permisos y base de datos, para computador y celular.'],
  ['Tableros y reportes', 'Indicadores, gráficas y mapas con datos de varias fuentes, y reportes en Excel y PDF.'],
  ['API e integración de datos', 'Servicios que conectan sistemas, y procesos que cargan y validan información.'],
  ['Apps móviles y juegos', 'Productos para Android, para pulseras inteligentes y para el navegador.'],
]

/** Áreas de proyectos donde el autor escribió código. Sin nombres de clientes. */
export const AREAS = [
  {
    donde: 'En mi trabajo',
    areas: [
      ['Justicia', 'Procesos, audiencias y providencias.'],
      ['Seguros', 'Afiliaciones, recaudo, turnos y gestión comercial.'],
      ['Elecciones', 'Resultados, jornada electoral e indicadores por municipio.'],
      ['Educación', 'Entrega y uso de equipos en las sedes.'],
      ['Cultura organizacional', 'Encuestas anónimas sobre cómo se vive el trabajo.'],
      ['Gestión documental', 'Facturas, peticiones, tutelas y correspondencia.'],
      ['Mesas de ayuda', 'Casos, tiempos de respuesta y cumplimiento de lo pactado.'],
      ['Operación de tecnología', 'Disponibilidad de los servicios, accesos y avance del trabajo.'],
    ],
  },
  {
    donde: 'En mis propios proyectos',
    areas: [
      ['Finanzas', 'Inversiones, gastos, obligaciones y patrimonio.'],
      ['Geoposicionamiento', 'Rutas en vivo, ubicación y datos sobre el mapa.'],
      ['Juegos', 'Partidas en línea para varias personas.'],
    ],
  },
]

/** Solo lo que está en proyectos donde el autor escribió código. `mas` es lo que más usa y va en negrita. */
export const STACK = [
  { grupo: 'Interfaces', mas: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'], otras: ['JavaScript', 'shadcn/ui', 'Radix UI', 'TanStack Query', 'TanStack Table', 'React Hook Form', 'Motion'] },
  { grupo: 'Servidores y API', mas: ['Node.js', 'NestJS'], otras: ['Express', 'Zod', 'OpenAPI', 'JWT', 'Prisma', 'TypeORM', 'Deno', 'WebSocket'] },
  { grupo: 'Datos', mas: ['PostgreSQL', 'SQL', 'Supabase'], otras: ['Python', 'pandas', 'Redis', 'BigQuery'] },
  { grupo: 'Gráficas y mapas', mas: ['Chart.js'], otras: ['Recharts', 'Leaflet', 'Mapbox', 'OpenStreetMap', 'Valhalla'] },
  { grupo: 'Apps y juegos', mas: ['Kotlin', 'Android'], otras: ['Xiaomi Vela', 'Canvas', 'WebRTC', 'PWA', 'Three.js', 'Blender'] },
  { grupo: 'Nube y entregas', mas: ['Docker', 'Azure Pipelines'], otras: ['AWS ECS', 'Amazon S3', 'Vercel', 'Caddy', 'Git'] },
  { grupo: 'Pruebas', mas: ['Vitest'], otras: ['Jest', 'Testing Library', 'Supertest', 'Playwright', 'PGlite', 'ESLint'] },
]
