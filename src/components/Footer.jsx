import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="bg-[#141413] text-[#F4F3EE] border-t border-white/10">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/10">
          {/* Identity Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 flex items-center justify-center font-editorial text-xl border border-white/20">
                {siteConfig.monogram}
              </span>
              <span className="font-display text-sm uppercase tracking-[0.2em]">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-sm sm:text-[15px] text-[#A6A59E] leading-relaxed max-w-md">
              {siteConfig.footerTagline}
            </p>
            <div className="pt-2">
              <a
                href={siteConfig.cvPath}
                download={siteConfig.cvFilename}
                id="footer-download-cv"
                className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] px-5 py-3 border border-white/25 text-[#F4F3EE] hover:bg-[#F7F6F2] hover:text-[#151515] transition-colors duration-300"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Primary Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8E927B]">Navigation</p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#C7C5BD]">
              {siteConfig.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="hover:text-[#F4F3EE] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {siteConfig.secondaryLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="hover:text-[#F4F3EE] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8E927B]">Connect</p>
            <ul className="space-y-3 text-sm text-[#C7C5BD]">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#F4F3EE] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#8E927B]" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#F4F3EE] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#8E927B]" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#F4F3EE] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#8E927B]" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.vayu}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#F4F3EE] transition-colors"
                >
                  <span>Vayu Technology Labs</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#8E927B]" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8D8C85]">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <p className="tracking-wide">{siteConfig.location} · Built to evolve.</p>
        </div>
      </div>
    </footer>
  );
}
