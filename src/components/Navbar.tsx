import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { InkdicaLogo } from './BrandMarks';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Overview', href: '#top' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Vtopia', href: '#vtopia' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-8">
        {/* Zone 1: Official Inkdica Wordmark + Tagline */}
        <a
          href="#top"
          className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14388C] rounded-md shrink-0 py-0.5"
          aria-label="Inkdica Home"
        >
          <InkdicaLogo variant="dark" showTagline />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#14388C] hover:underline underline-offset-4 decoration-[#14388C] decoration-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14388C] rounded px-1 py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#contact"
            className="px-4 py-2 text-sm font-semibold text-white bg-[#14388C] hover:bg-[#0F2C6E] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14388C]"
          >
            Request Consultation
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#14388C] hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14388C]"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-[#14388C] hover:bg-slate-50 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-slate-100">
            <a
              href="#contact"
              onClick={handleNavClick}
              className="block w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-[#14388C] hover:bg-[#0F2C6E] rounded-lg transition-colors"
            >
              Request Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
