import {useMemo, useRef, useState} from 'react';
import type {CSSProperties} from 'react';
import {Link} from 'react-router-dom';
import {motion, useScroll, useTransform} from 'motion/react';
import type {Variants} from 'motion/react';
import {ArrowDown, ArrowRight, ChevronDown} from 'lucide-react';
import {projectService} from '../data/projectService';
import {ProjectStatCard} from '../components/ProjectStatCard';
import {ProjectImage} from '../components/ProjectImage';
import {SeoHead} from '../components/SeoHead';
import {UwbField} from '../components/motion/UwbField';
import {Reveal} from '../components/motion/Reveal';
import {EASE} from '../components/motion/shared';
import {PLATFORM_OPTIONS, matchesPlatform} from '../utils/platform';
import type {PlatformFilter} from '../utils/platform';

/**
 * Optional looping hero video. Drop a file into /public/videos and set e.g. '/videos/bg.mp4'.
 * While empty, the hero uses the workbench photo with the live UWB ranging overlay.
 */
const HERO_VIDEO_SRC = '';

const TITLE = 'PROJECTHUB';

// One orchestrated page-load sequence: eyebrow -> title letters -> tagline -> button.
const heroContainer: Variants = {
  hidden: {},
  show: {transition: {staggerChildren: 0.12, delayChildren: 0.1}},
};
const heroItem: Variants = {
  hidden: {opacity: 0, y: 18},
  show: {opacity: 1, y: 0, transition: {duration: 0.6, ease: EASE}},
};
const titleContainer: Variants = {
  hidden: {},
  show: {transition: {staggerChildren: 0.05}},
};
const titleLetter: Variants = {
  hidden: {y: '110%'},
  show: {y: 0, transition: {duration: 0.8, ease: EASE}},
};

export function HomePage() {
  const allProjects = useMemo(() => projectService.getAllProjects(), []);
  const [platform, setPlatform] = useState<PlatformFilter>('all');

  // Only offer filters that actually match at least one project.
  const filterOptions = useMemo(
    () =>
      PLATFORM_OPTIONS.filter(
        (opt) => opt.id === 'all' || allProjects.some((p) => matchesPlatform(p, opt.id))
      ).map((opt) => (opt.id === 'all' ? {...opt, label: 'All Projects'} : opt)),
    [allProjects]
  );
  const visibleProjects = useMemo(
    () => allProjects.filter((p) => matchesPlatform(p, platform)),
    [allProjects, platform]
  );

  // Background drifts slower than the page and the hero copy fades as you scroll away.
  const heroRef = useRef<HTMLElement>(null);
  const {scrollYProgress} = useScroll({target: heroRef, offset: ['start start', 'end start']});
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '5%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const scrollToExplore = () =>
    document.getElementById('explore')?.scrollIntoView({behavior: 'smooth'});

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

      {/* Hero: full-screen, centered title, one clear action */}
      <section
        ref={heroRef}
        className="relative isolate flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden bg-[#06070A] text-white"
      >
        <motion.div
          aria-hidden="true"
          style={{y: mediaY}}
          initial={{scale: 1.3, opacity: 0}}
          animate={{scale: 1.12, opacity: 1}}
          transition={{duration: 2, ease: EASE}}
          className="absolute inset-0 -z-10"
        >
          {HERO_VIDEO_SRC ? (
            <video
              src={HERO_VIDEO_SRC}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            />
          ) : (
            <ProjectImage
              src="/src/assets/images/hero_engineering_studio_1796275871933.jpg"
              alt=""
              title="ProjectHub Engineering Studio"
              loading="eager"
              className="h-full w-full object-cover"
            />
          )}
        </motion.div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#06070A]/70" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(6,7,10,0)_0%,rgba(6,7,10,0.8)_100%)]"
        />

        {/* Live UWB ranging overlay — move the mouse to steer the rover. */}
        <motion.div
          aria-hidden="true"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{duration: 1.6, delay: 0.8}}
          className="absolute inset-0 -z-10"
        >
          <UwbField variant="hero" />
        </motion.div>

        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="show"
          style={{opacity: contentOpacity}}
          className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 py-20 text-center sm:px-6"
        >
          <motion.p
            variants={heroItem}
            className="font-mono text-xs uppercase tracking-[0.22em] text-[#93C5FD]"
          >
            vnitrnd · Engineering Showcase
          </motion.p>

          <motion.h1
            aria-label="ProjectHub"
            variants={titleContainer}
            className="mt-5 whitespace-nowrap font-display text-[clamp(2.25rem,9vw,7.5rem)] font-semibold leading-none tracking-[0.06em] text-white"
          >
            {TITLE.split('').map((letter, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]"
              >
                <motion.span variants={titleLetter} className="inline-block">
                  {letter}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="mt-6 max-w-2xl text-base text-[#C7C9D1] sm:text-lg lg:text-xl"
          >
            Engineering projects, documented with precision.
          </motion.p>

          <motion.div variants={heroItem} className="mt-10">
            <button
              type="button"
              onClick={scrollToExplore}
              className="group btn-shine inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06070A]"
            >
              <span>Explore Projects</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
          </motion.div>
        </motion.div>

        <motion.button
          type="button"
          onClick={scrollToExplore}
          aria-label="Scroll to projects"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{delay: 1.6, duration: 0.8}}
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 cursor-pointer text-white/60 transition-colors hover:text-white"
        >
          <ChevronDown className="h-6 w-6 motion-safe:animate-bounce" />
        </motion.button>
      </section>

      {/* Explore: filter pills + stat cards */}
      <section
        id="explore"
        className="scroll-mt-16 border-b border-black/[0.06] bg-[#F5F5F7] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs text-[#2563EB]">Project Index</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1D1D1F] lg:text-4xl">
              Explore Projects
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#515154]">
              Navigate every documented system, with architecture notes, implementation details
              and direct repository access.
            </p>
          </Reveal>

          {filterOptions.length > 1 && (
            <Reveal delay={0.1} className="mt-8">
              <div
                role="group"
                aria-label="Filter projects by platform"
                className="flex flex-wrap justify-center gap-2"
              >
                {filterOptions.map((opt) => {
                  const active = opt.id === platform;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setPlatform(opt.id)}
                      className={`relative min-h-[40px] cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                        active
                          ? 'border-transparent text-white'
                          : 'border-black/[0.1] bg-white text-[#515154] hover:border-black/[0.2] hover:text-[#1D1D1F]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="explore-filter-pill"
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-[#1D1D1F]"
                          transition={{type: 'spring', stiffness: 500, damping: 38}}
                        />
                      )}
                      <span className="relative">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          )}

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, index) => (
              <ProjectStatCard key={project.id} project={project} index={index} />
            ))}
          </div>

          <Reveal className="mt-12 flex justify-center">
            <Link
              to="/projects"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-black/[0.08] bg-white px-5 py-2.5 text-sm font-medium text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED]"
            >
              <span>Open full directory with search &amp; tech filters</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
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
