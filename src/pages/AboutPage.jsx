import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, MapPin } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import { Reveal, SectionHeader } from '../components/Reveal';
import { siteConfig } from '../data/siteConfig';

export default function AboutPage() {
  return (
    <div className="bg-[#F7F6F2] text-[#222222] pt-[72px]">
      <SEOHead
        title="About"
        description="Biography, education, philosophy, leadership, and athletics of Bishant Prasad Bidari — BIM graduate and cloud & IT infrastructure practitioner in Kathmandu, Nepal."
        path="/about"
      />

      {/* Editorial Opening */}
      <section className="border-b border-[#222222]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <Breadcrumbs items={[{ label: 'About' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-7 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#777B64]">
                Biography &amp; Perspective
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-light leading-[1.08] tracking-[-0.03em] text-[#151515]">
                Curious about how systems work—and{' '}
                <span className="font-editorial italic font-normal text-[#565650]">
                  how people thrive within them.
                </span>
              </h1>
              <div className="space-y-5 text-[16px] sm:text-[17px] text-[#4A4A44] leading-[1.82] pt-2 max-w-2xl">
                <p>
                  I am <strong>Bishant Prasad Bidari</strong>, a Business Information Management
                  graduate from Kathmandu, Nepal, building a multidisciplinary career at the
                  intersection of cloud infrastructure, technology management, entrepreneurship, and
                  applied research.
                </p>
                <p>
                  My academic training at Thames International College (Tribhuvan University) taught
                  me to read organizations as both technical architectures and human systems. That
                  dual perspective shapes how I approach engineering—whether preparing a three-node
                  Nutanix environment, automating static cloud deployments on AWS with GitHub
                  Actions, documenting infrastructure procedures, or designing and empirically
                  evaluating a sustainability platform like GreenTrack.
                </p>
                <p>
                  Outside technical work, I value discipline forged through years of competitive
                  basketball and campus athletics—earning more than 30 medals and serving as Head
                  Sports Captain and Student Council Treasurer. Sport taught me preparation,
                  composure under pressure, and the quiet responsibility of making teams work well
                  together.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href={siteConfig.cvPath}
                  download={siteConfig.cvFilename}
                  className="inline-flex items-center gap-2.5 bg-[#151515] text-[#F7F6F2] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#2A2A27] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CV</span>
                </a>
                <Link
                  to="/experience"
                  className="editorial-link text-xs uppercase tracking-[0.18em] text-[#151515] font-medium pb-1 ml-2"
                >
                  <span>Explore Experience</span>
                  <ArrowUpRight className="w-4 h-4 text-[#777B64]" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5 space-y-5">
              <div className="bg-[#E9E7E1] border border-[#222222]/10 overflow-hidden">
                <img
                  src={siteConfig.portraits.monochrome}
                  alt="Monochrome editorial portrait of Bishant Prasad Bidari"
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[#6E6D66]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#777B64]" />
                  {siteConfig.location}
                </span>
                <span>BIM · Tribhuvan University</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="bg-[#EFECE5] border-b border-[#222222]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <SectionHeader
            index="01"
            eyebrow="Education"
            title="Academic foundation in technology and management."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {siteConfig.education.map((edu) => (
              <Reveal key={edu.degree}>
                <div className="bg-[#F7F6F2] border border-[#222222]/10 p-7 sm:p-9 space-y-4 h-full">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.18em] text-[#777B64]">
                    <span>{edu.result}</span>
                    {edu.period && <span className="text-[#6E6D66]">{edu.period}</span>}
                  </div>
                  <h3 className="font-display text-2xl font-normal text-[#151515]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-[#3F3F3A]">{edu.institution}</p>
                  <p className="text-sm text-[#565650] leading-relaxed">{edu.focus}</p>
                  <p className="text-xs text-[#5C604C] pt-3 border-t border-[#222222]/10">
                    {edu.honors}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Story: Beyond Infrastructure */}
      <section className="bg-[#F7F6F2] border-b border-[#222222]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <SectionHeader
            index="02"
            eyebrow="Identity & Dimension"
            title="Speaking, leadership, athletics, and perspective."
            subtitle="Moments that shaped how I communicate, lead teams, and approach challenges."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
            <Reveal className="md:col-span-5 space-y-3">
              <div className="overflow-hidden bg-[#E9E7E1] border border-[#222222]/10">
                <img
                  src={siteConfig.portraits.speaking}
                  alt="Bishant Prasad Bidari speaking at School of Information Technology"
                  loading="lazy"
                  className="w-full aspect-[4/3.6] object-cover"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#6E6D66]">
                Technical Presentation · School of Information Technology
              </p>
            </Reveal>

            <Reveal delay={0.08} className="md:col-span-4 space-y-3">
              <div className="overflow-hidden bg-[#E9E7E1] border border-[#222222]/10">
                <img
                  src={siteConfig.portraits.kathmandu}
                  alt="Bishant Prasad Bidari overlooking Kathmandu Valley"
                  loading="lazy"
                  className="w-full aspect-[4/4.5] object-cover"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#6E6D66]">
                Kathmandu Valley · Rooted in Nepal
              </p>
            </Reveal>

            <Reveal delay={0.14} className="md:col-span-3 space-y-3">
              <div className="overflow-hidden bg-[#E9E7E1] border border-[#222222]/10">
                <img
                  src={siteConfig.portraits.formalEditorial}
                  alt="Formal portrait of Bishant Prasad Bidari"
                  loading="lazy"
                  className="w-full aspect-[4/6] object-cover"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#6E6D66]">
                Editorial Portrait
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FCFBF8] border border-[#222222]/10 p-7 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#777B64]">Direction</p>
              <h3 className="font-display text-lg font-medium text-[#151515]">
                Cloud, DevOps &amp; Solutions Architecture
              </h3>
              <p className="text-sm text-[#565650] leading-relaxed">
                Focused on growing into cloud engineering, DevOps, SRE, technical presales, and
                solution architecture roles grounded in verifiable hands-on competence.
              </p>
            </div>
            <div className="bg-[#FCFBF8] border border-[#222222]/10 p-7 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#777B64]">Leadership</p>
              <h3 className="font-display text-lg font-medium text-[#151515]">
                Campus Governance &amp; Organization
              </h3>
              <p className="text-sm text-[#565650] leading-relaxed">
                Student Council Treasurer (2024), Hult Prize Organizing Committee Member (2025), and
                Head Sports Captain coordinating 500+ participants.
              </p>
            </div>
            <div className="bg-[#FCFBF8] border border-[#222222]/10 p-7 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#777B64]">Athletics</p>
              <h3 className="font-display text-lg font-medium text-[#151515]">
                30+ Medals &amp; Competitive Basketball
              </h3>
              <p className="text-sm text-[#565650] leading-relaxed">
                Basketball Top Scorer, multi-time valley basketball champion, track &amp; field
                relay winner, and multi-sport competitor.{' '}
                <Link to="/achievements" className="underline text-[#151515]">
                  View archive
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
