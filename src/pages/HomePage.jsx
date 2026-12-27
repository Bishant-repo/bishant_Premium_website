import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Plus,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import SEOHead from '../components/SEOHead';
import HeroSection from '../components/HeroSection';
import SculptureSection from '../components/SculptureSection';
import ContactForm from '../components/ContactForm';
import Lightbox from '../components/Lightbox';
import { Reveal, SectionHeader } from '../components/Reveal';
import { siteConfig } from '../data/siteConfig';
import { experienceItems } from '../data/experience';
import { projects } from '../data/projects';
import { researchPaper } from '../data/research';
import { certifications } from '../data/certifications';
import { achievements } from '../data/achievements';
import { blogArticles } from '../data/blog';

export default function HomePage() {
  const [expandedExp, setExpandedExp] = useState(experienceItems[0].id);
  const [activeInterest, setActiveInterest] = useState(siteConfig.areasOfInterest[0].id);
  const [lightboxState, setLightboxState] = useState({ items: [], index: -1 });
  const prefersReduced = useReducedMotion();

  const featuredProjects = projects.filter((p) => p.featured);
  const homepageExperience = experienceItems.slice(0, 5);
  const homepageAchievements = achievements.filter((a) => a.featured).slice(0, 6);
  const homepageCerts = certifications.slice(0, 6);

  const openLightbox = (items, index) => setLightboxState({ items, index });
  const closeLightbox = () => setLightboxState({ items: [], index: -1 });
  const currentLightboxItem =
    lightboxState.index >= 0 ? lightboxState.items[lightboxState.index] : null;

  return (
    <div className="bg-[#F7F6F2] text-[#222222]">
      <SEOHead
        path="/"
        description="Personal portfolio of Bishant Prasad Bidari — technology professional, cloud & IT infrastructure practitioner, researcher, and founder based in Kathmandu, Nepal."
      />

      {/* SECTION 01 — DARK CINEMATIC HERO */}
      <HeroSection />

      {/* SIGNATURE INTERACTIVE 3D EXPERIENCE */}
      <SculptureSection />

      {/* SECTION 02 — PERSONAL INTRODUCTION */}
      <section className="bg-[#F7F6F2] border-b border-[#222222]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-7">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#777B64]">
                <span>02</span>
                <span className="w-6 h-px bg-[#777B64]/45" />
                <span>Personal Introduction</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-normal leading-[1.1] tracking-[-0.025em] text-[#151515]">
                Curious by nature.
                <br />
                <span className="font-editorial italic font-normal text-[#565650]">
                  Driven by possibilities.
                </span>
              </h2>

              <div className="space-y-5 text-[16px] sm:text-[17px] text-[#4A4A44] leading-[1.8] max-w-xl">
                <p>
                  I&apos;m a Business Information Management graduate with an interest in how
                  technology, people and processes come together to solve practical problems.
                </p>
                <p>
                  My journey combines technical experience across cloud and IT infrastructure,
                  entrepreneurship, applied research, and student leadership. I enjoy understanding
                  how systems work beneath the surface, building useful solutions, and turning ideas
                  into meaningful outcomes.
                </p>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-8 border-t border-[#222222]/10">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#7A7972]">Education</p>
                  <p className="text-sm text-[#222222] mt-1 font-medium">
                    BIM · Thames International College (CGPA 3.60)
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#7A7972]">Base</p>
                  <p className="text-sm text-[#222222] mt-1 font-medium">Kathmandu, Nepal</p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  id="home-cta-about"
                  className="editorial-link text-xs uppercase tracking-[0.2em] text-[#151515] font-medium pb-1"
                >
                  <span>More About Me</span>
                  <ArrowUpRight className="w-4 h-4 text-[#777B64]" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="relative max-w-[520px] lg:ml-auto">
                <div className="overflow-hidden bg-[#E9E7E1] border border-[#222222]/10">
                  <img
                    src={siteConfig.portraits.editorial}
                    alt="Editorial portrait of Bishant Prasad Bidari"
                    loading="lazy"
                    className="w-full aspect-[4/5] object-cover hover:scale-[1.02] transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="flex items-center justify-between pt-3.5 text-[11px] uppercase tracking-[0.18em] text-[#7A7972]">
                  <span>Bishant Prasad Bidari</span>
                  <span>Kathmandu, Nepal</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 03 — AREAS OF INTEREST */}
      <section className="bg-[#EFECE5] border-b border-[#222222]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <SectionHeader
                index="03"
                eyebrow="Areas of Interest"
                title="Where technical foundations meet business perspective."
                subtitle="Six interconnected domains guiding my learning, practical infrastructure work, venture building, and research."
              />
            </div>

            <div className="lg:col-span-8 divide-y divide-[#222222]/12 border-y border-[#222222]/12">
              {siteConfig.areasOfInterest.map((area) => {
                const isActive = activeInterest === area.id;
                return (
                  <div
                    key={area.id}
                    onMouseEnter={() => setActiveInterest(area.id)}
                    onClick={() => setActiveInterest(area.id)}
                    className={`py-7 sm:py-8 px-2 sm:px-4 transition-colors duration-300 cursor-pointer ${
                      isActive ? 'bg-[#F7F6F2]/75' : 'hover:bg-[#F7F6F2]/40'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-5">
                        <span className="text-xs font-medium tracking-[0.2em] text-[#777B64]">
                          {area.index}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-normal text-[#151515]">
                          {area.title}
                        </h3>
                      </div>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#7A7972] pl-9 sm:pl-0">
                        {area.tags.slice(0, 2).join(' · ')}
                      </span>
                    </div>

                    <div className="pl-0 sm:pl-10 mt-3.5 space-y-4">
                      <p className="text-[15px] text-[#52524C] leading-[1.75] max-w-2xl">
                        {area.summary}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {area.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] tracking-[0.06em] px-2.5 py-1 border border-[#222222]/12 text-[#4A4A44] bg-[#F7F6F2]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — SELECTED PROJECTS */}
      <section className="bg-[#F7F6F2] border-b border-[#222222]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-20">
            <SectionHeader
              index="04"
              eyebrow="Selected Projects"
              title="Work shaped by curiosity, architecture, and real execution."
              subtitle="From empirically evaluated sustainability software and automated AWS pipelines to private-cloud infrastructure practice and creative ventures."
            />
            <Link
              to="/projects"
              id="home-cta-projects"
              className="editorial-link text-xs uppercase tracking-[0.2em] text-[#151515] font-medium pb-1 shrink-0"
            >
              <span>Explore All Projects</span>
              <ArrowUpRight className="w-4 h-4 text-[#777B64]" />
            </Link>
          </div>

          <div className="space-y-16 lg:space-y-24">
            {featuredProjects.map((project, idx) => {
              const reversed = idx % 2 === 1;
              const primaryLink = project.caseStudyPath || project.blogPath || project.experiencePath;
              return (
                <Reveal key={project.id}>
                  <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-[#222222]/10 pt-10 lg:pt-14">
                    {/* Large Visual Composition */}
                    <div
                      className={`lg:col-span-7 overflow-hidden bg-[#E9E7E1] border border-[#222222]/10 group ${
                        reversed ? 'lg:order-2' : ''
                      }`}
                    >
                      <img
                        src={project.coverImage}
                        alt={`${project.title} — ${project.subtitle}`}
                        loading="lazy"
                        className="w-full aspect-[16/10] object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
                      />
                    </div>

                    {/* Editorial Project Details */}
                    <div className={`lg:col-span-5 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#777B64]">
                        <span>{project.category}</span>
                        <span>·</span>
                        <span>{project.status}</span>
                      </div>

                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#151515] leading-tight">
                          {project.title}
                        </h3>
                        <p className="font-editorial italic text-lg sm:text-xl text-[#565650] mt-1">
                          {project.subtitle}
                        </p>
                      </div>

                      <p className="text-[15px] text-[#52524C] leading-[1.75]">
                        {project.shortDescription}
                      </p>

                      <div className="text-xs text-[#6A6962] space-y-1 pt-1">
                        <p>
                          <span className="uppercase tracking-[0.16em] text-[#222222] font-medium">
                            Role:{' '}
                          </span>
                          {project.role}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] px-2.5 py-1 bg-[#EFECE5] text-[#42423D] border border-[#222222]/8"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-6 pt-3">
                        {primaryLink && (
                          <Link
                            to={primaryLink}
                            className="editorial-link text-xs uppercase tracking-[0.18em] text-[#151515] font-medium pb-1"
                          >
                            <span>
                              {project.caseStudyPath
                                ? 'Read Case Study'
                                : project.blogPath
                                  ? 'Read Walkthrough'
                                  : 'View Details'}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#777B64]" />
                          </Link>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#565650] hover:text-[#151515] transition-colors"
                          >
                            <span>Visit Site</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#565650] hover:text-[#151515] transition-colors"
                          >
                            <span>GitHub</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 05 — PROFESSIONAL JOURNEY */}
      <section className="bg-[#EFECE5] border-b border-[#222222]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeader
              index="05"
              eyebrow="Professional Journey"
              title="Experience grounded in hands-on learning and honest scope."
              subtitle="Select any entry to expand verified responsibilities across entrepreneurship, cloud apprenticeship, private-cloud infrastructure, and IT support."
            />
            <Link
              to="/experience"
              id="home-cta-experience"
              className="editorial-link text-xs uppercase tracking-[0.2em] text-[#151515] font-medium pb-1 shrink-0"
            >
              <span>View Full Experience</span>
              <ArrowUpRight className="w-4 h-4 text-[#777B64]" />
            </Link>
          </div>

          <div className="divide-y divide-[#222222]/12 border-y border-[#222222]/12">
            {homepageExperience.map((item) => {
              const isOpen = expandedExp === item.id;
              return (
                <div key={item.id} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => setExpandedExp(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left py-7 px-2 sm:px-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline cursor-pointer hover:bg-[#F7F6F2]/55 transition-colors"
                  >
                    <div className="md:col-span-3 flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#6E6D66]">
                      <span>{item.period}</span>
                    </div>

                    <div className="md:col-span-5">
                      <h3 className="font-display text-lg sm:text-xl font-medium text-[#151515]">
                        {item.role}
                      </h3>
                      <p className="text-sm text-[#565650] mt-0.5">{item.organization}</p>
                    </div>

                    <div className="md:col-span-3 flex items-center gap-2">
                      <span
                        className={`text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 border ${
                          item.status === 'Ongoing' || item.status === 'Active'
                            ? 'border-[#777B64] text-[#5C604C] bg-[#777B64]/10'
                            : 'border-[#222222]/15 text-[#565650]'
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="text-xs text-[#7A7972]">{item.type}</span>
                    </div>

                    <div className="md:col-span-1 flex md:justify-end">
                      <ChevronDown
                        className={`w-4 h-4 text-[#565650] transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#151515]' : ''
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 px-2 sm:px-4 md:grid md:grid-cols-12 md:gap-6">
                          <div className="hidden md:block md:col-span-3" />
                          <div className="md:col-span-9 space-y-4">
                            <p className="text-[15px] text-[#3F3F3A] leading-relaxed max-w-3xl">
                              {item.summary}
                            </p>
                            <ul className="space-y-2 text-sm text-[#565650] leading-relaxed max-w-3xl">
                              {item.highlights.map((bullet) => (
                                <li key={bullet} className="flex items-start gap-3">
                                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#777B64] shrink-0" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="flex flex-wrap items-center gap-3 pt-2">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="text-[11px] px-2.5 py-1 bg-[#F7F6F2] border border-[#222222]/10 text-[#4A4A44]"
                                >
                                  {tag}
                                </span>
                              ))}
                              {item.link && (
                                <a
                                  href={item.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#151515] underline underline-offset-4 ml-2"
                                >
                                  {item.linkLabel}
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 06 — RESEARCH & PUBLICATIONS */}
      <section className="bg-[#151515] text-[#F4F3EE] border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-7 space-y-7">
              <SectionHeader
                index="06"
                eyebrow="Research & Publications"
                title={researchPaper.shortTitle}
                dark
              />

              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="uppercase tracking-[0.18em] px-3 py-1.5 border border-[#9A9E86]/45 text-[#D5D8C7]">
                  {researchPaper.statusBadge}
                </span>
                <span className="text-[#A6A59E]">
                  Sole Author · Mixed-Methods Empirical HCI Study (N = 32)
                </span>
              </div>

              <p className="font-editorial italic text-xl sm:text-2xl text-[#E9E7E1] leading-snug">
                &ldquo;{researchPaper.title}&rdquo;
              </p>

              <p className="text-[15px] sm:text-base text-[#B8B6AE] leading-[1.8]">
                {researchPaper.abstract}
              </p>

              {/* Empirical Dimension Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                {researchPaper.dimensions.map((d) => (
                  <div
                    key={d.name}
                    className="border border-white/12 bg-white/[0.02] p-4 space-y-1.5"
                  >
                    <p className="font-display text-2xl sm:text-3xl font-light text-[#F4F3EE]">
                      {d.mean.toFixed(2)}
                      <span className="text-xs text-[#8E927B] ml-1">/ 5</span>
                    </p>
                    <p className="text-[11px] text-[#A6A59E] leading-snug">
                      {d.name.split(' (')[0]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-4">
                <Link
                  to="/research"
                  id="home-cta-research"
                  className="inline-flex items-center gap-2.5 bg-[#F7F6F2] text-[#151515] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#E9E7E1] transition-colors"
                >
                  <span>Explore Research</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={researchPaper.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/25 text-[#F4F3EE] px-5 py-3.5 text-xs uppercase tracking-[0.18em] hover:border-white/60 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Read Paper PDF</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5 space-y-6">
              <div className="border border-white/12 bg-[#1D1D1B] p-3">
                <img
                  src={researchPaper.images.presentation}
                  alt="Bishant Prasad Bidari presenting GreenTrack research"
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover"
                />
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#9E9D95] px-2 pt-3 pb-1">
                  Presenting GreenTrack · School of Information Technology
                </p>
              </div>

              <div className="border border-white/12 bg-[#1B1B19] p-6 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A9E86]">
                  Key Empirical Finding
                </p>
                <p className="text-sm text-[#D3D1C9] leading-relaxed">
                  First-time users rated calculator reliability (<strong className="text-white">M = 4.88</strong>)
                  and dashboard clarity (<strong className="text-white">M = 4.84</strong>) near ceiling, while
                  exposing a distinct <em>Value–Comprehension Dissociation</em> in carbon offsetting
                  (<strong className="text-white">M = 3.47</strong>) and strong demand for mobile access (
                  <strong className="text-white">75.0%</strong>).
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 07 — ACHIEVEMENTS, LEADERSHIP & ATHLETICS */}
      <section className="bg-[#F7F6F2] border-b border-[#222222]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeader
              index="07"
              eyebrow="Achievements & Recognition"
              title="Academic merit, competitions, leadership, and 30+ athletic medals."
              subtitle="Verified milestones captured through real award ceremonies, certificates, trophies, and campus leadership. Select any image to view in detail."
            />
            <Link
              to="/achievements"
              id="home-cta-achievements"
              className="editorial-link text-xs uppercase tracking-[0.2em] text-[#151515] font-medium pb-1 shrink-0"
            >
              <span>Full Visual Archive</span>
              <ArrowUpRight className="w-4 h-4 text-[#777B64]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {homepageAchievements.map((item, idx) => {
              const count = item.gallery ? item.gallery.length : 1;
              return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => {
                    if (item.gallery && item.gallery.length > 0) {
                      openLightbox(
                        item.gallery.map((g) => ({
                          title: g.title,
                          subtitle: item.organization,
                          category: item.category,
                          date: g.date || item.date,
                          image: g.image,
                          description: g.description || item.description,
                        })),
                        0
                      );
                    } else {
                      openLightbox(
                        homepageAchievements.map((a) => ({
                          title: a.title,
                          subtitle: a.organization,
                          category: a.category,
                          date: a.date,
                          image: a.image,
                          description: a.description,
                        })),
                        idx
                      );
                    }
                  }}
                  className="group w-full text-left bg-[#FCFBF8] border border-[#222222]/10 overflow-hidden hover:border-[#777B64]/60 transition-all duration-300 cursor-pointer flex flex-col h-full"
                >
                  <div className="relative overflow-hidden bg-[#E9E7E1] aspect-[4/3]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                    {count > 1 && (
                      <span className="absolute bottom-3 left-3 bg-[#151515]/85 text-[#F4F3EE] px-2.5 py-1 text-[10px] uppercase tracking-[0.18em]">
                        {count} Certificates &amp; Photos
                      </span>
                    )}
                    <span className="absolute top-3 right-3 w-8 h-8 bg-[#151515]/75 text-[#F4F3EE] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Plus className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#777B64]">
                        {item.category} · {item.date}
                      </p>
                      <h3 className="font-display text-lg font-medium text-[#151515] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#6A6962]">{item.organization}</p>
                    </div>
                    <p className="text-sm text-[#565650] leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </button>
              </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 08 — CERTIFICATIONS & PROFESSIONAL DEVELOPMENT */}
      <section className="bg-[#EFECE5] border-b border-[#222222]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeader
              index="08"
              eyebrow="Certifications & Credentials"
              title="Verified industry credentials and ongoing cloud specialization."
              subtitle="Clearly distinguishing completed credentials from certifications currently under preparation."
            />
            <Link
              to="/certifications"
              id="home-cta-certifications"
              className="editorial-link text-xs uppercase tracking-[0.2em] text-[#151515] font-medium pb-1 shrink-0"
            >
              <span>All Certifications</span>
              <ArrowUpRight className="w-4 h-4 text-[#777B64]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {homepageCerts.map((cert, idx) => {
              const previewableCerts = homepageCerts.filter((c) => Boolean(c.image));
              const previewIdx = previewableCerts.findIndex((c) => c.id === cert.id);
              return (
                <Reveal key={cert.id} delay={idx * 0.04}>
                  <div className="bg-[#F7F6F2] border border-[#222222]/10 p-5 sm:p-6 flex flex-col justify-between h-full space-y-5">
                    <div className="space-y-4">
                      {cert.image ? (
                        <button
                          type="button"
                          onClick={() =>
                            openLightbox(
                              previewableCerts.map((c) => ({
                                title: c.title,
                                subtitle: c.issuer,
                                category: c.category,
                                date: c.date,
                                image: c.image,
                                description: c.description,
                                verifyUrl: c.verifyUrl,
                              })),
                              previewIdx
                            )
                          }
                          className="group relative block w-full overflow-hidden bg-[#E9E7E1] border border-[#222222]/10 aspect-[16/11] cursor-pointer"
                        >
                          <img
                            src={cert.image}
                            alt={cert.title}
                            loading="lazy"
                            className="w-full h-full object-contain bg-white p-2 group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </button>
                      ) : (
                        <div className="aspect-[16/11] bg-[#E9E7E1] border border-dashed border-[#222222]/20 p-6 flex flex-col justify-between">
                          <span className="text-[10px] uppercase tracking-[0.2em] text-[#777B64]">
                            {cert.status === 'In Preparation'
                              ? 'Ongoing Preparation'
                              : 'Verified Credential'}
                          </span>
                          <p className="font-editorial italic text-xl text-[#222222]">
                            {cert.shortTitle}
                          </p>
                          <span className="text-xs text-[#6A6962]">{cert.issuer}</span>
                        </div>
                      )}

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em]">
                          <span className="text-[#777B64]">{cert.category}</span>
                          <span
                            className={
                              cert.status === 'In Preparation'
                                ? 'px-2 py-0.5 border border-[#777B64] text-[#5C604C]'
                                : 'text-[#6A6962]'
                            }
                          >
                            {cert.date}
                          </span>
                        </div>
                        <h3 className="font-display text-base sm:text-[17px] font-medium text-[#151515] leading-snug">
                          {cert.title}
                        </h3>
                        <p className="text-xs text-[#6A6962]">{cert.issuer}</p>
                      </div>
                    </div>

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#222222] hover:text-[#777B64] transition-colors pt-2 border-t border-[#222222]/10"
                      >
                        <span>Verify on Coursera</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 09 — BLOG & INSIGHTS */}
      <section className="bg-[#F7F6F2] border-b border-[#222222]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeader
              index="09"
              eyebrow="Blog & Insights"
              title="Notes on cloud engineering, systems, and building in public."
              subtitle="Practical technical documentation and reflections from my hands-on projects and ongoing cloud apprenticeship."
            />
            <Link
              to="/blog"
              id="home-cta-blog"
              className="editorial-link text-xs uppercase tracking-[0.2em] text-[#151515] font-medium pb-1 shrink-0"
            >
              <span>View All Articles</span>
              <ArrowUpRight className="w-4 h-4 text-[#777B64]" />
            </Link>
          </div>

          {blogArticles.map((article) => (
            <Reveal key={article.slug}>
              <Link
                to={`/blog/${article.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#FCFBF8] border border-[#222222]/10 p-5 sm:p-8 hover:border-[#777B64]/60 transition-colors"
              >
                <div className="lg:col-span-6 overflow-hidden bg-[#E9E7E1] border border-[#222222]/10">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover group-hover:scale-[1.02] transition-transform duration-700"
                  />
                </div>
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#777B64]">
                    <span>{article.category}</span>
                    <span>·</span>
                    <span>{article.publishedDate}</span>
                    <span>·</span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#151515] group-hover:text-[#5C604C] transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-[15px] text-[#52524C] leading-[1.75]">
                    {article.shortDescription}
                  </p>
                  <div className="pt-2">
                    <span className="editorial-link text-xs uppercase tracking-[0.18em] text-[#151515] font-medium pb-1">
                      <span>Read Full Article</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#777B64]" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SECTION 10 — LET'S WORK TOGETHER */}
      <section className="bg-[#151515] text-[#F4F3EE] border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
          <Reveal className="max-w-3xl space-y-5 mb-14 lg:mb-16">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#9A9E86]">
              <span>10</span>
              <span className="w-6 h-px bg-[#9A9E86]/45" />
              <span>Let&apos;s Work Together</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-light tracking-[-0.03em] leading-[1.08]">
              Good ideas deserve{' '}
              <span className="font-editorial italic font-normal text-[#E9E7E1]">to be built.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#B8B6AE] leading-relaxed max-w-2xl">
              Have a project, an opportunity, a research idea, or something interesting to explore?
              Let&apos;s start a conversation.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
            {siteConfig.collaborationCategories.map((cat) => (
              <div
                key={cat.index}
                className="bg-[#151515] p-7 sm:p-8 space-y-4 hover:bg-[#1C1C1A] transition-colors"
              >
                <span className="text-[11px] tracking-[0.22em] text-[#9A9E86]">{cat.index}</span>
                <h3 className="font-display text-lg font-normal text-[#F4F3EE]">{cat.title}</h3>
                <p className="text-sm text-[#A6A59E] leading-relaxed">{cat.description}</p>
              </div>
            ))}
          </div>

          <div className="pt-12 flex flex-wrap items-center gap-5">
            <a
              href="#contact-section"
              id="home-cta-conversation"
              className="inline-flex items-center gap-2.5 bg-[#F7F6F2] text-[#151515] px-7 py-4 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#E9E7E1] transition-colors"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.cvPath}
              download={siteConfig.cvFilename}
              className="inline-flex items-center gap-2 border border-white/25 text-[#F4F3EE] px-6 py-4 text-xs uppercase tracking-[0.18em] hover:border-white/60 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 11 — CONTACT */}
      <section id="contact-section" className="bg-[#F7F6F2]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-5 space-y-8">
              <SectionHeader
                index="11"
                eyebrow="Contact"
                title="Direct, thoughtful communication."
                subtitle="Always glad to connect regarding cloud & infrastructure roles, applied research, or collaborative digital projects."
              />

              <div className="space-y-4 pt-2 border-t border-[#222222]/10 text-sm">
                <div className="flex items-start gap-3.5 pt-3">
                  <Mail className="w-4 h-4 text-[#777B64] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#7A7972]">Email</p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-[#151515] hover:text-[#777B64] transition-colors font-medium"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#777B64] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#7A7972]">Location</p>
                    <p className="text-[#151515] font-medium">{siteConfig.contact.location}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 pt-3">
                  <a
                    href={siteConfig.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-xs uppercase tracking-[0.18em] text-[#151515] font-medium pb-1"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#777B64]" />
                  </a>
                  <a
                    href={siteConfig.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-xs uppercase tracking-[0.18em] text-[#151515] font-medium pb-1"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#777B64]" />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Accessible Image Lightbox */}
      <Lightbox
        item={currentLightboxItem}
        currentIndex={lightboxState.index}
        totalCount={lightboxState.items.length}
        onClose={closeLightbox}
        hasMultiple={lightboxState.items.length > 1}
        onPrev={() =>
          setLightboxState((prev) => ({
            ...prev,
            index: (prev.index - 1 + prev.items.length) % prev.items.length,
          }))
        }
        onNext={() =>
          setLightboxState((prev) => ({
            ...prev,
            index: (prev.index + 1) % prev.items.length,
          }))
        }
      />
    </div>
  );
}
