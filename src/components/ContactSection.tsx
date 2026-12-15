import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Send, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/seedData';
import { ConsultationLead } from '../types';

export function ContactSection() {
  const [form, setForm] = useState<ConsultationLead>({
    businessName: '',
    contactPerson: '',
    whatsappNumber: '',
    businessType: 'Retail Store',
    primaryGoal: 'Online Orders & Storefront',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedLead, setSubmittedLead] = useState<ConsultationLead | null>(null);
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digitsCount = form.whatsappNumber.replace(/\D/g, '').length;
    if (!form.businessName.trim() || !form.contactPerson.trim()) {
      setErrorMsg('Please enter both your business name and contact person.');
      return;
    }
    if (digitsCount < 7) {
      setErrorMsg('Please enter a valid WhatsApp phone number (e.g. 868-000-0000).');
      return;
    }

    setErrorMsg('');
    setSubmittedLead({ ...form });
    setShowToast(true);
    setForm({
      businessName: '',
      contactPerson: '',
      whatsappNumber: '',
      businessType: 'Retail Store',
      primaryGoal: 'Online Orders & Storefront',
    });
  };

  const directWhatsappUrl = buildWhatsAppUrl(
    'Hi Inkdica team! I want to discuss building a custom web app for my Trinidad small business (40% OFF intro offer).'
  );

  const submittedWhatsappUrl = submittedLead
    ? buildWhatsAppUrl(
        `Hello Inkdica! I submitted a consultation request for ${submittedLead.businessName} (${submittedLead.businessType}). Contact: ${submittedLead.contactPerson}, Goal: ${submittedLead.primaryGoal}.`
      )
    : directWhatsappUrl;

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200 relative"
    >
      {/* Instant Confirmation Toast */}
      {showToast && submittedLead && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#14388C] text-white border border-[#1E40AF] rounded-xl p-4 shadow-lg flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-[#22C55E] shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <p className="font-semibold text-sm">Consultation Request Received</p>
            <p className="text-sky-100 leading-relaxed">
              Thanks {submittedLead.contactPerson}. Our team will message{' '}
              <span className="font-mono text-[#FACC15]">{submittedLead.whatsappNumber}</span>{' '}
              shortly about {submittedLead.businessName}.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowToast(false)}
            aria-label="Dismiss notification"
            className="text-sky-200 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left 7 Cols: Quick Consultation Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
            <div className="mb-6">
              <span className="inline-block bg-[#FDE047] text-[#14388C] text-xs font-bold px-3 py-1 rounded-md mb-3">
                40% OFF Introductory Consultation
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Request your custom web app plan
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Tell us what your business offers and how customers reach you.
                We&apos;ll reply with a clear launch timeline and local pricing.
              </p>
            </div>

            {submittedLead && (
              <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-emerald-950">
                    <p className="font-semibold">
                      Request logged for {submittedLead.businessName}
                    </p>
                    <p className="text-emerald-800">
                      We will follow up via WhatsApp at {submittedLead.whatsappNumber}.
                    </p>
                  </div>
                </div>
                <a
                  href={submittedWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Open in WhatsApp</span>
                </a>
              </div>
            )}

            {errorMsg && (
              <div className="mb-5 p-3 bg-red-50 border border-red-200 rounded-lg text-xs font-medium text-red-700">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="businessName"
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    Business Name
                  </label>
                  <input
                    id="businessName"
                    type="text"
                    required
                    value={form.businessName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, businessName: e.target.value }))
                    }
                    placeholder="Your business name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14388C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contactPerson"
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    Contact Person
                  </label>
                  <input
                    id="contactPerson"
                    type="text"
                    required
                    value={form.contactPerson}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, contactPerson: e.target.value }))
                    }
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14388C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="whatsappNumber"
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    WhatsApp Number
                  </label>
                  <input
                    id="whatsappNumber"
                    type="tel"
                    required
                    value={form.whatsappNumber}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, whatsappNumber: e.target.value }))
                    }
                    placeholder="+1 (868) 000-0000"
                    className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14388C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="businessType"
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    Business Type
                  </label>
                  <select
                    id="businessType"
                    value={form.businessType}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, businessType: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14388C]"
                  >
                    <option value="Retail Store">Retail Store</option>
                    <option value="Food & Beverage">Food &amp; Beverage</option>
                    <option value="Salon & Beauty Services">Salon &amp; Beauty Services</option>
                    <option value="Auto & Hardware">Auto &amp; Hardware</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Other Local Business">Other Local Business</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="primaryGoal"
                  className="block text-xs font-semibold text-slate-800 mb-1.5"
                >
                  Primary Goal
                </label>
                <select
                  id="primaryGoal"
                  value={form.primaryGoal}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, primaryGoal: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14388C]"
                >
                  <option value="Online Orders & Storefront">
                    Online Orders &amp; Storefront (No App Download)
                  </option>
                  <option value="Order & Inventory Tracker">
                    Order, Inventory &amp; Delivery Management
                  </option>
                  <option value="Customer Loyalty & Vtopia Sync">
                    Customer Loyalty &amp; Vtopia Ecosystem Sync
                  </option>
                  <option value="Booking & Appointment Portal">
                    Booking &amp; Appointment Portal
                  </option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#14388C] hover:bg-[#0F2C6E] rounded-xl transition-colors"
                >
                  <Send className="w-4 h-4 text-[#FACC15]" />
                  <span>Submit Consultation Request</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right 5 Cols: Direct Connect Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#14388C] text-white border border-[#1E40AF] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                  Direct Connect
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">
                  Chat directly on WhatsApp
                </h3>
                <p className="mt-2 text-sm text-sky-100 leading-relaxed">
                  Prefer a quick voice note or message? Reach our Trinidad onboarding
                  team immediately to lock in the 40% OFF introductory launch rate.
                </p>
              </div>

              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-bold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Contact on WhatsApp · 1 (868) 274-6533</span>
              </a>

              <div className="pt-5 border-t border-white/15 space-y-3 text-sm">
                <a
                  href="mailto:hello@inkdica.com"
                  className="flex items-center gap-3 text-sky-100 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>hello@inkdica.com</span>
                </a>
                <div className="flex items-center gap-3 text-sky-100">
                  <MapPin className="w-4 h-4 text-[#FACC15] shrink-0" />
                  <span>Serving small businesses across Trinidad &amp; Tobago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
