import { useState } from 'react';
import { Images, Plus } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import Lightbox from '../components/Lightbox';
import { achievements } from '../data/achievements';

export default function AchievementsPage() {
  const categories = ['All', 'Academic', 'Competitions', 'Leadership', 'Athletics'];
  const [selected, setSelected] = useState('All');
  const [lightboxState, setLightboxState] = useState({ items: [], index: -1 });

  const filtered =
    selected === 'All' ? achievements : achievements.filter((a) => a.category === selected);

  const openAchievementGallery = (achievement, startIndex = 0) => {
    if (achievement.gallery && achievement.gallery.length > 0) {
      setLightboxState({
        items: achievement.gallery.map((g) => ({
          title: g.title,
          subtitle: achievement.organization,
          category: achievement.category,
          date: g.date || achievement.date,
          image: g.image,
          description: g.description || achievement.description,
        })),
        index: startIndex,
      });
      return;
    }

    setLightboxState({
      items: [
        {
          title: achievement.title,
          subtitle: achievement.organization,
          category: achievement.category,
          date: achievement.date,
          image: achievement.image,
          description: achievement.description,
        },
      ],
      index: 0,
    });
  };

  const currentItem =
    lightboxState.index >= 0 ? lightboxState.items[lightboxState.index] : null;

  return (
    <div className="bg-[#101010] text-[#F4F3EE] pt-[72px]">
      <SEOHead
        title="Achievements, Leadership & Athletics"
        description="Complete verified archive of Bishant Prasad Bidari's Director's Merit Awards, Best Student's Award, Hack4Sustainability 2025 wins, Hult Prize Runner-Up honors, Student Council leadership, and 30+ competitive athletics medals & certificates."
        path="/achievements"
      />

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <Breadcrumbs items={[{ label: 'Achievements & Athletics' }]} />

        <div className="max-w-3xl space-y-4 mb-10">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#9AA082]">
            Visual Archive · Verified Milestones
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-light leading-[1.08] tracking-[-0.03em] text-[#F4F3EE]">
            Merit, competitions, leadership, and{' '}
            <span className="font-editorial italic font-normal text-[#C7C5BD]">
              30+ athletic medals.
            </span>
          </h1>
          <p className="text-base text-[#A6A59E] leading-relaxed">
            Every photograph, certificate, trophy, and medal in this archive represents a verified
            milestone across academics, hackathons, campus governance, and competitive sport. Select
            any card to inspect all associated certificates and photographs in the lightbox.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter achievements by category"
          className="flex flex-wrap gap-2.5 pb-10 mb-12 border-b border-white/10"
        >
          {categories.map((cat) => {
            const count =
              cat === 'All'
                ? achievements.length
                : achievements.filter((a) => a.category === cat).length;
            const isSelected = selected === cat;
            return (
              <button
                key={cat}
                id={`achievements-filter-${cat.toLowerCase()}`}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelected(cat)}
                className={`text-xs uppercase tracking-[0.16em] px-4 py-2 border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#F4F3EE] text-[#101010] border-[#F4F3EE] font-medium'
                    : 'text-[#A6A59E] border-white/15 hover:border-white/45 hover:text-[#F4F3EE]'
                }`}
              >
                {cat} <span className="opacity-65 ml-1">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item) => {
            const galleryCount = item.gallery ? item.gallery.length : 1;
            return (
              <article
                key={item.id}
                className="bg-[#181816] border border-white/10 overflow-hidden flex flex-col h-full hover:border-[#9AA082]/45 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => openAchievementGallery(item, 0)}
                  className="group relative block w-full aspect-[4/3] overflow-hidden bg-[#121210] cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                  {galleryCount > 1 && (
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-[#101010]/88 border border-white/15 text-[#F4F3EE] px-2.5 py-1 text-[10px] uppercase tracking-[0.18em]">
                      <Images className="w-3 h-3" />
                      <span>{galleryCount} Certificates &amp; Photos</span>
                    </span>
                  )}
                  <span className="absolute top-3 right-3 w-8 h-8 bg-[#101010]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Plus className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#9AA082]">
                      {item.category} · {item.date}
                    </p>
                    <h2 className="font-display text-lg font-normal text-[#F4F3EE] leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#8E8D85]">{item.organization}</p>
                    <p className="text-sm text-[#B8B6AE] leading-relaxed pt-1">
                      {item.description}
                    </p>
                  </div>

                  {galleryCount > 1 && (
                    <div className="pt-3 border-t border-white/10 space-y-2.5">
                      <div className="flex flex-wrap gap-1.5">
                        {item.gallery.map((g, gIdx) => (
                          <button
                            key={g.image}
                            type="button"
                            onClick={() => openAchievementGallery(item, gIdx)}
                            title={g.title}
                            className="w-11 h-9 overflow-hidden border border-white/15 bg-[#111110] hover:border-[#9AA082] transition-colors cursor-pointer"
                          >
                            <img
                              src={g.image}
                              alt={g.title}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => openAchievementGallery(item, 0)}
                        className="text-left text-[11px] uppercase tracking-[0.18em] text-[#F4F3EE] hover:text-[#9AA082] cursor-pointer"
                      >
                        Browse All {galleryCount} Items →
                      </button>
                    </div>
                  )}
                </div>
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
