import {
  ArrowDownRight,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Globe,
  MessageCircle,
  Smartphone,
  Zap,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/seedData';
import { VtopiaLogo } from './BrandMarks';

const VALUE_PILLARS = [
  {
    icon: Zap,
    title: 'Fast & Affordable Deployment',
    summary: 'Launch a custom web application in days within local small business budgets.',
  },
  {
    icon: Smartphone,
    title: 'Zero App Store Friction',
    summary: 'Runs directly in mobile and desktop browsers—customers open and order instantly.',
  },
  {
    icon: Briefcase,
    title: 'Built for Local Operations',
    summary: 'Streamlined workflows tailored for Trinidad retail, food service, and appointments.',
  },
  {
    icon: Globe,
    title: 'Vtopia Ecosystem Ready',
    summary: 'Seamless integration for shared customer loyalty and unified business visibility.',
  },
];

export function HeroSection() {
  const whatsappHref = buildWhatsAppUrl(
    'Hello Inkdica! I would like to learn more about a custom web app for my Trinidad small business (40% OFF introductory discount).'
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#EFF6FF] via-white to-[#ECFEFF] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Public Value Proposition & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 space-y-3">
              <div className="inline-flex items-center gap-3 bg-[#14388C] text-white px-4 py-2 rounded-xl shadow-xs">
                <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#FACC15]">
                  40% OFF
                </span>
                <span className="h-4 w-px bg-white/25" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-semibold tracking-wide">
                  Introductory Discount
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-slate-700">
                <span className="bg-[#FDE047] text-[#14388C] px-2.5 py-1 rounded-md">
                  No app store downloads required
                </span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span>Trinidad &amp; Tobago</span>
              </div>
            </div>

            <h1
              className="font-display font-extrabold text-slate-900 tracking-tight leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
            >
              Grow Your Business with{' '}
              <span className="text-[#14388C]">Inkdica</span> — Smart. Simple. Powerful.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Custom Web Apps for Trinidad Small Businesses. No downloads required,
              fully responsive, and built to drive sales.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#14388C] hover:bg-[#0F2C6E] rounded-xl shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14388C]"
              >
                <span>Let&apos;s Grow Together</span>
                <ArrowDownRight className="w-4 h-4 text-[#FACC15]" />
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
                <span>Responsive on Mobile &amp; Desktop</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00A896] shrink-0" />
                <span>Fast TTD Launch Plans</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00A896] shrink-0" />
                <span>Integrated with Vtopia</span>
              </span>
            </div>
          </div>

          {/* Right Column: Clean Public Value Pillars Card */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#14388C] text-white rounded-2xl p-6 sm:p-8 border border-[#1E40AF] shadow-sm">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                Why Small Businesses Choose Inkdica
              </p>
              <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight">
                Direct digital tools built for local commerce
              </h2>
            </div>

            <div className="my-6 divide-y divide-white/15">
              {VALUE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="py-4 first:pt-0 last:pb-0 flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-[#38BDF8]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{pillar.title}</h3>
                      <p className="mt-1 text-xs text-sky-100/90 leading-relaxed">
                        {pillar.summary}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <VtopiaLogo className="w-6 h-6 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">
                    Vtopia Ecosystem
                  </p>
                  <p className="text-[11px] text-sky-200 truncate">
                    One Ecosystem. Endless Possibilities.
                  </p>
                </div>
              </div>
              <a
                href="#capabilities"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#FACC15] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
