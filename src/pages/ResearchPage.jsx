import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, ExternalLink, FileText } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import Lightbox from '../components/Lightbox';
import { Reveal } from '../components/Reveal';
import { researchPaper } from '../data/research';
import { siteConfig } from '../data/siteConfig';

export default function ResearchPage() {
  const [lightboxItem, setLightboxItem] = useState(null);

  const scholarlySchema = {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: researchPaper.title,
    author: { '@type': 'Person', name: researchPaper.author },
    datePublished: '2027-01-08',
    keywords: researchPaper.keywords.join(', '),
    url: `${siteConfig.domain}/research`,
  };

  return (
    <div className="bg-[#101010] text-[#F4F3EE] pt-[72px]">
      <SEOHead
        title="Research & Publications"
        description={researchPaper.title}
        path="/research"
        structuredData={scholarlySchema}
      />

      <section className="bg-[#101010] border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <Breadcrumbs items={[{ label: 'Research & Publications' }]} />

          <div className="max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="uppercase tracking-[0.18em] px-3 py-1.5 border border-[#9AA082]/55 text-[#D5D8C7]">
                {researchPaper.status}
              </span>
              <span className="text-[#A6A59E]">Author: {researchPaper.author}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-light leading-[1.14] tracking-[-0.025em]">
              {researchPaper.title}
            </h1>

            <p className="text-base text-[#C4C2BA] leading-[1.82]">{researchPaper.abstract}</p>

            <div className="flex flex-wrap gap-2 pt-2">
              {researchPaper.keywords.map((kw) => (
                <span
                  key={kw}
                  className="text-[11px] px-2.5 py-1 border border-white/15 text-[#C7C5BD]"
                >
                  {kw}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href={researchPaper.pdfUrl}
                download={researchPaper.pdfFilename}
                className="inline-flex items-center gap-2.5 bg-[#F4F3EE] text-[#101010] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#E5E3DA] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Manuscript PDF</span>
              </a>
              <a
                href={researchPaper.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/25 px-5 py-3.5 text-xs uppercase tracking-[0.18em] text-[#F4F3EE] hover:border-white/60 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Open PDF in Browser</span>
              </a>
              <Link
                to={researchPaper.caseStudyUrl}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#D5D8C7] hover:text-white ml-2"
              >
                <span>GreenTrack Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#151515] border-b border-white/10 studio-grain">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-5 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9AA082]">
                Research Objectives
              </p>
              <h2 className="font-display text-3xl font-light text-[#F4F3EE]">
                Methodological rigor &amp; transparency.
              </h2>
              <ul className="space-y-3 text-sm text-[#B8B6AE] leading-relaxed">
                {researchPaper.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#9AA082] shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-6">
              <div className="bg-[#1A1A18] border border-white/10 p-6 sm:p-8 space-y-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#9AA082]">
                  Evaluation Design
                </p>
                <p className="text-[15px] text-[#D3D1C9] leading-relaxed">
                  {researchPaper.methodology.design}
                </p>
                <p className="text-sm text-[#A6A59E] leading-relaxed">
                  {researchPaper.methodology.instrument}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {researchPaper.methodology.sessions.map((s) => (
                    <div key={s.date} className="bg-[#121211] p-4 border border-white/10">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#8E8D85]">
                        {s.date}
                      </p>
                      <p className="font-display text-xl text-[#F4F3EE] mt-1">
                        n = {s.count}{' '}
                        <span className="text-xs text-[#9AA082]">({s.share})</span>
                      </p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[#8E8D85]">{researchPaper.methodology.demographics}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#101010] border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9AA082]">
                Quantitative &amp; Qualitative Triangulation
              </p>
              <h2 className="font-display text-3xl font-light text-[#F4F3EE]">
                Construct statistics &amp; thematic prevalence.
              </h2>

              <div className="bg-[#181816] border border-white/10 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-white/10 text-[11px] uppercase tracking-[0.16em] text-[#9AA082]">
                    <tr>
                      <th className="p-4">Dimension</th>
                      <th className="p-4">Mean</th>
                      <th className="p-4">SD</th>
                      <th className="p-4">α</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {researchPaper.dimensions.map((d) => (
                      <tr key={d.name}>
                        <td className="p-4 font-medium text-[#F4F3EE]">{d.name}</td>
                        <td className="p-4">{d.mean.toFixed(2)}</td>
                        <td className="p-4 text-[#A6A59E]">{d.sd.toFixed(2)}</td>
                        <td className="p-4 text-[#A6A59E]">{d.alpha}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-[#181816] border border-white/10 p-6 space-y-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#9AA082]">
                  Inductive Thematic Analysis (128 Open-Ended Entries)
                </p>
                <div className="space-y-3.5">
                  {researchPaper.themes.map((t) => (
                    <div key={t.code} className="space-y-1">
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="font-medium text-[#F4F3EE]">
                          {t.code}. {t.label}
                        </span>
                        <span className="text-[#9A9991] shrink-0">
                          {t.count}/32 ({t.percent.toFixed(1)}%)
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-white/10 overflow-hidden">
                        <div className="h-full bg-[#9AA082]" style={{ width: `${t.percent}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxItem({
                    title: 'GreenTrack Quantitative Item-Level Results (N = 32)',
                    category: 'Empirical Findings',
                    image: researchPaper.images.quantitative,
                    description:
                      'Mean ratings with ±1 SD and 5-point Likert response distributions across all 19 questionnaire statements.',
                  })
                }
                className="w-full bg-[#F7F6F2] border border-white/15 p-4 cursor-pointer hover:border-[#9AA082] transition-colors"
              >
                <img
                  src={researchPaper.images.quantitative}
                  alt="Mean ratings and response distributions across 19 Likert items for GreenTrack evaluation"
                  loading="lazy"
                  className="w-full h-auto"
                />
              </button>
              <p className="text-xs text-[#8E8D85]">
                Fig. 5 &amp; 6 from the manuscript — click to inspect full quantitative charts.
              </p>
            </Reveal>
          </div>

          <div className="space-y-5">
            <h3 className="font-display text-2xl font-light text-[#F4F3EE]">
              Findings Mapped to Research Questions (RQ1–RQ5)
            </h3>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {researchPaper.researchQuestions.map((rq) => (
                <div key={rq.id} className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-5">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#9AA082] font-medium">
                      {rq.id}
                    </span>
                    <p className="font-display text-base font-medium text-[#F4F3EE] mt-1">
                      {rq.question}
                    </p>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-sm text-[#B8B6AE] leading-relaxed">{rq.finding}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-4">
            <a
              href={researchPaper.pdfUrl}
              download={researchPaper.pdfFilename}
              className="inline-flex items-center gap-2 bg-[#F4F3EE] text-[#101010] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#E5E3DA] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Complete Paper (PDF)</span>
            </a>
            <a
              href={researchPaper.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#D3D1C9] hover:text-[#9AA082]"
            >
              <span>Inspect GreenTrack Codebase</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
