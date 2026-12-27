import { ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import ContactForm from '../components/ContactForm';
import { Reveal } from '../components/Reveal';
import { siteConfig } from '../data/siteConfig';

export default function ContactPage() {
  return (
    <div className="bg-[#101010] text-[#F4F3EE] pt-[72px]">
      <SEOHead
        title="Contact"
        description="Get in touch with Bishant Prasad Bidari in Kathmandu, Nepal for career opportunities, cloud & technology consulting, freelance projects, or research collaboration."
        path="/contact"
      />

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <Breadcrumbs items={[{ label: 'Contact' }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9AA082]">
                Start a Conversation
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-light leading-[1.08] tracking-[-0.03em] text-[#F4F3EE]">
                Good ideas deserve{' '}
                <span className="font-editorial italic font-normal text-[#C7C5BD]">
                  to be built.
                </span>
              </h1>
              <p className="text-base text-[#A6A59E] leading-relaxed">
                Have a project, a cloud or infrastructure opportunity, a research idea, or something
                worth exploring? I welcome direct, thoughtful messages.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/12 text-sm">
              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#9AA082] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#8E8D85]">Email</p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-[#F4F3EE] font-medium hover:text-[#9AA082] transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#9AA082] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#8E8D85]">Location</p>
                  <p className="text-[#F4F3EE] font-medium">{siteConfig.contact.location}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-3">
                <a
                  href={siteConfig.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-xs uppercase tracking-[0.18em] text-[#F4F3EE] font-medium pb-1"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#9AA082]" />
                </a>
                <a
                  href={siteConfig.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-xs uppercase tracking-[0.18em] text-[#F4F3EE] font-medium pb-1"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#9AA082]" />
                </a>
                <a
                  href={siteConfig.cvPath}
                  download={siteConfig.cvFilename}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#A6A59E] hover:text-[#F4F3EE]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>CV (PDF)</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
              {siteConfig.collaborationCategories.map((cat) => (
                <div key={cat.index} className="bg-[#181816] border border-white/10 p-4 space-y-1">
                  <p className="text-[10px] tracking-[0.2em] text-[#9AA082]">{cat.index}</p>
                  <p className="font-display text-sm font-normal text-[#F4F3EE]">{cat.title}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
