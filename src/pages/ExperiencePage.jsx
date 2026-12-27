import { useState } from 'react';
import { ExternalLink, FileCheck2, Download } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import Lightbox from '../components/Lightbox';
import { Reveal, SectionHeader } from '../components/Reveal';
import { experienceItems, technicalFoundations } from '../data/experience';
import { siteConfig } from '../data/siteConfig';

export default function ExperiencePage() {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <div className="bg-[#101010] text-[#F4F3EE] pt-[72px]">
      <SEOHead
        title="Experience"
        description="Verified professional experience, cloud apprenticeship, private-cloud infrastructure internship, IT support, and technical foundations of Bishant Prasad Bidari."
        path="/experience"
      />

      <section className="border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <Breadcrumbs items={[{ label: 'Experience' }]} />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-3xl space-y-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9AA082]">
                Professional Chronicle
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-light leading-[1.08] tracking-[-0.03em] text-[#F4F3EE]">
                Hands-on infrastructure, cloud learning, and{' '}
                <span className="font-editorial italic font-normal text-[#C7C5BD]">
                  entrepreneurial execution.
                </span>
              </h1>
              <p className="text-base sm:text-[17px] text-[#A6A59E] leading-relaxed">
                Every role below reflects verified responsibilities—clearly distinguishing ongoing
                apprenticeships, supervised internship exposure, and active entrepreneurial work.
              </p>
            </div>
            <a
              href={siteConfig.cvPath}
              download={siteConfig.cvFilename}
              className="inline-flex items-center gap-2.5 bg-[#F4F3EE] text-[#101010] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#E5E3DA] transition-colors shrink-0 self-start lg:self-auto"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Full CV</span>
            </a>
          </div>

          <div className="space-y-8">
            {experienceItems.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.04}>
                <article className="bg-[#181816] border border-white/10 p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                  <div className="lg:col-span-4 space-y-2.5">
                    <span
                      className={`inline-block text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 border ${
                        item.status === 'Ongoing' || item.status === 'Active'
                          ? 'border-[#9AA082]/60 text-[#D5D8C7] bg-[#777B64]/18'
                          : 'border-white/15 text-[#A6A59E]'
                      }`}
                    >
                      {item.status} · {item.type}
                    </span>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#9A9991] pt-1">
                      {item.period}
                    </p>
                    <p className="text-xs text-[#7D7C75]">{item.location}</p>
                  </div>

                  <div className="lg:col-span-8 space-y-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="font-display text-2xl font-light text-[#F4F3EE]">
                          {item.role}
                        </h2>
                        <p className="text-base text-[#A6A59E] mt-1">{item.organization}</p>
                      </div>
                      {item.logo && (
                        <img
                          src={item.logo}
                          alt={`${item.organization} logo`}
                          className="w-14 h-14 object-contain bg-[#F7F6F2] border border-white/15 p-1 shrink-0"
                        />
                      )}
                    </div>

                    <p className="text-[15px] text-[#D3D1C9] leading-relaxed">{item.summary}</p>

                    <ul className="space-y-2.5 text-sm text-[#A6A59E] leading-relaxed">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-3">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#9AA082] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-2.5 pt-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2.5 py-1 bg-[#121211] border border-white/10 text-[#C7C5BD]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {(item.link || item.certificateImage) && (
                      <div className="flex flex-wrap items-center gap-5 pt-3 border-t border-white/10">
                        {item.link && (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#F4F3EE] hover:text-[#9AA082]"
                          >
                            <span>{item.linkLabel}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {item.certificateImage && (
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxItem({
                                title: item.role,
                                subtitle: item.organization,
                                category: item.type,
                                date: item.period,
                                image: item.certificateImage,
                                description: item.summary,
                              })
                            }
                            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#F4F3EE] hover:text-[#9AA082] cursor-pointer"
                          >
                            <FileCheck2 className="w-3.5 h-3.5 text-[#9AA082]" />
                            <span>View Completion Letter / Certificate</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#151515] studio-grain">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <SectionHeader
            index="02"
            eyebrow="Technical Foundations"
            title="Verified capabilities across cloud, infrastructure, systems, and delivery."
            subtitle="Structured by domain without arbitrary percentage bars."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalFoundations.map((group) => (
              <Reveal key={group.category}>
                <div className="bg-[#1A1A18] border border-white/10 p-7 h-full space-y-4">
                  <h3 className="font-display text-lg font-normal text-[#F4F3EE] border-b border-white/10 pb-3">
                    {group.category}
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#B8B6AE]">
                    {group.items.map((skill) => (
                      <li key={skill} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1 h-1 rounded-full bg-[#9AA082] shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
