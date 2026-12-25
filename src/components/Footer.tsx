import { InkdicaLogo, VtopiaLogo } from './BrandMarks';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#170C3B] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div className="space-y-2.5">
            <InkdicaLogo variant="light" showTagline />
            <p className="text-xs font-medium text-violet-200">
              Custom Web Apps for Trinidad Small Businesses
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-violet-200">
            <a href="#top" className="hover:text-[#FACC15] transition-colors">
              Overview
            </a>
            <a href="#showcase" className="hover:text-[#FACC15] transition-colors">
              Showcase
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

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-violet-200">
          <p>&copy; {year} INKdica. All rights reserved.</p>

          <div className="inline-flex items-center gap-2.5 text-white">
            <VtopiaLogo className="w-5 h-5 shrink-0" />
            <span className="font-semibold">Integrated with the Vtopia Ecosystem</span>
            <span aria-hidden="true" className="text-violet-400">·</span>
            <span className="text-violet-200">One Ecosystem. Endless Possibilities.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
