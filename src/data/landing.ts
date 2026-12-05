export const services = [
  {
    number: '01',
    slug: 'desarrollo-web',
    href: '/desarrollo-web',
    title: 'Desarrollo web',
    description: 'Sitios corporativos rápidos, seguros y fáciles de actualizar, hechos a la medida de tu negocio.',
    icon: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>',
  },
  {
    number: '02',
    slug: 'paginas-web',
    href: '/paginas-web',
    title: 'Páginas web',
    description: 'Sitios corporativos con las páginas, el contenido y la estructura que un negocio necesita para presentarse y recibir contactos.',
    icon: '<rect x="3" y="4" width="18" height="14" rx="2"></rect><path d="M3 8h18"></path>',
  },
  {
    number: '03',
    slug: 'landing-pages',
    href: '/landing-pages',
    title: 'Landing pages',
    description: 'Páginas enfocadas en una sola acción: que tu visitante cotice, compre o se registre.',
    icon: '<rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M3 9h18M9 21V9"></path>',
  },
  {
    number: '04',
    slug: 'ecommerce',
    href: '/tienda-en-linea',
    title: 'Ecommerce',
    description: 'Tiendas en línea con pagos, inventario y envíos integrados, listas para vender desde el primer día.',
    icon: '<circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>',
  },
  {
    number: '05',
    slug: 'shopify',
    href: '/shopify',
    title: 'Shopify',
    description: 'Shopify Partner en México: tiendas con catálogo, pagos, envíos y un diseño que se puede operar sin depender del equipo técnico.',
    icon: '<path d="M6 7h12l-1 13H7L6 7z"></path><path d="M9 7V5a3 3 0 0 1 6 0v2"></path>',
  },
  {
    number: '06',
    slug: 'wordpress',
    href: '/wordpress',
    title: 'WordPress',
    description: 'Sitios y WooCommerce en WordPress, con un panel que tu equipo puede actualizar y un mantenimiento claro.',
    icon: '<circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"></path>',
  },
  {
    number: '07',
    slug: 'email-templates',
    href: '/email-templates',
    title: 'Email templates',
    description: 'Plantillas de correo que se ven bien en Gmail, Outlook y el celular, con tu marca en cada envío.',
    icon: '<rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>',
  },
  {
    number: '08',
    slug: 'automatizaciones',
    href: '/automatizaciones',
    title: 'Automatizaciones',
    description: 'Conectamos tus herramientas para que las tareas repetitivas se hagan solas y tu equipo gane tiempo.',
    icon: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"></path>',
  },
  {
    number: '09',
    slug: 'apps-moviles',
    href: '/apps-moviles',
    title: 'Apps móviles',
    description: 'Aplicaciones para iOS y Android cuando el negocio ya no se resuelve solo con un sitio web.',
    icon: '<rect x="5" y="2" width="14" height="20" rx="2"></rect><path d="M12 18h.01"></path>',
  },
  {
    number: '10',
    slug: 'administracion-de-sitios-web',
    href: '/mantenimiento-web',
    title: 'Mantenimiento web',
    description: 'Actualizaciones, respaldos, seguridad y cambios de contenido: nos encargamos de que tu sitio siga funcionando.',
    icon: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>',
  },
  {
    number: '11',
    slug: 'apps-web',
    href: '/apps-web',
    title: 'Apps web',
    description: 'Plataformas y sistemas que funcionan desde el navegador: portales de clientes, dashboards y reservas.',
    icon: '<rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="M10 4v4M2 8h20M6 4v4"></path>',
  },
  {
    number: '12',
    slug: 'soluciones-digitales',
    href: '/integraciones',
    title: 'Integraciones',
    description: 'APIs, webhooks e integraciones con IA para los retos que no se resuelven conectando dos herramientas de caja.',
    icon: '<path d="m12 2 10 5-10 5L2 7z"></path><path d="m2 17 10 5 10-5"></path><path d="m2 12 10 5 10-5"></path>',
  },
  {
    number: '13',
    slug: 'plantillas-pdf',
    href: '/plantillas-pdf',
    title: 'Plantillas PDF',
    description: 'Documentos personalizados, catálogos y PDFs interactivos con tu marca, listos para compartir y reutilizar.',
    icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6M8 12h8M8 16h5"></path>',
  },
] as const;

export const footerServiceSlugs = [
  'desarrollo-web',
  'paginas-web',
  'landing-pages',
  'ecommerce',
  'shopify',
  'wordpress',
  'email-templates',
  'plantillas-pdf',
  'apps-web',
  'apps-moviles',
  'automatizaciones',
  'administracion-de-sitios-web',
] as const;

export const steps = [
  {
    number: '01',
    title: 'Llamada de acercamiento',
    description: 'Escuchamos tu negocio, tus objetivos y lo que necesitas resolver.',
  },
  {
    number: '02',
    title: 'Planeación y cotización',
    description: 'Definimos alcance, tiempos y costo por escrito, antes de escribir una línea de código.',
  },
  {
    number: '03',
    title: 'Desarrollo',
    description: 'Diseñamos y construimos tu proyecto, y te mantenemos informado en todo momento.',
  },
  {
    number: '04',
    title: 'Llamada de revisión',
    description: 'Revisamos juntos el resultado y ajustamos los detalles contigo.',
  },
  {
    number: '05',
    title: 'Entrega',
    description: 'Publicamos tu proyecto y te entregamos accesos y todo lo necesario para operarlo.',
  },
] as const;

export const technologies = ['Shopify', 'WordPress', 'React', 'Next.js', 'OpenAI', 'Anthropic', 'AWS', 'Figma'] as const;

export const team = [
  {
    name: 'Fernando Peralta',
    role: 'Technical Lead',
    image: '/team/fernando-peralta.jpg',
    tone: 'light',
    linkedin: 'https://www.linkedin.com/in/fernandodperaltac/',
    portfolio: 'https://fernandoperalta.xyz',
    bio: 'Technical Lead de Devstoremx. Dirige la parte técnica de los proyectos y escribe las entradas del blog sobre desarrollo web, tiendas en línea y elección de agencia.',
  },
  {
    name: 'Miriam Medina',
    role: 'Full Stack Developer',
    image: '/team/miriam-medina.jpg',
    tone: 'light',
    linkedin: 'https://www.linkedin.com/in/cmiriam-medinad/',
    portfolio: '',
    bio: 'Full Stack Developer en Devstoremx. Construye sitios y tiendas con Shopify y WordPress.',
  },
  {
    name: 'Hazel Vázquez',
    role: 'Full Stack Developer',
    image: '/team/hazel-vazquez.jpg',
    tone: 'light',
    linkedin: 'https://www.linkedin.com/in/adad-hazel-v%C3%A1zquez-pe%C3%B1a/',
    portfolio: '',
    bio: 'Full Stack Developer en Devstoremx. Trabaja en tiendas en línea y aplicaciones.',
  },
  {
    name: 'Janice García',
    role: 'Full Stack Developer',
    image: '/team/janice-garcia.jpg',
    tone: 'light',
    linkedin: 'https://www.linkedin.com/in/janiceagarciasamperio/',
    portfolio: '',
    bio: 'Full Stack Developer en Devstoremx. Desarrolla páginas web y landing pages.',
  },
] as const;

export function memberSlug(image: string): string {
  return image.replace(/^\/team\//, '').replace(/\.jpg$/, '');
}

export const defaultTitle = 'Agencia de desarrollo web en México | Devstoremx';
export const defaultDescription = 'Agencia de desarrollo web en México. Páginas web, tiendas en línea, apps y automatizaciones para negocios de todo el país. Trabajo remoto y cotización por escrito.';
export const ogImageAlt = 'Devstoremx, agencia de desarrollo web en México';

// Completar estos valores al conectar los recursos reales.
// Los textos entre corchetes no se muestran ni se envían en datos estructurados.
// formEndpoint acepta POST JSON: name, email, phone, message y el honeypot company.
export const site = {
  url: 'https://www.devstoremx.xyz',
  ogImage: '/devstoremx-social.jpg',
  founderSlug: 'fernando-peralta',
  // Fichas reales pendientes del equipo: LinkedIn de empresa, Google Business Profile
  // (área de servicio, sin dirección pública), Clutch y GoodFirms.
  sameAs: ['https://www.google.com/maps/place/Paginas+web+Devstoremx/@19.493275,-99.1778529,17z/data=!3m1!4b1!4m6!3m5!1s0x85d1f9e6b5eb7741:0x57e0fb8178bfe2a3!8m2!3d19.49327!4d-99.175278!16s%2Fg%2F11t7_5dl28'] as string[],
  alternateName: ['devstore mx', 'DevStore MX'] as const,
  heroImage: '',
  contactImage: '/devstoremx-contacto-9x16.webp',
  videoSrc: '', // Archivo de video local o URL directa compatible con <video>.
  videoPoster: '',
  videoDuration: '[Duración]',
  formEndpoint: '/api/contact',
  whatsappUrl: 'https://wa.me/5215518713940', // WhatsApp pide el 1 después de 52 en números de México.
  linkedinUrl: 'https://www.linkedin.com/company/devstoremx',
  email: 'hola@devstoremx.xyz',
  phone: '+52 55 1871 3940',
  location: '', // Trabajo remoto en todo México: no hay ciudad ni dirección pública, no se muestra en el sitio.
  baseLocality: 'Ciudad de México', // Solo datos estructurados (negocio con área de servicio, sin dirección visible); coincide con la ficha de Google.
};

export const socialLinks = [
  { name: 'TikTok', handle: '@devstoremx_', href: 'https://www.tiktok.com/@devstoremx_', icon: 'tiktok' },
  { name: 'Instagram', handle: 'devstoremx', href: 'https://www.instagram.com/devstoremx/', icon: 'instagram' },
  { name: 'Facebook', handle: 'devstoremx', href: 'https://www.facebook.com/profile.php?id=100084703497018', icon: 'facebook' },
  { name: 'LinkedIn', handle: 'devstoremx', href: site.linkedinUrl, icon: 'linkedin' },
] as const;

// Devstoremx es Shopify Partner. El ID se publica en la página de Shopify, los datos estructurados y llms.txt.
export const shopifyPartner = {
  registered: true,
  id: '2475594',
};

export const faqs = [
  {
    question: '¿Cuánto cuesta mi proyecto?',
    answer: 'Depende de lo que necesitas resolver y del alcance del trabajo. Después de una primera llamada, te compartimos una propuesta con costo, tiempos y entregables antes de empezar.',
  },
  {
    question: '¿Cuánto tiempo toma desarrollar un proyecto?',
    answer: 'El plazo depende del alcance y la complejidad del proyecto. Acordamos un calendario contigo antes de comenzar, considerando también el contenido y las revisiones que se necesiten.',
  },
  {
    question: '¿Qué recibo al terminar el proyecto?',
    answer: 'Recibes los entregables acordados y los accesos e indicaciones necesarios para usar y administrar tu proyecto. Todo queda definido en la propuesta desde el inicio.',
  },
  {
    question: '¿Ofrecen mantenimiento después de la entrega?',
    answer: 'Sí. Podemos ayudarte con mantenimiento, actualizaciones y mejoras. El alcance de ese acompañamiento se acuerda según lo que necesite tu proyecto.',
  },
  {
    question: '¿Necesito tener mi idea completamente definida?',
    answer: 'No. Basta con contarnos qué quieres lograr o qué problema buscas resolver. Te ayudamos a aterrizar la idea y definir qué necesita el proyecto para empezar.',
  },
  {
    question: '¿Pueden mejorar un proyecto que ya tengo?',
    answer: 'Sí. Revisamos lo que tienes y los cambios que necesitas para proponerte cómo avanzar, ya sea con mejoras, nuevas funciones o una renovación.',
  },
  {
    question: '¿Cómo puedo revisar los avances de mi proyecto?',
    answer: 'Te mantenemos al tanto durante el desarrollo y revisamos contigo el resultado para recibir tus comentarios y ajustar los detalles antes de la entrega.',
  },
  {
    question: '¿Cómo empiezo?',
    answer: 'Cuéntanos brevemente qué necesitas en el formulario de contacto. A partir de ahí, coordinamos una primera llamada para conocer tu proyecto y definir los siguientes pasos.',
  },
] as const;

export const navigation = [
  { href: '/#servicios', label: 'Servicios' },
  { href: '/blog', label: 'Blog' },
  { href: '/#proceso', label: 'Proceso' },
  { href: '/#nosotros', label: 'Nosotros' },
  ...(site.videoSrc ? [{ href: '/#video', label: 'Video' }] : []),
  { href: '/#preguntas', label: 'Preguntas' },
];

/** Empty strings and bracket placeholders stay unpublished. */
export function publicValue(value: string | undefined): string | undefined {
  const trimmed = value?.trim() ?? '';
  if (!trimmed || trimmed.includes('[')) return undefined;
  return trimmed;
}

export function metaDescription(): string {
  const location = publicValue(site.location);
  if (!location) return defaultDescription;
  return `${defaultDescription.replace(/\.$/, '')} en ${location}.`;
}

export function organizationSameAs(): string[] {
  return [...new Set([...site.sameAs, site.linkedinUrl, site.whatsappUrl, ...socialLinks.map((link) => link.href)].map((url) => url.trim()).filter(Boolean))];
}

export function postalAddress(location: string) {
  const locality = location.replace(/,?\s*méxico\s*$/i, '').trim();
  return {
    '@type': 'PostalAddress',
    ...(locality ? { addressLocality: locality } : {}),
    addressCountry: 'MX',
  };
}
