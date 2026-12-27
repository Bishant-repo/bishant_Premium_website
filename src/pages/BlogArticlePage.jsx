import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import Lightbox from '../components/Lightbox';
import { blogArticles } from '../data/blog';
import { siteConfig } from '../data/siteConfig';

export default function BlogArticlePage() {
  const { slug } = useParams();
  const [lightboxItem, setLightboxItem] = useState(null);
  const article = blogArticles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="bg-[#F7F6F2] text-[#222222] pt-[120px] pb-24 px-6 text-center">
        <h1 className="font-display text-3xl mb-4">Article not found</h1>
        <Link to="/blog" className="underline text-sm uppercase tracking-[0.18em]">
          Return to Blog
        </Link>
      </div>
    );
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.shortDescription,
    datePublished: article.isoDate,
    author: { '@type': 'Person', name: article.author },
    image: `${siteConfig.domain}${article.coverImage}`,
    url: `${siteConfig.domain}/blog/${article.slug}`,
  };

  return (
    <div className="bg-[#F7F6F2] text-[#222222] pt-[72px]">
      <SEOHead
        title={article.title}
        description={article.shortDescription}
        path={`/blog/${article.slug}`}
        type="article"
        structuredData={articleSchema}
      />

      <article className="max-w-[920px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <Breadcrumbs
          items={[
            { label: 'Blog', to: '/blog' },
            { label: article.category },
          ]}
        />

        <header className="space-y-5 pb-10 border-b border-[#222222]/12">
          <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#777B64]">
            <span>{article.category}</span>
            <span>·</span>
            <span>{article.publishedDate}</span>
            <span>·</span>
            <span>{article.readingTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.14] tracking-[-0.025em] text-[#151515]">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-[#565650] leading-relaxed">
            {article.shortDescription}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs text-[#6E6D66]">
            <span>Written by {article.author}</span>
            {article.links && (
              <div className="flex flex-wrap gap-5">
                {article.links.github && (
                  <a
                    href={article.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 uppercase tracking-[0.16em] text-[#151515] hover:text-[#777B64]"
                  >
                    <span>GitHub Repo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {article.links.live && (
                  <a
                    href={article.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 uppercase tracking-[0.16em] text-[#151515] hover:text-[#777B64]"
                  >
                    <span>Live S3 Endpoint</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </header>

        {/* Article Sections */}
        <div className="py-12 space-y-12">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-5">
              <h2 className="font-display text-2xl font-normal text-[#151515]">
                {section.heading}
              </h2>

              {section.paragraphs?.map((p) => (
                <p key={p} className="text-[16px] text-[#3F3F3A] leading-[1.85]">
                  {p}
                </p>
              ))}

              {section.bullets && (
                <ul className="space-y-2.5 text-[15px] text-[#4A4A44] leading-relaxed pl-1">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#777B64] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.code && (
                <div className="bg-[#151515] text-[#F4F3EE] border border-[#222222]/15 overflow-x-auto">
                  <div className="px-4 py-2 border-b border-white/10 text-[10px] uppercase tracking-[0.2em] text-[#9A9E86]">
                    {section.code.language}
                  </div>
                  <pre className="p-5 text-xs sm:text-[13px] leading-relaxed font-mono overflow-x-auto">
                    <code>{section.code.content}</code>
                  </pre>
                </div>
              )}

              {section.figures && (
                <div
                  className={`grid grid-cols-1 ${
                    section.figures.length > 1 ? 'sm:grid-cols-2' : ''
                  } gap-5 pt-2`}
                >
                  {section.figures.map((fig) => (
                    <figure
                      key={fig.src}
                      className="bg-white border border-[#222222]/12 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxItem({
                            title: fig.caption,
                            category: article.category,
                            image: fig.src,
                          })
                        }
                        className="block w-full cursor-pointer"
                      >
                        <img
                          src={fig.src}
                          alt={fig.caption}
                          loading="lazy"
                          className="w-full h-auto object-cover hover:opacity-95 transition-opacity"
                        />
                      </button>
                      <figcaption className="px-4 py-3 text-xs text-[#6E6D66] border-t border-[#222222]/10 bg-[#FCFBF8]">
                        {fig.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}

              {section.afterParagraphs?.map((p) => (
                <p key={p} className="text-[16px] text-[#3F3F3A] leading-[1.85]">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <footer className="pt-8 border-t border-[#222222]/12 flex items-center justify-between">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#151515] hover:text-[#777B64]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>
        </footer>
      </article>

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
