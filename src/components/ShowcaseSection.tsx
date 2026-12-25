import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Headphones,
  LayoutDashboard,
  Settings,
  ShoppingBag,
  Smartphone,
  Users,
} from 'lucide-react';
import { SHOWCASE_MODULES, ShowcaseModuleId } from '../data/seedData';
import { InkdicaLogo, VtopiaLogo } from './BrandMarks';

const MODULE_ICONS: Record<ShowcaseModuleId, typeof LayoutDashboard> = {
  dashboard: LayoutDashboard,
  customers: Users,
  orders: ShoppingBag,
  analytics: BarChart3,
  settings: Settings,
  support: Headphones,
};

export function ShowcaseSection() {
  const [activeId, setActiveId] = useState<ShowcaseModuleId>('dashboard');
  const activeModule =
    SHOWCASE_MODULES.find((mod) => mod.id === activeId) ?? SHOWCASE_MODULES[0];

  return (
    <section
      id="showcase"
      className="py-16 lg:py-24 bg-[#F7F5FC] border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider uppercase text-[#6D28D9]">
              Interactive Web App Preview
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#170C3B] tracking-tight text-balance">
              Smart. Simple. Powerful. Built for desktop and mobile browsers.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Explore the six core workspaces featured in our custom Trinidad web
              applications—accessible instantly from any screen with zero app store
              downloads.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#6D28D9] hover:text-[#170C3B] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Request this setup</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Desktop + Mobile Synchronized Showcase Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Desktop Browser Frame (9 cols) */}
          <div className="lg:col-span-9 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs flex flex-col">
            {/* Browser Top Chrome */}
            <div className="px-4 sm:px-6 py-3.5 bg-white border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <InkdicaLogo variant="dark" />
                <span className="hidden sm:inline-block h-4 w-px bg-slate-200" aria-hidden="true" />
                <span className="hidden sm:inline-block text-xs font-medium text-slate-500 truncate">
                  Sample Business Workspace · {activeModule.label}
                </span>
              </div>
              <a
                href="#contact"
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Get Started
              </a>
            </div>

            {/* App Body: Sidebar Navigation + Live Module Canvas */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-12">
              {/* Interactive Sidebar (matching laptop screen in banner) */}
              <nav
                aria-label="Workspace modules"
                className="md:col-span-3 bg-[#170C3B] text-white p-3 sm:p-4 flex md:flex-col gap-1 overflow-x-auto md:overflow-visible"
              >
                {SHOWCASE_MODULES.map((mod) => {
                  const Icon = MODULE_ICONS[mod.id];
                  const isActive = mod.id === activeId;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setActiveId(mod.id)}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                        isActive
                          ? 'bg-[#6D28D9] text-white'
                          : 'text-violet-100/80 hover:bg-white/10 hover:text-white'
                      }`}
                      aria-pressed={isActive}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#FACC15]' : 'text-violet-300'}`} />
                      <span>{mod.label}</span>
                    </button>
                  );
                })}

                <div className="hidden md:flex mt-auto pt-4 border-t border-white/15 items-center gap-2 px-2">
                  <VtopiaLogo className="w-5 h-5 shrink-0" />
                  <span className="text-[11px] font-medium text-violet-200 truncate">
                    Vtopia Sync Ready
                  </span>
                </div>
              </nav>

              {/* Active Module Detail Panel */}
              <div className="md:col-span-9 p-5 sm:p-7 flex flex-col justify-between gap-6 bg-white">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#6D28D9]">{activeModule.label}</span>
                    <span aria-hidden="true">·</span>
                    <span>Browser-based web app preview</span>
                    <span aria-hidden="true">·</span>
                    <span>Example layout</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#170C3B] tracking-tight">
                    {activeModule.headline}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-xl">
                    {activeModule.summary}
                  </p>

                  {/* Metrics Row (single hairline grid, no nested card clutter) */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border border-slate-200 rounded-xl bg-[#F7F5FC]/60">
                    {activeModule.metrics.map((metric) => (
                      <div key={metric.label} className="p-4">
                        <p className="text-xs font-medium text-slate-500">{metric.label}</p>
                        <p className="mt-1 font-display text-2xl font-extrabold text-[#170C3B] tabular-nums tracking-tight">
                          {metric.value}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-[#6D28D9]">
                          {metric.delta}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Activity / Workflow List */}
                <div className="divide-y divide-slate-200 border-t border-slate-200">
                  {activeModule.items.map((item) => (
                    <div
                      key={item.title}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#170C3B] truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-500 truncate">{item.meta}</p>
                      </div>
                      <span className="text-xs font-semibold text-[#00A896] whitespace-nowrap shrink-0">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Synchronized Mobile Preview Frame (3 cols) */}
          <div className="lg:col-span-3 bg-[#170C3B] text-white border border-[#2E1A6B] rounded-2xl p-5 flex flex-col justify-between shadow-xs">
            <div className="flex items-center justify-between text-xs text-violet-200 pb-4 border-b border-white/15">
              <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                <Smartphone className="w-3.5 h-3.5 text-[#FACC15]" />
                Mobile View
              </span>
              <span className="font-mono tabular-nums text-[11px] text-violet-300">9:41</span>
            </div>

            <div className="my-5 space-y-4">
              <InkdicaLogo variant="light" />

              <div>
                <p className="text-[11px] font-semibold text-[#FACC15]">
                  {activeModule.label}
                </p>
                <p className="mt-1 font-display text-lg font-bold leading-snug">
                  Grow Your Business with INKdica
                </p>
                <p className="mt-1.5 text-xs text-violet-200 leading-relaxed">
                  Smart. Simple. Powerful. Open directly in Safari or Chrome.
                </p>
              </div>

              <div className="pt-3 border-t border-white/15 space-y-2.5">
                {activeModule.metrics.slice(0, 2).map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="text-violet-200">{metric.label}</span>
                    <span className="font-mono font-bold text-white tabular-nums">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="#contact"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-[#170C3B] bg-[#FACC15] hover:bg-[#EAB308] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Let&apos;s Grow Together</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
