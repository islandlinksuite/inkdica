import { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Globe,
  MessageCircle,
  Smartphone,
  Zap,
} from 'lucide-react';
import { buildWhatsAppUrl, HERO_BANNER_SRC } from '../data/seedData';
import { InkdicaLogo, VtopiaLogo } from './BrandMarks';

const VALUE_PILLARS = [
  {
    icon: Zap,
    title: 'Fast & Affordable',
    summary: 'Rapid launch plans priced for Trinidad small businesses.',
  },
  {
    icon: Smartphone,
    title: 'No App Downloads Needed',
    summary: 'Opens instantly in mobile and desktop browsers.',
  },
  {
    icon: Briefcase,
    title: 'Built for Your Business',
    summary: 'Direct management tools for local sales and service.',
  },
  {
    icon: Globe,
    title: 'Integrated with Vtopia',
    summary: 'Shared loyalty and visibility inside the ecosystem.',
  },
];

export function HeroSection() {
  const [bannerError, setBannerError] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    'Hello INKdica! I would like to learn more about a custom web app for my Trinidad small business (40% OFF introductory discount).'
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#F7F5FC] via-white to-[#EFF6FF] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Unified Proposition, 40% OFF Offer & Primary CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-slate-600">
              <span className="text-[#6D28D9]">Trinidad &amp; Tobago</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-[#170C3B]">40% OFF Introductory Discount</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Build &bull; Connect &bull; Grow</span>
            </div>

            <h1
              className="font-display font-extrabold text-[#170C3B] tracking-tight leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
            >
              Custom Web Apps for{' '}
              <span className="text-[#6D28D9]">Trinidad</span> Small Businesses
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Fast, direct management tools built for your business.{' '}
              <span className="font-semibold text-[#170C3B] bg-[#FACC15]/55 px-1.5 py-0.5 rounded">
                No app store downloads required.
              </span>
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-xl shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
              >
                <span>Let&apos;s Grow Together</span>
                <ArrowRight className="w-4 h-4 text-[#FACC15]" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-xl shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Contact on WhatsApp</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-slate-600">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00A896] shrink-0" />
                <span>Mobile &amp; Desktop Ready</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00A896] shrink-0" />
                <span>Fast TTD Launch Plans</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00A896] shrink-0" />
                <span>Vtopia Ecosystem Sync</span>
              </span>
            </div>
          </div>

          {/* Right Column: Official Uploaded INKdica Banner Showcase */}
          <div className="lg:col-span-6">
            <figure className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="relative aspect-[3/2] w-full bg-[#170C3B] overflow-hidden">
                {!bannerError ? (
                  <img
                    src={HERO_BANNER_SRC}
                    alt="INKdica Custom Web Apps for Trinidad Small Businesses — 40% OFF Introductory Discount, laptop and mobile previews, integrated with the Vtopia Ecosystem"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={() => setBannerError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#170C3B] via-[#3B168A] to-[#0284C7] text-white">
                    <InkdicaLogo variant="light" showTagline />
                    <p className="mt-5 font-display text-2xl font-extrabold text-[#FACC15]">
                      40% OFF Introductory Discount
                    </p>
                    <p className="mt-2 text-sm text-violet-100 max-w-sm">
                      Custom Web Apps for Trinidad Small Businesses — No app store
                      downloads required.
                    </p>
                  </div>
                )}
              </div>

              <figcaption className="px-5 py-3.5 bg-white border-t border-slate-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <VtopiaLogo className="w-5 h-5 shrink-0" />
                  <span className="text-xs font-medium text-slate-600 truncate">
                    Integrated with the Vtopia Ecosystem
                  </span>
                </div>
                <a
                  href="#showcase"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#6D28D9] hover:text-[#170C3B] whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Preview app</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Pillar Brand Strip (synthesizing the banner's bottom bar) */}
      <div className="bg-[#170C3B] text-white border-t border-[#2E1A6B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-y-6 lg:gap-y-0 lg:divide-x divide-white/15">
            {VALUE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className={`flex items-start gap-3.5 py-4 sm:py-0 ${
                    idx === 0 ? 'lg:pr-6' : idx === 3 ? 'lg:pl-6' : 'lg:px-6'
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg bg-[#6D28D9]/45 border border-violet-400/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-[#FACC15]" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm font-semibold text-white">{pillar.title}</h2>
                    <p className="mt-1 text-xs text-violet-200 leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
