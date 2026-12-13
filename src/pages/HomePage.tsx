import {useMemo, useRef, useState} from 'react';
import type {CSSProperties} from 'react';
import {Link} from 'react-router-dom';
import {motion, AnimatePresence, useScroll, useTransform} from 'motion/react';
import type {Variants} from 'motion/react';
import {ArrowRight} from 'lucide-react';
import {projectService} from '../data/projectService';
import {FeaturedProjectCard} from '../components/FeaturedProjectCard';
import {ProjectImage} from '../components/ProjectImage';
import {SeoHead} from '../components/SeoHead';
import {UwbField} from '../components/motion/UwbField';
import {Reveal} from '../components/motion/Reveal';
import {EASE} from '../components/motion/shared';

const HERO_HEADLINE = 'Engineering projects, documented with precision.';

// One orchestrated page-load sequence: eyebrow -> headline words -> copy -> actions -> preview.
const heroContainer: Variants = {
  hidden: {},
  show: {transition: {staggerChildren: 0.09, delayChildren: 0.05}},
};
const heroItem: Variants = {
  hidden: {opacity: 0, y: 18},
  show: {opacity: 1, y: 0, transition: {duration: 0.6, ease: EASE}},
};
const headlineContainer: Variants = {
  hidden: {},
  show: {transition: {staggerChildren: 0.055}},
};
const headlineWord: Variants = {
  hidden: {y: '110%'},
  show: {y: 0, transition: {duration: 0.75, ease: EASE}},
};

export function HomePage() {
  const allProjects = useMemo(() => projectService.getAllProjects(), []);
  // Show only a curated few projects on the main landing page;
  // full project discovery lives on the dedicated /projects page.
  const curatedFeatured = useMemo(() => projectService.getFeaturedProjects().slice(0, 2), []);
  const recentProjects = useMemo(() => projectService.getRecentProjects(2), []);

  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const activeHeroProject = curatedFeatured[activeHeroIndex] ?? allProjects[0];

  // The hero photo drifts slightly slower than the page as you scroll away from it.
  const heroRef = useRef<HTMLElement>(null);
  const {scrollYProgress} = useScroll({target: heroRef, offset: ['start start', 'end start']});
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  return (
    <main id="top" className="overflow-x-clip">
      <SeoHead
        title="ProjectHub — Engineering Showcase by vnitrnd"
        description="Explore engineering projects and structured technical documentation from the vnitrnd GitHub organization."
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'ProjectHub',
          description:
            'Engineering portfolio and dynamic technical documentation showcase for systems developed under vnitrnd.',
          publisher: {
            '@type': 'Organization',
            name: 'vnitrnd',
            url: 'https://github.com/vnitrnd',
          },
        }}
      />

      {/* Hero Section */}
      <section ref={heroRef} className="bg-[#06070A] text-white border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            <motion.div
              variants={heroContainer}
              initial="hidden"
              animate="show"
              className="lg:col-span-6 flex flex-col justify-between"
            >
              <div>
                <motion.p
                  variants={heroItem}
                  className="text-xs font-mono tracking-wide text-[#93C5FD]"
                >
                  ProjectHub · vnitrnd
                </motion.p>

                <motion.h1
                  variants={headlineContainer}
                  className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold tracking-tight leading-[1.08] text-white text-balance"
                >
                  {HERO_HEADLINE.split(' ').map((word, i, words) => (
                    <span key={`${word}-${i}`}>
                      <span className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
                        <motion.span variants={headlineWord} className="inline-block">
                          {word}
                        </motion.span>
                      </span>
                      {i < words.length - 1 ? ' ' : null}
                    </span>
                  ))}
                </motion.h1>

                <motion.p
                  variants={heroItem}
                  className="mt-6 text-base lg:text-lg leading-relaxed text-[#A1A1AA] max-w-xl"
                >
                  ProjectHub presents technical systems built under the vnitrnd GitHub
                  organization—bringing architecture diagrams, implementation notes, and direct
                  repository access together in one curated showcase.
                </motion.p>

                <motion.div variants={heroItem} className="mt-9 flex flex-wrap items-center gap-4">
                  <Link
                    to="/projects"
                    className="group btn-shine inline-flex items-center gap-2 min-h-[44px] px-6 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              </div>

              {/* Interactive Featured Preview Switcher */}
              {curatedFeatured.length > 0 && activeHeroProject && (
                <motion.div variants={heroItem} className="mt-12 pt-8 border-t border-white/[0.08]">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-xs font-mono text-[#A1A1AA]">
                      Selected Project Preview
                    </span>
                    <div
                      className="flex items-center gap-1.5"
                      role="tablist"
                      aria-label="Selected project preview selector"
                    >
                      {curatedFeatured.map((proj, idx) => (
                        <button
                          key={proj.id}
                          type="button"
                          role="tab"
                          aria-selected={idx === activeHeroIndex}
                          onClick={() => setActiveHeroIndex(idx)}
                          className={`relative px-2.5 py-1 text-xs font-mono rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            idx === activeHeroIndex
                              ? 'text-[#06070A] font-medium'
                              : 'text-[#A1A1AA] hover:text-white bg-white/[0.05]'
                          }`}
                        >
                          {idx === activeHeroIndex && (
                            <motion.span
                              layoutId="hero-preview-pill"
                              aria-hidden="true"
                              className="absolute inset-0 rounded-md bg-white"
                              transition={{type: 'spring', stiffness: 500, damping: 38}}
                            />
                          )}
                          <span className="relative">0{idx + 1}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeHeroProject.id}
                      initial={{opacity: 0, y: 6}}
                      animate={{opacity: 1, y: 0}}
                      exit={{opacity: 0, y: -6}}
                      transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                      className="rounded-xl bg-white/[0.04] border border-white/[0.08] p-4 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-white truncate">
                          {activeHeroProject.title}
                        </p>
                        <p className="mt-1 text-xs text-[#A1A1AA] truncate">
                          {activeHeroProject.technologies.slice(0, 4).join(' · ')}
                        </p>
                      </div>
                      <Link
                        to={`/projects/${activeHeroProject.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#93C5FD] hover:text-white whitespace-nowrap shrink-0"
                      >
                        <span>Open</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              )}
            </motion.div>

            {/* Hero Visual Showcase */}
            <motion.div
              initial={{opacity: 0, clipPath: 'inset(6% 6% 6% 6% round 28px)'}}
              animate={{opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)'}}
              transition={{duration: 1, delay: 0.15, ease: EASE}}
              className="lg:col-span-6 flex"
            >
              <div className="relative w-full rounded-2xl overflow-hidden border border-white/[0.1] bg-[#111318] shadow-[0_24px_64px_-24px_rgba(0,0,0,0.8)] aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[460px]">
                <motion.div
                  style={{y: photoY}}
                  initial={{scale: 1.26}}
                  animate={{scale: 1.12}}
                  transition={{duration: 1.8, ease: EASE}}
                  className="absolute inset-0"
                >
                  <ProjectImage
                    src="/src/assets/images/hero_engineering_studio_1796275871933.jpg"
                    alt="Minimalist engineering workbench showing laptop code, custom prototype PCB, and optical vision module"
                    title="ProjectHub Engineering Studio"
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-[#06070A]/35 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

                {/* Live UWB ranging overlay — hover to steer the rover. */}
                <motion.div
                  initial={{opacity: 0}}
                  animate={{opacity: 1}}
                  transition={{duration: 1.4, delay: 0.9}}
                  className="absolute inset-x-0 top-0 bottom-[88px]"
                >
                  <UwbField variant="hero" />
                </motion.div>

                <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-mono text-[#D4D4D8]">
                      Software · Hardware · Embedded Control
                    </p>
                    <p className="mt-1 font-display text-sm font-medium text-white">
                      Structured technical documentation for every release
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Curated Featured Projects (Shows only selected highlights on the main page) */}
      <section id="featured" className="bg-[#F5F5F7] py-16 sm:py-20 lg:py-24 border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-mono text-[#2563EB]">Selected Showcase</p>
              <h2 className="mt-2 font-display text-3xl lg:text-4xl font-semibold tracking-tight text-[#1D1D1F] text-balance">
                Featured Projects
              </h2>
              <p className="mt-3 text-base text-[#515154] leading-relaxed">
                A curated selection from the vnitrnd engineering catalog. Open the dedicated
                Projects directory to search, filter, and browse{' '}
                {allProjects.length === 1
                  ? 'published project documentation.'
                  : `all ${allProjects.length} documented projects.`}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="self-start md:self-auto">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#1D1D1F] bg-white hover:bg-[#E8E8ED] border border-black/[0.08] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <span>Browse All Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {curatedFeatured.map((project, index) => (
              <FeaturedProjectCard
                key={project.id}
                project={project}
                index={index}
                spanFull={curatedFeatured.length === 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Recently Added Projects (Compact Chronological Index) */}
      <section id="recent" className="bg-white py-16 sm:py-20 border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono text-[#2563EB]">Chronological Index</p>
              <h2 className="mt-2 font-display text-2xl lg:text-3xl font-semibold tracking-tight text-[#1D1D1F]">
                Recently Added
              </h2>
            </div>

            <Link
              to="/projects"
              className="group inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              <span>View all projects</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="bg-[#FBFBFD] rounded-2xl border border-black/[0.07] divide-y divide-black/[0.06] overflow-hidden">
            {recentProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{duration: 0.5, delay: index * 0.08, ease: EASE}}
                className="group relative p-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-white transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 inset-y-0 w-[3px] bg-[#2563EB] origin-top scale-y-0 transition-transform duration-300 ease-out group-hover:scale-y-100"
                />
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-8 min-w-0">
                  <time
                    dateTime={project.publishedAt}
                    className="text-xs font-mono text-[#6E6E73] tabular-nums shrink-0"
                  >
                    {project.publishedAt}
                  </time>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold text-[#1D1D1F]">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="hover:text-[#2563EB] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-[#515154] max-w-2xl">
                      {project.shortDescription}
                    </p>
                    <p className="mt-2 text-xs font-mono text-[#6E6E73]">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>
                </div>

                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
                >
                  <span>Read documentation</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About ProjectHub Section */}
      <section
        id="about"
        className="relative overflow-hidden bg-[#09090D] text-white py-16 sm:py-20 lg:py-24"
      >
        {/* Slow range-pulse rings: a quiet echo of the hero's ranging animation. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-72 h-[720px] w-[720px]"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="range-ring h-full w-full"
              style={{animationDelay: `${i * 2.33}s`, '--ring-i': i} as CSSProperties}
            />
          ))}
          <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#60A5FA]/70" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-mono text-[#93C5FD]">About ProjectHub</p>
              <h2 className="mt-3 font-display text-3xl lg:text-4xl font-semibold tracking-tight text-white text-balance">
                A unified showcase for vnitrnd engineering work.
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#A1A1AA]">
              <p>
                ProjectHub provides a clean public window into software systems, embedded
                controllers, and hardware prototypes developed under the vnitrnd GitHub
                organization.
              </p>
              <p>
                Every published project includes a showcase overview alongside its own flexible
                Markdown documentation—spanning system architecture diagrams, mathematical equations,
                setup manuals, API references, and direct repository links.
              </p>
              <p>
                Content is driven by automatic folder discovery and selective publishing flags, so
                future projects can be added simply by creating a project folder without editing
                React routes or page templates.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
