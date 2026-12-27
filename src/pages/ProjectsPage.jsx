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
    <div className="bg-[#101010] text-[#F4F3EE] pt-[72px]">
      <SEOHead
        title="Projects"
        description="Selected projects by Bishant Prasad Bidari including GreenTrack, automated AWS S3 GitHub Actions CI/CD deployment, Nutanix private-cloud practice, and Vayu Technology Labs."
        path="/projects"
      />

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <Breadcrumbs items={[{ label: 'Projects' }]} />

        <div className="max-w-3xl space-y-4 mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#9AA082]">Selected Work</p>
          <h1 className="font-display text-4xl sm:text-5xl font-light leading-[1.08] tracking-[-0.03em] text-[#F4F3EE]">
            Software, cloud pipelines, infrastructure practice, and{' '}
            <span className="font-editorial italic font-normal text-[#C7C5BD]">ventures.</span>
          </h1>
          <p className="text-base sm:text-[17px] text-[#A6A59E] leading-relaxed">
            Built to be expanded over the coming years—each entry documents real architecture,
            honest scope, and verifiable outcomes.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2.5 pb-10 mb-12 border-b border-white/10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={selected === cat}
              onClick={() => setSelected(cat)}
              className={`text-xs uppercase tracking-[0.16em] px-4 py-2 border transition-colors cursor-pointer ${
                selected === cat
                  ? 'bg-[#F4F3EE] text-[#101010] border-[#F4F3EE] font-medium'
                  : 'bg-transparent text-[#A6A59E] border-white/15 hover:border-white/45 hover:text-[#F4F3EE]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-12">
          {filtered.map((project) => {
            const primaryLink = project.caseStudyPath || project.blogPath || project.experiencePath;
            return (
              <article
                key={project.id}
                id={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start bg-[#181816] border border-white/10 p-5 sm:p-8"
              >
                <div className="lg:col-span-6 overflow-hidden bg-[#111110] border border-white/10">
                  <img
                    src={project.coverImage}
                    alt={`${project.title} — ${project.subtitle}`}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover"
                  />
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#9AA082]">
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
                    <h2 className="font-display text-2xl sm:text-3xl font-light text-[#F4F3EE]">
                      {project.title}
                    </h2>
                    <p className="font-editorial italic text-lg sm:text-xl text-[#C7C5BD] mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-[15px] text-[#B8B6AE] leading-[1.78]">
                    {project.shortDescription}
                  </p>

                  {project.highlights && (
                    <ul className="space-y-2 text-sm text-[#A6A59E]">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#9AA082] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2.5 py-1 bg-[#121211] border border-white/10 text-[#C7C5BD]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-white/10">
                    {primaryLink && (
                      <Link
                        to={primaryLink}
                        className="editorial-link text-xs uppercase tracking-[0.18em] text-[#F4F3EE] font-medium pb-1"
                      >
                        <span>
                          {project.caseStudyPath
                            ? 'Open Full Case Study'
                            : project.blogPath
                              ? 'Read Technical Walkthrough'
                              : 'View Infrastructure Experience'}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#9AA082]" />
                      </Link>
                    )}
                    {project.researchPath && (
                      <Link
                        to={project.researchPath}
                        className="text-xs uppercase tracking-[0.18em] text-[#A6A59E] hover:text-[#F4F3EE]"
                      >
                        Research Paper
                      </Link>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#A6A59E] hover:text-[#F4F3EE]"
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
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#A6A59E] hover:text-[#F4F3EE]"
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
