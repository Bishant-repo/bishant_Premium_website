import { useState } from 'react';
import { ExternalLink, Plus } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import Lightbox from '../components/Lightbox';
import { certifications } from '../data/certifications';

export default function CertificationsPage() {
  const categories = ['All', 'Cloud & Infrastructure', 'Systems & IT', 'Management', 'Software & Learning', 'In Preparation'];
  const [selected, setSelected] = useState('All');
  const [lightboxState, setLightboxState] = useState({ items: [], index: -1 });

  const filtered =
    selected === 'All'
      ? certifications
      : selected === 'In Preparation'
        ? certifications.filter((c) => c.status === 'In Preparation')
        : certifications.filter((c) => c.category === selected);

  const previewable = filtered.filter((c) => Boolean(c.image));
  const currentItem =
    lightboxState.index >= 0 ? lightboxState.items[lightboxState.index] : null;

  return (
    <div className="bg-[#F7F6F2] text-[#222222] pt-[72px]">
      <SEOHead
        title="Certifications"
        description="Verified industry certifications of Bishant Prasad Bidari including Nutanix NCP-MCI 7, NCA 7, Google IT Support, Google Project Management, Duke Java Honors, and ongoing AWS Solutions Architect preparation."
        path="/certifications"
      />

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <Breadcrumbs items={[{ label: 'Certifications' }]} />

        <div className="max-w-3xl space-y-4 mb-10">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#777B64]">
            Verified Credentials
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-light leading-[1.08] tracking-[-0.03em] text-[#151515]">
            Certifications &amp;{' '}
            <span className="font-editorial italic font-normal text-[#565650]">
              professional development.
            </span>
          </h1>
          <p className="text-base text-[#565650] leading-relaxed">
            Every earned credential is presented with accurate issue dates and verification links
            where applicable. Ongoing certifications such as AWS Solutions Architect – Associate are
            explicitly distinguished as under preparation.
          </p>
        </div>

        {/* Filter Bar */}
        <div
          role="group"
          aria-label="Filter certifications by category"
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
                  : 'text-[#565650] border-[#222222]/15 hover:border-[#222222]/45 hover:text-[#151515]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((cert) => {
            const pIdx = previewable.findIndex((c) => c.id === cert.id);
            return (
              <article
                key={cert.id}
                className="bg-[#FCFBF8] border border-[#222222]/10 p-6 flex flex-col justify-between h-full space-y-5"
              >
                <div className="space-y-4">
                  {cert.image ? (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxState({
                          items: previewable.map((c) => ({
                            title: c.title,
                            subtitle: c.issuer,
                            category: c.category,
                            date: c.date,
                            image: c.image,
                            description: c.description,
                            verifyUrl: c.verifyUrl,
                          })),
                          index: pIdx,
                        })
                      }
                      className="group relative block w-full overflow-hidden bg-white border border-[#222222]/10 aspect-[16/11] cursor-pointer"
                    >
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        className="w-full h-full object-contain p-2 group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <span className="absolute top-2.5 right-2.5 w-7 h-7 bg-[#151515]/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Plus className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  ) : (
                    <div className="aspect-[16/11] bg-[#EFECE5] border border-dashed border-[#222222]/20 p-6 flex flex-col justify-between">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#777B64]">
                        {cert.status}
                      </span>
                      <p className="font-editorial italic text-2xl text-[#222222]">
                        {cert.shortTitle}
                      </p>
                      <span className="text-xs text-[#6A6962]">{cert.issuer}</span>
                    </div>
                  )}

                  <div className="space-y-2">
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
                    <h2 className="font-display text-lg font-medium text-[#151515] leading-snug">
                      {cert.title}
                    </h2>
                    <p className="text-xs text-[#6A6962]">{cert.issuer}</p>
                    <p className="text-sm text-[#52524C] leading-relaxed pt-1">
                      {cert.description}
                    </p>
                  </div>
                </div>

                {cert.verifyUrl && (
                  <div className="pt-3 border-t border-[#222222]/10 flex items-center justify-between text-xs">
                    <span className="text-[#7A7972]">ID: {cert.credentialId}</span>
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 uppercase tracking-[0.16em] text-[#151515] hover:text-[#777B64]"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <Lightbox
        item={currentItem}
        currentIndex={lightboxState.index}
        totalCount={lightboxState.items.length}
        onClose={() => setLightboxState({ items: [], index: -1 })}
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
