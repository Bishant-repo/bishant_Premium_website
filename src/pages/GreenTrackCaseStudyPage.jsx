import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, FileText } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import Lightbox from '../components/Lightbox';
import { Reveal } from '../components/Reveal';
import { projects } from '../data/projects';
import { researchPaper } from '../data/research';

const apiSpec = [
  {
    layer: 'Presentation Layer',
    tech: 'HTML5, CSS3, JavaScript, Bootstrap 5, Chart.js',
    role: 'Card-based responsive views (Home, Dashboard, Log, Offset, Profile) and daily/weekly CO₂ trend charts.',
  },
  {
    layer: 'Application Layer',
    tech: 'Python 3, Flask, Session Auth, AJAX/JSON',
    role: 'Salted password hashing, server-side input validation, emission-factor CO₂ calculations, streaks/points, quizzes, and rotating eco-tips.',
  },
  {
    layer: 'Data Layer',
    tech: 'MySQL (InnoDB, utf8mb4_general_ci)',
    role: 'Normalized relational schema: users, daily_logs, emissions, carbon_credits (pledges), climate_tips, and onboarding tables.',
  },
  {
    layer: 'REST Endpoints',
    tech: '/register · /login · /log-activity · /dashboard · /credits',
    role: 'Asynchronous JSON endpoints connecting activity submission, Chart.js aggregation, and offset credit pledging (1 credit = 1,000 kg CO₂).',
  },
];

export default function GreenTrackCaseStudyPage() {
  const [lightboxItem, setLightboxItem] = useState(null);
  const project = projects.find((p) => p.id === 'greentrack');

  return (
    <div className="bg-[#F7F6F2] text-[#222222] pt-[72px]">
      <SEOHead
        title="GreenTrack Case Study"
        description="Full technical case study of GreenTrack — a gamified personal carbon footprint tracking platform built with Python Flask, MySQL, and Chart.js, evaluated empirically with N = 32 first-time users."
        path="/projects/greentrack"
      />

      {/* Header */}
      <section className="border-b border-[#222222]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <Breadcrumbs
            items={[
              { label: 'Projects', to: '/projects' },
              { label: 'GreenTrack' },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#777B64]">
                <span>Case Study</span>
                <span>·</span>
                <span>{project.year}</span>
                <span>·</span>
                <span>{project.status}</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-light leading-[1.08] tracking-[-0.03em] text-[#151515]">
                GreenTrack —{' '}
                <span className="font-editorial italic font-normal text-[#565650]">
                  making everyday carbon impact tangible.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#52524C] leading-relaxed max-w-2xl">
                {project.shortDescription}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#151515] text-[#F7F6F2] px-5 py-3 text-xs uppercase tracking-[0.18em] hover:bg-[#2A2A27] transition-colors"
              >
                <span>GitHub Repo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link
                to="/research"
                className="inline-flex items-center gap-2 border border-[#222222]/25 px-5 py-3 text-xs uppercase tracking-[0.18em] hover:border-[#151515] transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Research Study</span>
              </Link>
            </div>
          </div>

          {/* Metrics Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {project.metrics.map((m) => (
              <div key={m.label} className="bg-[#FCFBF8] border border-[#222222]/10 p-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#777B64]">{m.label}</p>
                <p className="font-display text-xl sm:text-2xl font-normal text-[#151515] mt-1.5">
                  {m.value}
                </p>
              </div>
            ))}
          </div>

          {/* Pitch Stage Hero Visual */}
          <div className="mt-10 overflow-hidden bg-[#E9E7E1] border border-[#222222]/10">
            <img
              src={project.coverImage}
              alt="Bishant Prasad Bidari pitching GreenTrack at Hult Prize Thames International College"
              className="w-full max-h-[600px] object-cover"
            />
          </div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#6E6D66] mt-3">
            Live product pitch at Thames Hult Prize On-Campus Competition (1st Runner-Up, Feb 2026)
          </p>
        </div>
      </section>

      {/* Architecture & Implemented Views */}
      <section className="bg-[#EFECE5] border-b border-[#222222]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <Reveal className="lg:col-span-5 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#777B64]">
                System Architecture
              </p>
              <h2 className="font-display text-3xl font-normal text-[#151515]">
                Decoupled four-tier client–server design.
              </h2>
              <p className="text-[15px] text-[#4A4A44] leading-[1.8]">
                GreenTrack separates raw behavioral logging (transport mode/distance, dietary
                choice, and household energy tier) from server-side emission-factor lookup tables in
                MySQL. This keeps logging fast while enabling future calibration to regional grids
                and progressive mobile delivery over the same Flask REST endpoints.
              </p>
              <div className="space-y-3 pt-2">
                {project.recognition.map((rec) => (
                  <p
                    key={rec}
                    className="text-xs text-[#3F3F3A] bg-[#F7F6F2] border-l-2 border-[#777B64] px-4 py-2.5"
                  >
                    {rec}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxItem({
                    title: 'GreenTrack Four-Tier Architecture & Relational Schema',
                    category: 'System Architecture',
                    image: project.architectureImage,
                    description:
                      'Layered presentation, Flask application, MySQL InnoDB data layer, and external offset settlement flows.',
                  })
                }
                className="w-full bg-white border border-[#222222]/10 p-4 cursor-pointer hover:border-[#777B64] transition-colors"
              >
                <img
                  src={project.architectureImage}
                  alt="GreenTrack four-tier client-server architecture and MySQL relational data model"
                  loading="lazy"
                  className="w-full h-auto"
                />
              </button>
              <p className="text-xs text-[#6E6D66]">
                Fig. 1 — Four-tier architecture and relational data model (click to enlarge).
              </p>
            </Reveal>
          </div>

          {/* Tech Stack Table */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {apiSpec.map((row) => (
              <div key={row.layer} className="bg-[#F7F6F2] border border-[#222222]/10 p-6 space-y-2">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#777B64]">{row.layer}</p>
                <p className="font-display text-base font-medium text-[#151515]">{row.tech}</p>
                <p className="text-sm text-[#52524C] leading-relaxed">{row.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implemented UI & Empirical Learnings */}
      <section className="bg-[#F7F6F2]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-6 space-y-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxItem({
                    title: 'GreenTrack Implemented Web Interface Views',
                    category: 'User Interface',
                    image: project.secondaryImage,
                    description:
                      'Dashboard CO₂ trend tracking, daily activity logging, home summary, and carbon offset pledge history.',
                  })
                }
                className="w-full bg-white border border-[#222222]/10 p-4 cursor-pointer hover:border-[#777B64] transition-colors"
              >
                <img
                  src={project.secondaryImage}
                  alt="GreenTrack implemented web interface showing dashboard, activity logging, and carbon offset views"
                  loading="lazy"
                  className="w-full h-auto"
                />
              </button>
              <p className="text-xs text-[#6E6D66]">
                Fig. 2 — Implemented dashboard, daily logging form, and carbon offset marketplace (click to enlarge).
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#777B64]">
                From Prototype to Evidence
              </p>
              <h2 className="font-display text-3xl font-normal text-[#151515]">
                What real first-time users revealed.
              </h2>
              <p className="text-[15px] text-[#4A4A44] leading-[1.8]">
                Rather than stopping at developer verification, I ran a mixed-methods empirical
                evaluation with <strong>N = 32 verified first-time users</strong> across three
                sessions. While visual clarity and calculation reliability earned near-ceiling
                scores, qualitative feedback exposed concrete engineering priorities for the next
                release:
              </p>

              <div className="space-y-4 pt-2">
                {researchPaper.designRecommendations.map((rec, i) => (
                  <div key={rec.title} className="border-t border-[#222222]/10 pt-4">
                    <p className="font-display text-base font-medium text-[#151515]">
                      0{i + 1}. {rec.title}
                    </p>
                    <p className="text-sm text-[#565650] leading-relaxed mt-1">{rec.detail}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  to="/research"
                  className="editorial-link text-xs uppercase tracking-[0.2em] text-[#151515] font-medium pb-1"
                >
                  <span>Read Full Empirical Evaluation &amp; Paper</span>
                  <ArrowUpRight className="w-4 h-4 text-[#777B64]" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
