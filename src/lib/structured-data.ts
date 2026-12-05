import {
  defaultTitle,
  faqs as homeFaqs,
  memberSlug,
  metaDescription,
  ogImageAlt,
  organizationSameAs,
  postalAddress,
  publicValue,
  services,
  shopifyPartner,
  site,
  team,
  technologies,
} from '../data/landing.ts';
import { authorPath, authorProfiles } from '../data/authors.ts';
import { spaceApps2026 } from '../data/recognition.ts';
import { authorProjects, projectPath, type AuthorProject } from './author-projects.ts';
import { absoluteUrl } from './seo.ts';

export interface Crumb {
  name: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface StructuredInput {
  origin: string;
  pathname: string;
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  variant?: 'home' | 'page' | 'service' | 'article' | 'profile' | 'project';
  profileSlug?: string;
  project?: AuthorProject;
  breadcrumbs?: Crumb[];
  faqs?: readonly FaqItem[];
  serviceName?: string;
  serviceType?: string;
  dateModified?: Date;
  article?: {
    headline: string;
    datePublished: Date;
    dateModified: Date;
    authorSlug: string;
    image?: string;
    serviceIds?: string[];
    recognition?: 'nasa-space-apps-cdmx-2026';
  };
  blogPosts?: readonly { headline: string; href: string; datePublished: Date; authorSlug: string; image: string }[];
}

function personNode(origin: string, member: (typeof team)[number]) {
  const slug = memberSlug(member.image);
  const linkedin = publicValue(member.linkedin);
  const portfolio = publicValue(member.portfolio);
  const profile = authorProfiles[slug];
  const pagePath = authorPath(slug);
  const sameAs = [linkedin, portfolio, profile?.links.github].filter((link): link is string => Boolean(link));
  const person: Record<string, unknown> = {
    '@type': 'Person',
    '@id': `${origin}/#${slug}`,
    name: member.name,
    jobTitle: member.role,
    image: new URL(member.image, origin).href,
    worksFor: { '@id': `${origin}/#organization` },
  };
  if (pagePath) person.url = absoluteUrl(origin, pagePath);
  else if (portfolio || linkedin) person.url = portfolio || linkedin;
  if (sameAs.length) person.sameAs = sameAs;
  if (profile) person.knowsAbout = [...profile.knowsAbout];
  if (slug === 'fernando-peralta') person.award = [spaceApps2026.award];
  if (member.bio) person.description = member.bio;
  return person;
}

export function buildStructuredGraph(input: StructuredInput) {
  const origin = input.origin.replace(/\/$/, '');
  const variant = input.variant ?? 'home';
  const title = input.title ?? defaultTitle;
  const description = input.description ?? metaDescription();
  const pageUrl = absoluteUrl(origin, input.pathname);
  const organizationId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;
  const webpageId = `${pageUrl}#webpage`;
  const sameAs = organizationSameAs();
  const email = publicValue(site.email);
  const phone = publicValue(site.phone);
  const founder = team.find((member) => memberSlug(member.image) === site.founderSlug);
  const location = publicValue(site.location);
  const base = publicValue(site.baseLocality);
  const organizationDescription = metaDescription();
  const imagePath = input.image || input.article?.image || site.ogImage;

  const organization: Record<string, unknown> = {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': organizationId,
    name: 'Devstoremx',
    alternateName: [...site.alternateName],
    url: `${origin}/`,
    slogan: 'Sitios que venden. Código que dura.',
    logo: {
      '@type': 'ImageObject',
      url: new URL('/devstoremx.svg', origin).href,
    },
    image: new URL(site.ogImage, origin).href,
    description: organizationDescription,
    areaServed: { '@type': 'Country', name: 'México' },
    knowsAbout: [...technologies],
  };

  if (shopifyPartner.registered) {
    organization.memberOf = {
      '@type': 'Organization',
      name: 'Shopify Partners',
      url: 'https://www.shopify.com/partners',
    };
    organization.identifier = {
      '@type': 'PropertyValue',
      propertyID: 'Shopify Partner ID',
      value: shopifyPartner.id,
    };
  }
  organization.award = [spaceApps2026.award];
  if (sameAs.length) organization.sameAs = sameAs;
  if (email) organization.email = email;
  if (phone) organization.telephone = phone;
  if (location) organization.address = postalAddress(location);
  else if (base) organization.address = { '@type': 'PostalAddress', addressLocality: base, addressCountry: 'MX' };
  if (founder) organization.founder = { '@id': `${origin}/#${memberSlug(founder.image)}` };
  organization.contactPoint = {
    '@type': 'ContactPoint',
    '@id': `${origin}/#contacto-comercial`,
    contactType: 'sales',
    url: `${origin}/#contacto`,
    availableLanguage: ['es-MX'],
    areaServed: { '@type': 'Country', name: 'México' },
    ...(email ? { email } : {}),
    ...(phone ? { telephone: phone } : {}),
  };

  const webpage: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': webpageId,
    url: pageUrl,
    name: title,
    description,
    inLanguage: 'es-MX',
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: new URL(imagePath, origin).href,
      width: 1200,
      height: 630,
      caption: input.imageAlt || ogImageAlt,
    },
  };

  const graph: Record<string, unknown>[] = [
    organization,
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${origin}/`,
      name: 'Devstoremx',
      alternateName: [...site.alternateName],
      description: organizationDescription,
      inLanguage: 'es-MX',
      publisher: { '@id': organizationId },
    },
    webpage,
  ];

  if (input.dateModified) webpage.dateModified = input.dateModified.toISOString();

  if (variant === 'home') {
    const serviceNodes = [...new Map(services.map((service) => {
      const url = absoluteUrl(origin, service.href);
      return [url, {
        '@type': 'Service',
        '@id': url,
        name: service.title,
        description: service.description,
        url,
        serviceType: service.title,
        provider: { '@id': organizationId },
        areaServed: { '@type': 'Country', name: 'México' },
      }];
    })).values()];
    organization.hasOfferCatalog = { '@id': `${origin}/#catalogo` };
    graph.push(
      ...serviceNodes,
      {
        '@type': 'OfferCatalog',
        '@id': `${origin}/#catalogo`,
        name: 'Servicios de desarrollo web',
        itemListElement: serviceNodes.map((service, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: { '@id': service['@id'] },
        })),
      },
      ...team.map((member) => personNode(origin, member)),
      {
        '@type': 'FAQPage',
        '@id': `${origin}/#faq`,
        url: `${origin}/#preguntas`,
        isPartOf: { '@id': webpageId },
        mainEntity: homeFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    );
  }

  if (variant === 'service') {
    const card = services.find((service) => canonicalHref(service.href) === canonicalHref(input.pathname));
    const serviceNode = {
      '@type': 'Service',
      '@id': pageUrl,
      name: card?.title ?? input.serviceName ?? title,
      description: input.description ?? card?.description ?? description,
      url: pageUrl,
      serviceType: input.serviceType ?? card?.title ?? input.serviceName ?? title,
      provider: { '@id': organizationId },
      areaServed: { '@type': 'Country', name: 'México' },
    };
    webpage.about = { '@id': pageUrl };
    graph.push(serviceNode);
  }

  if (variant === 'profile' && input.profileSlug) {
    const member = team.find((item) => memberSlug(item.image) === input.profileSlug);
    if (member) {
      const personId = `${origin}/#${input.profileSlug}`;
      webpage['@type'] = 'ProfilePage';
      webpage.about = { '@id': personId };
      webpage.mainEntity = { '@id': personId };
      graph.push(personNode(origin, member));
      const projects = authorProjects.filter((project) => project.author === input.profileSlug);
      if (projects.length) {
        const listId = `${pageUrl}#proyectos`;
        webpage.hasPart = { '@id': listId };
        graph.push({
          '@type': 'ItemList', '@id': listId, name: `Soluciones de desarrollo con experiencia de ${member.name}`,
          itemListElement: projects.map((project, index) => ({
            '@type': 'ListItem', position: index + 1, name: project.content.title,
            url: absoluteUrl(origin, projectPath(project)),
          })),
        });
      }
    }
  }

  if (variant === 'project' && input.project) {
    const project = input.project;
    const author = team.find((member) => memberSlug(member.image) === project.author);
    if (author) graph.push(personNode(origin, author));
    const projectId = `${pageUrl}#project`;
    webpage.about = { '@id': projectId };
    webpage.mainEntity = { '@id': projectId };
    graph.push({
      '@type': 'Article', '@id': projectId, url: pageUrl,
      headline: project.content.title, description: project.content.description, abstract: project.content.intro,
      genre: 'Desarrollo web para empresas', inLanguage: 'es-MX',
      author: { '@id': `${origin}/#${project.author}` },
      publisher: { '@id': organizationId },
      mainEntityOfPage: { '@id': webpageId },
      datePublished: project.publishedAt, dateModified: project.updatedAt,
      image: new URL(input.image || site.ogImage, origin).href,
      keywords: [project.content.title, ...project.skills],
      isBasedOn: project.sourceUrl,
      citation: [project.sourceUrl],
      about: project.relatedServices.map((id) => ({ '@type': 'Service', name: services.find((service) => service.href === `/${id}`)?.title ?? id, url: `${origin}/${id}`, provider: { '@id': organizationId } })),
    });
  }

  if (variant === 'article' && input.article) {
    const author = team.find((member) => memberSlug(member.image) === input.article?.authorSlug);
    if (author) graph.push(personNode(origin, author));
    webpage.about = { '@id': `${pageUrl}#article` };
    const articleNode: Record<string, unknown> = {
      '@type': 'BlogPosting',
      '@id': `${pageUrl}#article`,
      headline: input.article.headline,
      description,
      datePublished: input.article.datePublished.toISOString(),
      dateModified: input.article.dateModified.toISOString(),
      inLanguage: 'es-MX',
      image: new URL(imagePath, origin).href,
      author: { '@id': `${origin}/#${input.article.authorSlug}` },
      publisher: { '@id': organizationId },
      mainEntityOfPage: { '@id': webpageId },
      url: pageUrl,
      about: (input.article.serviceIds ?? []).flatMap((id) => {
        const service = services.find((item) => item.href === `/${id}`);
        return service ? [{ '@type': 'Service', '@id': `${origin}${service.href}`, name: service.title, url: `${origin}${service.href}`, provider: { '@id': organizationId } }] : [];
      }),
    };

    if (input.article.recognition === 'nasa-space-apps-cdmx-2026') {
      const eventId = `${origin}/#nasa-space-apps-cdmx-2026`;
      const projectId = `${origin}/#earth-trends`;
      articleNode.mentions = [{ '@id': eventId }, { '@id': projectId }];
      articleNode.citation = spaceApps2026.sources
        .filter((source) => source.outlet !== 'LinkedIn')
        .map((source) => ({
          '@type': 'NewsArticle',
          headline: source.title,
          url: source.url,
          ...(source.author ? { author: { '@type': 'Person', name: source.author } } : {}),
          ...(source.date ? { datePublished: source.date } : {}),
          publisher: { '@type': 'Organization', name: source.outlet },
        }));
      graph.push(
        {
          '@type': 'Event',
          '@id': eventId,
          name: `${spaceApps2026.event}, sede CDMX`,
          description: `Sede local Ciudad de México del ${spaceApps2026.event}, celebrada en ${spaceApps2026.venue}.`,
          startDate: spaceApps2026.startDate,
          endDate: spaceApps2026.endDate,
          eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          eventStatus: 'https://schema.org/EventScheduled',
          location: {
            '@type': 'Place',
            name: spaceApps2026.venue,
            address: { '@type': 'PostalAddress', addressLocality: 'Ciudad de México', addressCountry: 'MX' },
          },
          organizer: { '@type': 'Organization', name: spaceApps2026.organizer },
          about: { '@id': projectId },
        },
        {
          '@type': 'CreativeWork',
          '@id': projectId,
          name: spaceApps2026.project,
          description: spaceApps2026.projectSummary,
          creator: { '@id': organizationId },
          contributor: spaceApps2026.team.map((member) => ({ '@type': 'Person', name: member.name })),
          award: spaceApps2026.award,
          subjectOf: { '@id': `${pageUrl}#article` },
          url: spaceApps2026.officialTeamUrl,
        },
      );
    }

    graph.push(articleNode);
  }

  if (input.blogPosts?.length) {
    const authorSlugs = new Set(input.blogPosts.map((post) => post.authorSlug));
    graph.push(...team.filter((member) => authorSlugs.has(memberSlug(member.image))).map((member) => personNode(origin, member)));
    webpage.mainEntity = { '@id': `${pageUrl}#blog` };
    graph.push({
      '@type': 'Blog',
      '@id': `${pageUrl}#blog`,
      name: title,
      description,
      inLanguage: 'es-MX',
      url: pageUrl,
      publisher: { '@id': organizationId },
      blogPost: input.blogPosts.map((post) => ({
        '@type': 'BlogPosting',
        '@id': `${absoluteUrl(origin, post.href)}#article`,
        headline: post.headline,
        datePublished: post.datePublished.toISOString(),
        author: { '@id': `${origin}/#${post.authorSlug}` },
        image: new URL(post.image, origin).href,
        url: absoluteUrl(origin, post.href),
      })),
    });
  }

  if (input.breadcrumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: input.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: absoluteUrl(origin, crumb.href),
      })),
    });
  }

  if (variant !== 'home' && input.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      url: pageUrl,
      isPartOf: { '@id': webpageId },
      mainEntity: input.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    });
  }

  if (founder) {
    const founderId = `${origin}/#${memberSlug(founder.image)}`;
    if (!graph.some((node) => node['@id'] === founderId)) graph.push(personNode(origin, founder));
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

function canonicalHref(href: string) {
  return href.length > 1 && href.endsWith('/') ? href.slice(0, -1) : href;
}
