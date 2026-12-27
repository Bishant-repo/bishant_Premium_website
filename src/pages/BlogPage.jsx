import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import { Reveal } from '../components/Reveal';
import { blogArticles } from '../data/blog';

export default function BlogPage() {
  return (
    <div className="bg-[#F7F6F2] text-[#222222] pt-[72px]">
      <SEOHead
        title="Blog & Insights"
        description="Articles and technical walkthroughs by Bishant Prasad Bidari on cloud computing, AWS, Linux, DevOps, infrastructure, and research."
        path="/blog"
      />

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <Breadcrumbs items={[{ label: 'Blog & Insights' }]} />

        <div className="max-w-3xl space-y-4 mb-14">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#777B64]">
            Editorial Writing &amp; Field Notes
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-light leading-[1.08] tracking-[-0.03em] text-[#151515]">
            Documenting what I build, break, and{' '}
            <span className="font-editorial italic font-normal text-[#565650]">understand.</span>
          </h1>
          <p className="text-base text-[#565650] leading-relaxed">
            Practical notes on AWS, cloud infrastructure, CI/CD automation, Linux fundamentals,
            technology management, and research reflections.
          </p>
        </div>

        <div className="space-y-10">
          {blogArticles.map((article) => (
            <Reveal key={article.slug}>
              <Link
                to={`/blog/${article.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#FCFBF8] border border-[#222222]/10 p-6 sm:p-9 hover:border-[#777B64]/60 transition-colors"
              >
                <div className="lg:col-span-5 overflow-hidden bg-[#E9E7E1] border border-[#222222]/10">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full aspect-[16/10] object-cover group-hover:scale-[1.02] transition-transform duration-700"
                  />
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#777B64]">
                    <span>{article.category}</span>
                    <span>·</span>
                    <span>{article.publishedDate}</span>
                    <span>·</span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#151515] group-hover:text-[#5C604C] transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-[15px] text-[#52524C] leading-[1.78]">
                    {article.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2.5 py-1 bg-[#EFECE5] text-[#42423D]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="pt-2">
                    <span className="editorial-link text-xs uppercase tracking-[0.18em] text-[#151515] font-medium pb-1">
                      <span>Read Full Article</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#777B64]" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
