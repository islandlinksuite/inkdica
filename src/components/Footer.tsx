import { InkdicaLogo, VtopiaLogo } from './BrandMarks';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#14388C] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div className="space-y-2.5">
            <InkdicaLogo variant="light" showTagline />
            <p className="text-xs font-medium text-sky-100">
              Custom Web Apps for Trinidad Small Businesses
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-sky-100">
            <a href="#top" className="hover:text-[#FACC15] transition-colors">
              Overview
            </a>
            <a href="#capabilities" className="hover:text-[#FACC15] transition-colors">
              Capabilities
            </a>
            <a href="#vtopia" className="hover:text-[#FACC15] transition-colors">
              Vtopia
            </a>
            <a href="#contact" className="hover:text-[#FACC15] transition-colors">
              Contact
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-sky-100/90">
          <p>&copy; {year} Inkdica. All rights reserved.</p>

          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-white/10 border border-white/15 rounded-lg text-white">
            <VtopiaLogo className="w-4 h-4 shrink-0" />
            <span className="font-semibold">Integrated with Vtopia</span>
            <span aria-hidden="true" className="text-sky-300">·</span>
            <span className="text-sky-100">One Ecosystem. Endless Possibilities.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
