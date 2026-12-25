import { Briefcase, Globe, Smartphone, Zap } from 'lucide-react';
import { VtopiaLogo } from './BrandMarks';

const FEATURES = [
  {
    index: '01.',
    title: 'Fast & Affordable Deployment',
    description:
      'Get your custom web application online in days rather than months, engineered on lean modern infrastructure calibrated for Trinidad small business budgets.',
    detail: 'Rapid launch timeline · 40% OFF introductory discount',
    icon: Zap,
    spanClass: 'lg:col-span-7',
    accentBg: 'bg-white',
  },
  {
    index: '02.',
    title: 'Zero Download Friction',
    description:
      'Instant browser access across iOS, Android, macOS, and Windows. Customers open your link and browse or order immediately—with zero App Store hurdles.',
    detail: 'Accessible in any mobile or desktop browser',
    icon: Smartphone,
    spanClass: 'lg:col-span-5',
    accentBg: 'bg-[#F7F5FC]',
  },
  {
    index: '03.',
    title: 'Custom-Tailored Management',
    description:
      'Designed around Trinidad retail, food service, salon, and local service business workflows—giving you clean operational control tailored to how you work.',
    detail: 'Built around your business workflows',
    icon: Briefcase,
    spanClass: 'lg:col-span-5',
    accentBg: 'bg-[#F7F5FC]',
  },
  {
    index: '04.',
    title: 'Powered by Vtopia',
    description:
      'Tap into cross-promotions, shared customer loyalty, and unified business visibility inside the broader Vtopia Ecosystem.',
    detail: 'One Ecosystem. Endless Possibilities.',
    icon: Globe,
    spanClass: 'lg:col-span-7',
    accentBg: 'bg-[#170C3B] text-white',
    dark: true,
    id: 'vtopia',
  },
];

export function FeaturesGrid() {
  return (
    <section id="capabilities" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-bold tracking-wider uppercase text-[#6D28D9]">
            Core Capabilities
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#170C3B] tracking-tight text-balance">
            Everything a Trinidad small business needs to sell and grow online
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Built for speed, clarity, and everyday customer accessibility—without
            expensive native app maintenance.
          </p>
        </div>

        {/* 4-Card Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            const isDark = Boolean(feature.dark);
            return (
              <article
                id={feature.id}
                key={feature.index}
                className={`${feature.spanClass} ${feature.accentBg} border ${
                  isDark ? 'border-[#2E1A6B]' : 'border-slate-200'
                } rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <span
                      className={`text-xs font-mono font-bold tabular-nums ${
                        isDark ? 'text-[#FACC15]' : 'text-[#6D28D9]'
                      }`}
                    >
                      {feature.index}
                    </span>
                    <h3
                      className={`font-display text-xl sm:text-2xl font-bold tracking-tight ${
                        isDark ? 'text-white' : 'text-[#170C3B]'
                      }`}
                    >
                      {feature.title}
                    </h3>
                  </div>

                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isDark
                        ? 'bg-[#6D28D9]/40 border border-violet-400/30 text-[#FACC15]'
                        : 'bg-white border border-slate-200 text-[#6D28D9]'
                    }`}
                  >
                    {isDark ? (
                      <VtopiaLogo className="w-5 h-5" />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>
                </div>

                <p
                  className={`text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-violet-100' : 'text-slate-600'
                  }`}
                >
                  {feature.description}
                </p>

                <div
                  className={`pt-4 border-t text-xs font-semibold ${
                    isDark
                      ? 'border-white/15 text-[#FACC15]'
                      : 'border-slate-200 text-[#6D28D9]'
                  }`}
                >
                  {feature.detail}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
