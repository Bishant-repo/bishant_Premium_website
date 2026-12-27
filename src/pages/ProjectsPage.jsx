import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import { projects } from '../data/projects';

export default function ProjectsPage() {
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const [selected, setSelected] = useState('All');

  const filtered =
    selected === 'All' ? projects : projects.filter((p) => p.category === selected);

  return (
    <div className="bg-[#F7F6F2] text-[#222222] pt-[72px]">
      <SEOHead
        title="Projects"
        description="Selected projects by Bishant Prasad Bidari including GreenTrack, automated AWS S3 GitHub Actions CI/CD deployment, Nutanix private-cloud practice, and Vayu Technology Labs."
        path="/projects"
      />

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <Breadcrumbs items={[{ label: 'Projects' }]} />

        <div className="max-w-3xl space-y-4 mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#777B64]">Selected Work</p>
          <h1 className="font-display text-4xl sm:text-5xl font-light leading-[1.08] tracking-[-0.03em] text-[#151515]">
            Software, cloud pipelines, infrastructure practice, and{' '}
            <span className="font-editorial italic font-normal text-[#565650]">ventures.</span>
          </h1>
          <p className="text-base sm:text-[17px] text-[#565650] leading-relaxed">
            Built to be expanded over the coming years—each entry documents real architecture,
            honest scope, and verifiable outcomes.
          </p>
        </div>

        {/* Category Filter */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2.5 pb-10 mb-12 border-b border-[#222222]/10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={selected === cat}
              onClick={() => setSelected(cat)}
              className={`text-xs uppercase tracking-[0.16em] px-4 py-2 border transition-colors cursor-pointer ${
                selected === cat
                  ? 'bg-[#151515] text-[#F7F6F2] border-[#151515]'
                  : 'bg-transparent text-[#565650] border-[#222222]/15 hover:border-[#222222]/45 hover:text-[#151515]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-16">
          {filtered.map((project) => {
            const primaryLink = project.caseStudyPath || project.blogPath || project.experiencePath;
            return (
              <article
                key={project.id}
                id={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start bg-[#FCFBF8] border border-[#222222]/10 p-5 sm:p-8"
              >
                <div className="lg:col-span-6 overflow-hidden bg-[#E9E7E1] border border-[#222222]/10">
                  <img
                    src={project.coverImage}
                    alt={`${project.title} — ${project.subtitle}`}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover"
                  />
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#777B64]">
                    <span>{project.category}</span>
                    <span>·</span>
                    <span>{project.year}</span>
                    {project.status !== project.year && (
                      <>
                        <span>·</span>
                        <span>{project.status}</span>
                      </>
                    )}
                  </div>

                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#151515]">
                      {project.title}
                    </h2>
                    <p className="font-editorial italic text-lg sm:text-xl text-[#565650] mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-[15px] text-[#4A4A44] leading-[1.78]">
                    {project.shortDescription}
                  </p>

                  {project.highlights && (
                    <ul className="space-y-2 text-sm text-[#565650]">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#777B64] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2.5 py-1 bg-[#EFECE5] text-[#42423D]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-[#222222]/10">
                    {primaryLink && (
                      <Link
                        to={primaryLink}
                        className="editorial-link text-xs uppercase tracking-[0.18em] text-[#151515] font-medium pb-1"
                      >
                        <span>
                          {project.caseStudyPath
                            ? 'Open Full Case Study'
                            : project.blogPath
                              ? 'Read Technical Walkthrough'
                              : 'View Infrastructure Experience'}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#777B64]" />
                      </Link>
                    )}
                    {project.researchPath && (
                      <Link
                        to={project.researchPath}
                        className="text-xs uppercase tracking-[0.18em] text-[#565650] hover:text-[#151515]"
                      >
                        Research Paper
                      </Link>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#565650] hover:text-[#151515]"
                      >
                        <span>Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#565650] hover:text-[#151515]"
                      >
                        <span>GitHub Repo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
