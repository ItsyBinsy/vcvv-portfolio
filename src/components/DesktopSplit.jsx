// Desktop layout (1024px+): the hero stays on the left while the content scrolls on the right.
import { motion } from 'framer-motion';
import { MdDownload, MdAlternateEmail, MdArrowOutward } from 'react-icons/md';
import { heroData, projectsData, skillsData, certificationsData, contactData } from '../utils/data';
import { iconMap } from '../utils/iconMap';
import { useDarkMode } from '../context/DarkModeContext';
import TechTag from './TechTag';

// Stays narrower than the photo's own shape, so the edges of the gown are never exposed
export const SPLIT_PANEL_WIDTH = 'clamp(340px, 60vh, 44vw)';

// Featured first. Matched by the start of the title, so a longer subtitle can change freely
const SHOWCASE = ['HMBITS', 'The Learning Library', 'StudAI'].map(start => projectsData.findIndex(p => p.title.startsWith(start)));

const Reveal = ({ children, className = '' }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

const SectionHead = ({ title, action, onAction }) => (
  <div className="flex items-end justify-between gap-4 mb-6">
    <h2 className="font-display font-normal text-3xl xl:text-4xl text-gray-900 dark:text-white leading-none text-balance">{title}</h2>
    {action && (
      <button onClick={onAction} className="whitespace-nowrap text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors">
        {action} →
      </button>
    )}
  </div>
);

const ProjectTile = ({ project, onClick, featured = false }) => (
  <button type="button" onClick={onClick} className={`group flex flex-col justify-start w-full text-left ${featured ? 'flex-1 min-h-0' : ''}`}>
    <div className={`w-full rounded-2xl overflow-hidden bg-gray-100 dark:bg-white/6 ${featured ? 'flex-1 min-h-0' : 'aspect-[16/9]'}`}>
      {project.images?.[0] && (featured ? (
        // The whole slide stays visible. Each side stretches the slide's own edge, so the background carries on
        <div className="relative w-full h-full flex justify-center">
          {['left', 'right'].map(side => (
            <div
              key={side}
              aria-hidden="true"
              className={`absolute inset-y-0 w-1/2 ${side === 'left' ? 'left-0' : 'right-0'}`}
              style={{ backgroundImage: `url("${project.images[0]}")`, backgroundSize: '8000% 100%', backgroundPosition: side }}
            />
          ))}
          <img src={project.images[0]} alt="" className="relative h-full max-w-full aspect-[16/9] object-contain" />
        </div>
      ) : (
        <img src={project.images[0]} alt="" loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
      ))}
    </div>
    <p className={`mt-3 font-bold text-gray-900 dark:text-white leading-tight ${featured ? 'text-2xl' : 'text-base line-clamp-2'}`}>{project.title}</p>
    <p className={`text-sm text-gray-500 dark:text-gray-400 mt-1 ${featured ? '' : 'truncate'}`}>{project.role}</p>
    <div className="flex gap-1.5 mt-2 flex-wrap">
      {project.tech.slice(0, featured ? 5 : 3).map(t => <TechTag key={t} size="sm">{t}</TechTag>)}
    </div>
  </button>
);

const DesktopSplit = ({ onOpenProject, onOpenSkills, onOpenCerts, inactive }) => {
  const { isDarkMode } = useDarkMode();
  const [featured, ...others] = SHOWCASE;
  const skillCount = skillsData.categories.reduce((s, c) => s + c.skills.length, 0);

  return (
    <div className="flex items-start" style={{ pointerEvents: inactive ? 'none' : 'auto', '--panel': SPLIT_PANEL_WIDTH }}>
      {/* Left: the mobile hero, always in view */}
      <aside className="sticky top-0 h-screen flex-shrink-0 overflow-hidden" style={{ width: 'var(--panel)' }}>
        <img
          src={isDarkMode ? heroData.image.dark : heroData.image.light}
          alt={heroData.name}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="relative h-full flex flex-col justify-end p-8 pb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-white/70 mb-3">{heroData.tagline}</p>
          <h1 className="font-display font-normal text-white leading-[0.95] mb-4" style={{ fontSize: 'calc(var(--panel) * 0.155)' }}>
            {heroData.name}
          </h1>
          <p className="text-xl font-bold text-white leading-tight">{heroData.title}</p>
          <p className="text-sm text-white/70 mt-1" style={{ wordSpacing: '0.25em' }}>Web · Mobile · QA</p>
          <div className="border-t border-white/15 mt-4 pt-4">
            <p className="text-sm text-white/70">{heroData.education}</p>
            <p className="text-sm font-bold text-white/80">{heroData.university}</p>
          </div>
          <div className="flex gap-3 mt-5">
            <a href="/Vince_Carl_Viana_Resume.pdf" target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-full bg-yellow-500 text-gray-900 text-sm font-bold hover:-translate-y-0.5 transition-transform">
              <MdDownload /> View Resume
            </a>
            <a href={contactData.methods[0].link} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-full bg-white text-gray-900 text-sm font-bold hover:-translate-y-0.5 transition-transform">
              <MdAlternateEmail /> Message me
            </a>
          </div>
        </div>
      </aside>

      {/* Right: one thing at a time */}
      <main className="flex-1 min-w-0">
        <div className="max-w-3xl 2xl:max-w-5xl mx-auto px-8 xl:px-12 pb-40 space-y-20">
          {/* First screen: exactly one viewport, ending just above the ask bar */}
          <Reveal className="h-screen min-h-[560px] flex flex-col pt-10 pb-32 !mb-0">
            <SectionHead title="See my recent spree" action={`All ${projectsData.length} projects`} onAction={() => onOpenProject(0)} />
            <ProjectTile project={projectsData[featured]} featured onClick={() => onOpenProject(featured)} />
          </Reveal>

          <Reveal className="!mt-0">
            <div className="grid grid-cols-2 gap-x-5 gap-y-8">
              {others.map(i => <ProjectTile key={i} project={projectsData[i]} onClick={() => onOpenProject(i)} />)}
            </div>
          </Reveal>

          <Reveal>
            <SectionHead title="Check my tech" action={`All ${skillCount} skills`} onAction={onOpenSkills} />
            <div className="grid grid-cols-4 gap-y-8">
              {skillsData.featured.slice(0, 8).map(skill => {
                const Icon = iconMap[skill.icon];
                return (
                  <button type="button" key={skill.name} onClick={onOpenSkills} className="flex flex-col items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors">
                    {Icon && <Icon className="text-3xl" />}
                    <span className="text-sm font-medium">{skill.name}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal>
            <SectionHead title="Learned and earned" action={`All ${certificationsData.length}`} onAction={onOpenCerts} />
            <div className="divide-y divide-gray-200 dark:divide-white/10">
              {certificationsData.slice(0, 3).map(cert => (
                <button type="button" key={cert.name} onClick={onOpenCerts} className="w-full flex items-center gap-4 py-4 text-left">
                  {cert.badge && <img src={cert.badge} alt="" loading="lazy" className="w-11 h-11 object-contain flex-shrink-0" />}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{cert.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{cert.issuer}</p>
                  </div>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <SectionHead title="Say hey today" />
            {contactData.methods.map(m => (
              <a key={m.type} href={m.link} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between py-4 border-b border-gray-200 dark:border-white/10">
                <span className="text-xl font-semibold text-gray-800 dark:text-gray-200 group-hover:text-yellow-600 dark:group-hover:text-yellow-500 transition-colors">{m.value}</span>
                <MdArrowOutward className="text-xl text-gray-400" />
              </a>
            ))}
          </Reveal>
        </div>
      </main>
    </div>
  );
};

export default DesktopSplit;
