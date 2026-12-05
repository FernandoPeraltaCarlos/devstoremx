export type RecognitionProfileSlug = 'fernando-peralta' | 'hazel-vazquez' | 'miriam-medina';

export interface RecognitionMember {
  name: string;
  profileSlug?: RecognitionProfileSlug;
  role?: string;
}

export interface RecognitionSource {
  outlet: string;
  title: string;
  author?: string;
  date?: string;
  url: string;
}

export interface Recognition {
  award: string;
  shortAward: string;
  event: string;
  edition: string;
  theme: string;
  dates: string;
  startDate: string;
  endDate: string;
  venue: string;
  organizer: string;
  challenge: string;
  project: string;
  projectSummary: string;
  stack: string[];
  status: string;
  officialTeamUrl: string;
  appUrl?: string;
  image: { src: string; srcSmall: string; alt: string; credit: string };
  team: RecognitionMember[];
  sources: RecognitionSource[];
  blogSlug: 'devstoremx-primer-lugar-nasa-space-apps-cdmx-2026';
}

/**
 * Hechos verificados del NASA Space Apps Challenge 2026, sede local Ciudad de México.
 * Fuentes: ficha oficial del equipo, Obsidiana Digital, La Crónica de Hoy y LinkedIn.
 * El alcance siempre es local: nunca se describe como una victoria global.
 */
export const spaceApps2026: Recognition = {
  award: 'Primer lugar, NASA Space Apps Challenge 2026, sede local Ciudad de México',
  shortAward: 'Primer lugar · NASA Space Apps CDMX 2026',
  event: 'NASA Space Apps Challenge 2026',
  edition: 'Sexta edición en la Ciudad de México',
  theme: 'The Next Frontier',
  dates: '14 y 15 de noviembre de 2026',
  startDate: '2026-11-14',
  endDate: '2026-11-15',
  venue: 'Anexo de la Facultad de Ingeniería de la UNAM',
  organizer: 'Asociación Aeroespacial de la Facultad de Ingeniería (AAFI)',
  challenge: 'Be An Earth System Trend Detective!',
  project: 'Earth Trends',
  projectSummary: 'En dos días, el equipo creó Earth Trends, un prototipo para explorar señales de sequía en México con mapas interactivos. Al elegir una región y un periodo, se puede ver cómo han cambiado las lluvias y la temperatura sin tener que procesar archivos satelitales.',
  stack: ['Python', 'FastAPI', 'Docker', 'Next.js', 'MCP', 'GPM IMERG', 'MERRA-2'],
  status: 'Proyecto nominado en la etapa global',
  officialTeamUrl: 'https://www.spaceappschallenge.org/2026/find-a-team/devstoremx/',
  image: {
    src: '/reconocimientos/nasa-space-apps-cdmx-2026.webp',
    srcSmall: '/reconocimientos/nasa-space-apps-cdmx-2026-800.webp',
    alt: 'Seis integrantes del equipo del reto con playeras azules frente al fondo de NASA Space Apps CDMX, en la Facultad de Ingeniería de la UNAM.',
    credit: 'Foto: equipo Devstoremx en la sede CDMX, Facultad de Ingeniería de la UNAM.',
  },
  team: [
    { name: 'Fernando Daniel Peralta Carlos', profileSlug: 'fernando-peralta', role: 'Capitán y líder técnico' },
    { name: 'Adad Hazel Vázquez Peña', profileSlug: 'hazel-vazquez' },
    { name: 'Claudia Miriam Medina Durán', profileSlug: 'miriam-medina' },
    { name: 'Angélica Hernández Jaimes' },
    { name: 'Abril Herrera' },
    { name: 'Thania Elizabeth Arredondo Palacios' },
  ],
  sources: [
    {
      outlet: 'Obsidiana Digital',
      title: 'De las sequías a Marte: tres proyectos ganan en la sede CDMX del NASA Space Apps',
      author: 'Lamán Carranza',
      url: 'https://www.obsidianadigital.mx/blog/ciencias/de-las-sequias-a-marte-tres-proyectos-ganan-en-la-sede-cdmx-del-nasa-space-apps',
    },
    {
      outlet: 'La Crónica de Hoy',
      title: 'Proyectos mexicanos brillan en reto de la NASA con soluciones para el clima, el campo y la exploración espacial',
      author: 'Angélica Villanueva',
      date: '2026-11-23',
      url: 'https://www.cronica.com.mx/academia/2026/11/23/proyectos-mexicanos-brillan-en-reto-de-la-nasa-con-soluciones-para-el-clima-el-campo-y-la-exploracion-espacial/',
    },
    {
      outlet: 'LinkedIn',
      title: 'Publicación de Fernando Peralta sobre el NASA Space Apps CDMX 2026',
      author: 'Fernando Peralta',
      url: 'https://www.linkedin.com/posts/fernandodperaltac_nasaspaceapps-spaceappscdmx-nasa-share-7528636823594680320-ok9Q',
    },
  ],
  blogSlug: 'devstoremx-primer-lugar-nasa-space-apps-cdmx-2026',
};
