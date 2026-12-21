import { ExternalLink, Maximize2 } from 'lucide-react';
import { GithubIcon } from './icons';
import ProjectCover from './ProjectCover';

const ProjectCard = ({ project, cover, onOpen }) => {
  const hasGallery = Boolean(cover);
  const hasDetails = Boolean(
    project.role ||
      project.challenge ||
      (project.features && project.features.length > 0) ||
      (project.stackFull && project.stackFull.length > 0),
  );
  const isInteractive = hasGallery || hasDetails;

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onOpen();
    }
  };

  return (
    <article
      onClick={isInteractive ? onOpen : undefined}
      onKeyDown={isInteractive ? handleKeyDown : undefined}
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      aria-label={
        isInteractive
          ? `Ver más detalles de ${project.name}`
          : undefined
      }
      className={`group flex h-full flex-col overflow-hidden rounded-[2rem] border border-stone-200 bg-white transition-all duration-300 hover:shadow-xl hover:shadow-stone-900/5 dark:border-stone-800 dark:bg-stone-900 dark:hover:shadow-black/30 ${
        isInteractive
          ? 'cursor-pointer hover:-translate-y-1 hover:border-stone-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:hover:border-stone-600'
          : 'hover:-translate-y-1 hover:border-stone-400 dark:hover:border-stone-600'
      }`}
    >
      {/* Portada: captura enmarcada o placeholder */}
      <div className="relative">
        <ProjectCover project={project} cover={cover} />
        {isInteractive && (
          <div className="absolute inset-0 flex items-end justify-end p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="flex items-center gap-2 rounded-full bg-stone-900/90 px-4 py-2 text-xs font-medium text-white shadow-lg backdrop-blur dark:bg-white/90 dark:text-stone-900">
              <Maximize2 size={14} /> {hasGallery ? 'Ver galería' : 'Ver más'}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-grow flex-col p-6">
        <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-50">
          {project.name}
        </h3>

        <p className="mt-3 flex-grow text-sm leading-relaxed text-stone-500 line-clamp-3 dark:text-stone-400">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {(project.stack ?? []).map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-stone-100 px-3 py-1 font-mono text-xs font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.liveDemoUrl || project.githubUrl) && (
        <div className="mt-5 flex items-center gap-5 border-t border-stone-200 pt-4 dark:border-stone-800">
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 transition-colors hover:text-stone-900 dark:text-stone-300 dark:hover:text-white"
            >
              <ExternalLink size={15} /> Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 transition-colors hover:text-stone-900 dark:text-stone-300 dark:hover:text-white"
            >
              <GithubIcon size={15} /> GitHub
            </a>
          )}
        </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
