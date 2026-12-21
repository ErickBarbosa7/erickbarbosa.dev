/*
 * Capturas de proyectos cargadas por convención de carpetas:
 *   src/assets/projects/<slug>/*.{png,jpg,jpeg,webp}
 * El primer archivo en orden alfabético es la portada.
 * vite-imagetools las convierte a WebP en el build, en dos tamaños:
 * miniatura para la tarjeta y versión grande para el modal.
 * Cada captura es un objeto { src, width, height }.
 */

const thumbModules = import.meta.glob(
  '../assets/projects/*/*.{png,jpg,jpeg,webp}',
  {
    eager: true,
    import: 'default',
    query: '?w=800&format=webp&quality=80&withoutEnlargement&as=metadata',
  },
);

const fullModules = import.meta.glob(
  '../assets/projects/*/*.{png,jpg,jpeg,webp}',
  {
    eager: true,
    import: 'default',
    query: '?w=1600&format=webp&quality=80&withoutEnlargement&as=metadata',
  },
);

const groupBySlug = (modules) => {
  const groups = {};

  Object.keys(modules)
    .sort()
    .forEach((path) => {
      const slug = path.split('/').at(-2);
      (groups[slug] ??= []).push(modules[path]);
    });

  return groups;
};

const thumbsBySlug = groupBySlug(thumbModules);
const fullBySlug = groupBySlug(fullModules);

export const getProjectImages = (slug) => ({
  thumbs: thumbsBySlug[slug] ?? [],
  full: fullBySlug[slug] ?? [],
});
