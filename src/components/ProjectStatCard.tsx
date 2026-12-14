import {Link} from 'react-router-dom';
import {ArrowRight, BookOpen, Cpu} from 'lucide-react';
import type {ProjectRecord} from '../types/project';
import {resolveProjectAsset} from '../utils/markdown';
import {getPrimaryPlatformLabel} from '../utils/platform';
import {ProjectImage} from './ProjectImage';
import {TiltCard} from './motion/TiltCard';
import {EASE} from './motion/shared';

interface ProjectStatCardProps {
  project: ProjectRecord;
  index?: number;
}

/**
 * "Semester card" style tile: category badge, title, quick stats, availability, and a
 * single clear "View Details" action.
 */
export function ProjectStatCard({project, index = 0}: ProjectStatCardProps) {
  const heroSrc = resolveProjectAsset(project.heroImage, project.assetMap) ?? '';
  const chapterCount = project.chapters.length;
  const techCount = project.technologies.length;

  return (
    <TiltCard
      layout="position"
      initial={{opacity: 0, y: 18}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, margin: '-40px'}}
      transition={{duration: 0.5, delay: Math.min(index * 0.07, 0.25), ease: EASE}}
      whileHover={{y: -4, transition: {duration: 0.2, ease: EASE}}}
      className="flex flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-[0_12px_36px_-24px_rgba(0,0,0,0.16)] transition-shadow duration-300 hover:shadow-[0_28px_56px_-28px_rgba(37,99,235,0.35)]"
    >
      <Link
        to={`/projects/${project.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/9] overflow-hidden bg-[#14161B]"
      >
        <ProjectImage
          src={heroSrc}
          alt=""
          title={project.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[11px] font-medium text-[#1D1D1F] backdrop-blur">
          {getPrimaryPlatformLabel(project)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-[#1D1D1F]">
          {project.title}
        </h3>

        <ul className="mb-6 mt-4 space-y-2.5 text-sm text-[#515154]">
          <li className="flex items-center gap-2.5">
            <BookOpen className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-[#1D1D1F]">{chapterCount}</strong>{' '}
              {chapterCount === 1 ? 'Chapter' : 'Chapters'}
            </span>
          </li>
          <li className="flex items-center gap-2.5">
            <Cpu className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-[#1D1D1F]">{techCount}</strong>{' '}
              {techCount === 1 ? 'Technology' : 'Technologies'}
            </span>
          </li>
          <li className="flex items-center gap-2.5">
            <span className="relative flex h-4 w-4 items-center justify-center" aria-hidden="true">
              <span className="absolute h-2 w-2 rounded-full bg-emerald-500/60 motion-safe:animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-medium text-emerald-700">Available</span>
          </li>
        </ul>

        <Link
          to={`/projects/${project.slug}`}
          aria-label={`View details: ${project.title}`}
          className="group/btn btn-shine mt-auto inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1D1D1F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
        >
          <span>View Details</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </TiltCard>
  );
}
