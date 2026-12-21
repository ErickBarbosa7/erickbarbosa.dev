/*
 * Portada de la tarjeta de proyecto.
 * Un solo contorno: la captura se enmarca con un margen fino dentro de la
 * tarjeta, con esquinas concéntricas a las de la tarjeta (2rem - 0.75rem).
 * - Captura horizontal: barra de ventana con tres botones y la captura debajo
 *   (object-cover, anclada arriba).
 * - Captura vertical: dentro de un teléfono sobre fondo suave.
 * - Sin capturas: placeholder tipográfico con el nombre y el stack.
 */

const isVertical = (image) => image.height > image.width;

// Barra de ventana con los tres botones; forma parte de la misma portada
// (sin borde propio) para no crear un segundo contorno.
const WindowBar = () => (
  <div className="flex h-6 shrink-0 items-center gap-1.5 bg-stone-50/90 px-3 dark:bg-stone-800/90">
    <span className="h-2 w-2 rounded-full bg-stone-300 dark:bg-stone-600" />
    <span className="h-2 w-2 rounded-full bg-stone-300 dark:bg-stone-600" />
    <span className="h-2 w-2 rounded-full bg-stone-300 dark:bg-stone-600" />
  </div>
);

const FullCover = ({ image, alt }) => (
  <div className="flex h-full flex-col">
    <WindowBar />
    <div className="min-h-0 flex-1 overflow-hidden">
      <img
        src={image.src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
  </div>
);

const PhoneFrame = ({ image, alt }) => (
  <div className="absolute top-6 left-1/2 w-[38%] -translate-x-1/2 overflow-hidden rounded-[1.75rem] border-[6px] border-stone-900 bg-stone-900 shadow-2xl shadow-stone-900/25 transition-transform duration-500 ease-out group-hover:-translate-y-2 dark:border-stone-700 dark:shadow-black/50">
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
    <div className="p-3 pb-0">
      <div className="relative h-52 overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-stone-100 to-stone-200 dark:from-stone-800 dark:to-stone-950">
        {!cover && <Placeholder project={project} />}
        {cover && isVertical(cover) && <PhoneFrame image={cover} alt={alt} />}
        {cover && !isVertical(cover) && <FullCover image={cover} alt={alt} />}
      </div>
    </div>
  );
};

export default ProjectCover;
