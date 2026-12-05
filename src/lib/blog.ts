/** En listas de servicio, las noticias van después de las guías prácticas. */
export function sortRelatedPosts<T extends { data: { category: string; updatedAt: Date } }>(posts: readonly T[]): T[] {
  return [...posts].sort((a, b) =>
    Number(a.data.category === 'Noticias') - Number(b.data.category === 'Noticias') ||
    b.data.updatedAt.valueOf() - a.data.updatedAt.valueOf(),
  );
}

/** Reading estimate for the visible article, excluding Markdown markup. */
export function readingMinutes(body = ''): number {
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[#>*_~`|]/g, ' ');
  return Math.max(1, Math.ceil(text.split(/\s+/).filter(Boolean).length / 220));
}
