/*
 * Portada de la tarjeta de proyecto.
 * - Captura horizontal: dentro de una ventana de navegador.
 * - Captura vertical: dentro de un teléfono.
 * - Sin capturas: placeholder tipográfico con el nombre y el stack.
 * El marco asoma desde abajo y sube al pasar el cursor por la tarjeta.
 */

const frameBase =
  'absolute overflow-hidden shadow-2xl shadow-stone-900/25 transition-transform duration-500 ease-out group-hover:-translate-y-2 dark:shadow-black/50';

const isVertical = (image) => image.height > image.width;

const BrowserFrame = ({ image, alt }) => (
  <div
    className={`${frameBase} inset-x-6 top-7 rounded-t-xl border border-b-0 border-stone-300/80 bg-white dark:border-stone-700 dark:bg-stone-900`}
  >
    <div className="flex h-6 items-center gap-1.5 border-b border-stone-200 bg-stone-50 px-3 dark:border-stone-700 dark:bg-stone-800">
      <span className="h-2 w-2 rounded-full bg-stone-300 dark:bg-stone-600" />
      <span className="h-2 w-2 rounded-full bg-stone-300 dark:bg-stone-600" />
      <span className="h-2 w-2 rounded-full bg-stone-300 dark:bg-stone-600" />
    </div>
    <img
      src={image.src}
      alt={alt}
      loading="lazy"
      className="aspect-[16/10] w-full object-cover object-top"
    />
  </div>
);

const PhoneFrame = ({ image, alt }) => (
  <div
    className={`${frameBase} left-1/2 top-6 w-[38%] -translate-x-1/2 rounded-[1.75rem] border-[6px] border-stone-900 bg-stone-900 dark:border-stone-700`}
  >
    <img
      src={image.src}
      alt={alt}
      loading="lazy"
      className="aspect-[9/19] w-full rounded-[1.25rem] object-cover object-top"
    />
  </div>
);

const Placeholder = ({ project }) => (
  <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
    <span className="font-serif text-4xl font-bold text-stone-800 italic transition-transform duration-500 ease-out group-hover:-translate-y-1 dark:text-stone-100">
      {project.name}
    </span>
    <span className="h-px w-10 bg-stone-400 dark:bg-stone-600" />
    <span className="font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase dark:text-stone-400">
      {(project.stack ?? []).slice(0, 3).join(' · ')}
    </span>
  </div>
);

const ProjectCover = ({ project, cover }) => {
  const alt = `Captura de ${project.name}`;

  return (
    <div className="relative h-52 overflow-hidden border-b border-stone-200 bg-gradient-to-br from-stone-100 to-stone-200 dark:border-stone-800 dark:from-stone-800 dark:to-stone-900">
      {!cover && <Placeholder project={project} />}
      {cover && isVertical(cover) && <PhoneFrame image={cover} alt={alt} />}
      {cover && !isVertical(cover) && <BrowserFrame image={cover} alt={alt} />}
    </div>
  );
};

export default ProjectCover;
