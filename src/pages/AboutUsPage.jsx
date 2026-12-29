import React, { useState, useEffect, useRef } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, CheckCircle2, Menu, X } from 'lucide-react';
import BrochureEmailModal from '../components/BrochureEmailModal';
import { getPreloadedVideoSrc } from '../utils/assetPreloader';

export default function AboutUsPage({ navigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isBrochureModalOpen, setIsBrochureModalOpen] = useState(false);
  const [brochureToast, setBrochureToast] = useState(false);
  const teamScrollRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const goTo = (path) => {
    if (navigate) {
      navigate(path);
    } else {
      window.location.href = path;
    }
  };

  const handleBrochureSuccess = () => {
    setBrochureToast(true);
    setTimeout(() => setBrochureToast(false), 3500);
  };

  const focusRows = [
    {
      num: '01',
      title: 'Hospitality & Dining',
      desc: 'Replacing single-use plastics across hotels, resorts, and fine-dining restaurants with rigid, heat-resistant bagasse plates, bowls, and meal trays.',
      image: '/assets/who_we_supply/hospitality.webp',
    },
    {
      num: '02',
      title: 'Aviation & QSR',
      desc: 'Precision-molded, lightweight clamshells and antileak containers engineered for high-volume airline catering and quick-service delivery.',
      image: '/assets/who_we_supply/airlines.webp',
    },
    {
      num: '03',
      title: 'Catering & Events',
      desc: '100% compostable compartment thalis and serving platters built to handle hot curries, gravies, and large-scale banquet service effortlessly.',
      image: '/assets/who_we_supply/catering.webp',
    },
  ];

  const capabilities = [
    {
      num: '01',
      title: 'Raw Fiber Sourcing',
      desc: 'Direct procurement of upcycled sugarcane bagasse pulp from audited agricultural cooperatives across India.',
    },
    {
      num: '02',
      title: 'Custom Tooling & Design',
      desc: 'In-house CAD engineering and rapid aluminum mold fabrication for bespoke OEM shapes, embossing, and private-label SKUs.',
    },
    {
      num: '03',
      title: 'Automated Thermoforming',
      desc: 'High-pressure, PFAS-free wet-pressing lines delivering smooth finishes, uniform wall thickness, and superior oil & water resistance.',
    },
    {
      num: '04',
      title: 'Quality & Compliance',
      desc: 'Rigorous batch testing certified under BRCGS, Sedex, SGS Food Safety, ISO 9001, and ISO 14001 international standards.',
    },
    {
      num: '05',
      title: 'Global Export Logistics',
      desc: 'Dedicated 20ft GP and 40ft High Cube FCL container dispatch from Mundra & JNPT ports to 12+ international destinations.',
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#F4EFE6] text-[#1B251D] font-['Plus_Jakarta_Sans'] overflow-x-hidden selection:bg-[#28543E] selection:text-white">
      {brochureToast && (
        <div className="fixed top-6 right-6 z-50 bg-[#28543E] text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 size={20} className="text-[#86ea9a]" />
          <span className="text-sm font-semibold">NOTCH Product Catalogue downloaded!</span>
        </div>
      )}

      {/* ── HEADER (MATCHING HOMEPAGE 2) ── */}
      <header className="relative z-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-3 flex items-center justify-between">
        <div className="cursor-pointer transition-transform hover:scale-105" onClick={() => goTo('/tableware')}>
          <img
            src="/assets/homepage2/notch_logo.png"
            alt="NOTCH"
            width={467}
            height={86}
            className="h-10 sm:h-12 lg:h-14 w-auto object-contain"
          />
        </div>

        <nav className="hidden lg:flex items-center gap-1 bg-white/25 backdrop-blur-2xl px-2 py-1.5 rounded-full border border-white/45 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]">
          <button
            onClick={() => goTo('/tableware')}
            className="text-[#3B473E] hover:text-[#28543E] px-4 py-2 rounded-full text-sm font-medium transition-colors"
          >
            Home
          </button>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bg-[#cd9922] text-[#19241C] px-5 py-2 rounded-full font-semibold text-sm shadow-sm"
          >
            About Us
          </button>
          <button
            onClick={() => goTo('/hygiene')}
            className="text-[#3B473E] hover:text-[#28543E] px-4 py-2 rounded-full text-sm font-medium transition-colors"
          >
            Hygiene
          </button>
          <button
            onClick={() => goTo('/products')}
            className="text-[#3B473E] hover:text-[#28543E] px-4 py-2 rounded-full text-sm font-medium transition-colors"
          >
            Products
          </button>
          <button
            onClick={() => {
              goTo('/tableware');
              setTimeout(() => document.getElementById('faq-section')?.scrollIntoView({ behavior: 'smooth' }), 150);
            }}
            className="text-[#3B473E] hover:text-[#28543E] px-4 py-2 rounded-full text-sm font-medium transition-colors"
          >
            Contact Us
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsBrochureModalOpen(true)}
            className="hidden sm:inline-flex items-center gap-2.5 bg-[#cd9922] hover:bg-[#b5851b] text-[#19241C] px-5 py-2.5 rounded-full font-semibold text-sm shadow-sm transition-all group active:scale-95"
          >
            <span>Download Brochure</span>
            <span className="w-5 h-5 rounded-full bg-[#19241C] text-white flex items-center justify-center text-[10px]" aria-hidden="true">
              ▶
            </span>
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#28543E] bg-[#E7E0D3] rounded-full"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Full-Width Mobile Nav Drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
        }`}
      >
        <div
          onClick={() => setMobileMenuOpen(false)}
          className={`absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300 ${
            mobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          className={`relative w-full h-full bg-[#FAF7F2] px-6 pt-6 pb-8 flex flex-col justify-between shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[#E8E2D6]">
              <img src="/assets/homepage2/notch_logo.png" alt="NOTCH" width={467} height={86} className="h-10 w-auto object-contain" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-full bg-[#E7E0D3] text-[#28543E]"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="mt-6 flex flex-col">
              <button onClick={() => { setMobileMenuOpen(false); goTo('/tableware'); }} className="text-left text-[#1B251D] font-semibold text-xl py-3.5 border-b border-[#E8E2D6] font-['Outfit']">Home</button>
              <button onClick={() => setMobileMenuOpen(false)} className="text-left text-[#855F0C] font-bold text-xl py-3.5 border-b border-[#E8E2D6] font-['Outfit']">About Us</button>
              <button onClick={() => { setMobileMenuOpen(false); goTo('/hygiene'); }} className="text-left text-[#1B251D] font-semibold text-xl py-3.5 border-b border-[#E8E2D6] font-['Outfit']">Hygiene</button>
              <button onClick={() => { setMobileMenuOpen(false); goTo('/products'); }} className="text-left text-[#1B251D] font-semibold text-xl py-3.5 border-b border-[#E8E2D6] font-['Outfit']">Products</button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  goTo('/tableware');
                  setTimeout(() => document.getElementById('faq-section')?.scrollIntoView({ behavior: 'smooth' }), 150);
                }}
                className="text-left text-[#1B251D] font-semibold text-xl py-3.5 border-b border-[#E8E2D6] font-['Outfit']"
              >
                Contact Us
              </button>
            </nav>
          </div>
          <button onClick={() => { setMobileMenuOpen(false); setIsBrochureModalOpen(true); }} className="w-full bg-[#cd9922] text-[#19241C] py-3.5 rounded-full font-bold text-base">
            Download Brochure ▶
          </button>
        </div>
      </div>

      {/* ── MAIN STACKED CARDS (1:1 REFERENCE LAYOUT, MARGINS & SPACING) ── */}
      <main className="w-full max-w-[1640px] mx-auto px-3 sm:px-5 lg:px-7 pt-2 pb-16 space-y-4 sm:space-y-5">

        {/* ── 3. FULL-BLEED FOCUS AREAS BANNER CARD ── */}
        <section className="relative rounded-[24px] overflow-hidden h-[360px] sm:h-[440px] lg:h-[500px] flex flex-col justify-between p-6 sm:p-10 lg:p-14">
          <img
            src="/assets/homepage2/who_sugarcane.webp"
            alt="Our Focus Areas"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#19241C]/60" />

          <div className="relative z-10 flex items-start justify-between">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white font-['Outfit']">
              Our Focus Areas
            </h2>
            <button
              type="button"
              onClick={() => goTo('/products')}
              aria-label="View focus areas"
              className="w-11 h-11 rounded-full border border-white/50 text-white hover:bg-white hover:text-[#19241C] flex items-center justify-center transition-colors"
            >
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="relative z-10 max-w-md">
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
              From five-star hospitality and global aviation catering to everyday quick-service dining, we engineer molded fiber packaging that performs under heat, oil, and moisture.
            </p>
          </div>
        </section>

        {/* ── 2. WHITE SPLIT CARD: WE DO RIGHT BY HUMANS AND THE PLANET ── */}
        <section
          id="about-purpose"
          className="bg-white rounded-[24px] p-5 sm:p-8 lg:p-10 lg:min-h-[calc(100vh-2.5rem)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
        >
          <div className="lg:col-span-6 flex flex-col justify-between text-left py-2 lg:py-4 lg:pr-8">
            <div>
              <span className="text-xs sm:text-sm text-[#4B584F] font-normal block mb-4">
                Mission
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-normal text-[#19241C] font-['Outfit'] leading-[1.14] tracking-tight">
                We do right by humans and the planet.
              </h2>
            </div>

            <p className="text-base sm:text-[18px] font-light text-[#4E5C53] leading-relaxed max-w-lg my-8 lg:my-0">
              NOTCH is committed to making a positive impact on local agricultural communities and the environment we are a part of.
            </p>

            <div>
              <button
                type="button"
                onClick={() => goTo('/products')}
                className="w-24 h-24 rounded-full border border-[#19241C]/50 hover:border-[#28543E] hover:bg-[#28543E] hover:text-white text-[#19241C] flex items-center justify-center text-[10px] uppercase tracking-[0.14em] font-semibold transition-all cursor-pointer"
              >
                Learn How
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-[18px] overflow-hidden h-[360px] sm:h-[500px] lg:h-full bg-[#EFEADE]">
              <img
                src="/assets/homepage2/about_purpose.webp"
                alt="Sustainable Plant Fiber Craftsmanship"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* ── 2B. DUPLICATED WHITE SPLIT CARD (IMAGE LEFT, TEXT RIGHT): VISION ── */}
        <section className="bg-white rounded-[24px] p-5 sm:p-8 lg:p-10 lg:min-h-[calc(100vh-2.5rem)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex order-2 lg:order-1">
            <div className="w-full rounded-[18px] overflow-hidden h-[360px] sm:h-[500px] lg:h-full bg-[#EFEADE]">
              <video
                data-hero-video="true"
                src={getPreloadedVideoSrc('/assets/homepage2/about_focus.mp4')}
                preload="auto"
                className="w-full h-full object-cover block"
                autoPlay
                muted
                loop
                playsInline
                onLoadedMetadata={(e) => {
                  e.currentTarget.muted = true;
                  e.currentTarget.volume = 0;
                }}
                onCanPlay={(e) => {
                  e.currentTarget.muted = true;
                  e.currentTarget.play().catch(() => {});
                }}
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between text-left py-2 lg:py-4 lg:pl-8 order-1 lg:order-2">
            <div>
              <span className="text-xs sm:text-sm text-[#4B584F] font-normal block mb-4">
                Vision
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-normal text-[#19241C] font-['Outfit'] leading-[1.14] tracking-tight">
                A global ecosystem for sustainable materials.
              </h2>
            </div>

            <p className="text-base sm:text-[18px] font-light text-[#4E5C53] leading-relaxed max-w-lg my-8 lg:my-0">
              We envision a future where 100% compostable plant-fiber packaging replaces single-use plastics across hospitality, foodservice, and retail worldwide.
            </p>

            <div>
              <button
                type="button"
                onClick={() => goTo('/hygiene')}
                className="w-24 h-24 rounded-full border border-[#19241C]/50 hover:border-[#28543E] hover:bg-[#28543E] hover:text-white text-[#19241C] flex items-center justify-center text-[10px] uppercase tracking-[0.14em] font-semibold transition-all cursor-pointer"
              >
                Explore
              </button>
            </div>
          </div>
        </section>

        {/* ── 7. MEET OUR TEAM (BORDERLESS PHOTO + TEXT + LINKEDIN BADGE + ARROWS) ── */}
        <section className="bg-white rounded-[24px] p-6 sm:p-10 lg:p-14">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#28543E] font-['Outfit'] text-center mb-10">
            <span className="italic font-serif font-medium">Meet our Team</span>
          </h2>

          <div
            ref={teamScrollRef}
            className="flex sm:grid sm:grid-cols-3 gap-6 lg:gap-8 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-2 -mx-2 px-2 sm:mx-0 sm:px-0 no-scrollbar"
          >
            {[
              {
                name: 'Devansh Poddar',
                role: 'Co-Founder & Managing Director',
                bio: 'Leads global export strategy, OEM partnerships, and sustainable material innovation across North America, Europe, and APAC.',
                image: '/assets/homepage2/team_1.webp',
              },
              {
                name: 'Operations & Quality Lead',
                role: 'Head of Manufacturing',
                bio: 'Oversees automated thermoforming, BRCGS/SGS food-safety compliance, and daily container dispatch from our India facility.',
                image: '/assets/homepage2/team_2.webp',
              },
              {
                name: 'Packaging & Hygiene Lead',
                role: 'Head of Hygiene Division',
                bio: 'Champions women-led hand-packaging teams and oversees 100% plant-based disposable towel production for hospitality & spas.',
                image: '/assets/homepage2/team_3.webp',
              },
            ].map((member, idx) => (
              <div
                key={idx}
                className="w-[80vw] sm:w-auto shrink-0 snap-center flex flex-col text-left"
              >
                <div className="aspect-square rounded-2xl overflow-hidden bg-[#E6DED3] shadow-xs">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="pt-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#19241C] font-['Outfit']">
                      {member.name}
                    </h3>
                    <div className="text-xs font-medium text-[#28543E] mt-0.5">
                      {member.role}
                    </div>
                    <p className="text-xs text-[#4E5C53] leading-relaxed mt-3">
                      {member.bio}
                    </p>
                  </div>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center justify-center w-6 h-6 rounded-[4px] bg-[#0A66C2] text-white hover:opacity-90 transition-opacity"
                  >
                    <span className="sr-only">{member.name} LinkedIn</span>
                    <span className="font-bold text-[11px] leading-none" aria-hidden="true">in</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-end gap-2.5 sm:hidden">
            <button
              type="button"
              onClick={() => teamScrollRef.current?.scrollBy({ left: -280, behavior: 'smooth' })}
              aria-label="Previous team member"
              className="w-9 h-9 rounded-full border border-[#D8CEBE] bg-[#FAF7F2] text-[#4E5C53] hover:border-[#28543E] hover:text-[#28543E] flex items-center justify-center transition-colors"
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
              onClick={() => teamScrollRef.current?.scrollBy({ left: 280, behavior: 'smooth' })}
              aria-label="Next team member"
              className="w-9 h-9 rounded-full border border-[#D8CEBE] bg-[#FAF7F2] text-[#4E5C53] hover:border-[#28543E] hover:text-[#28543E] flex items-center justify-center transition-colors"
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </section>

      </main>

      {/* ── FOOTER (MATCHING HOMEPAGE 2) ── */}
      <footer className="relative z-10 bg-[#0C1B14] rounded-t-[36px] text-white pt-14 pb-10 px-6 sm:px-10 lg:px-14 mt-16 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          
          {/* Col 1: Logo & Company Summary */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <img 
                src="/assets/homepage2/logo_footer.png" 
                alt="NOTCH" 
                width={467}
                height={86}
                className="h-9 sm:h-10 w-auto object-contain cursor-pointer"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              />
              <p className="text-white/75 text-xs sm:text-sm leading-relaxed mt-6 max-w-md">
                At NOTCH, as one of the leading bagasse tableware manufacturers &amp; suppliers in India, we envision a sustainable future where eco-conscious solutions replace harmful materials across industries.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-8">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white transition-colors"
                aria-label="Facebook"
              >
                <span className="font-bold text-xs">f</span>
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white transition-colors"
              >
                <span className="sr-only">LinkedIn</span>
                <span className="font-bold text-xs" aria-hidden="true">in</span>
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white transition-colors"
                aria-label="Instagram"
              >
                <span className="text-xs">📷</span>
              </a>
            </div>
          </div>

          {/* Col 2: Links */}
          <div className="lg:col-span-2 text-left">
            <h3 className="font-bold text-sm tracking-wider uppercase text-white font-['Outfit']">
              Links
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-white/75 mt-5">
              <li>
                <a
                  href="/about"
                  onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  onClick={(e) => { e.preventDefault(); goTo('/products'); }}
                  className="hover:text-white transition-colors"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="/tableware"
                  onClick={(e) => { e.preventDefault(); goTo('/tableware'); }}
                  className="hover:text-white transition-colors"
                >
                  Industries Served
                </a>
              </li>
              <li>
                <a 
                  href="/export" 
                  onClick={(e) => { e.preventDefault(); goTo('/export'); }} 
                  className="hover:text-white transition-colors"
                >
                  Export
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Get In Touch */}
          <div className="lg:col-span-3 text-left">
            <h3 className="font-bold text-sm tracking-wider uppercase text-white font-['Outfit']">
              Get In Touch
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-white/75 mt-5">
              <li>
                <a href="mailto:priyanka@notchware.in" className="hover:text-white transition-colors">
                  E: priyanka@notchware.in
                </a>
              </li>
              <li>
                <a href="tel:+919236086262" className="hover:text-white transition-colors">
                  T: +919236086262
                </a>
              </li>
              <li className="pt-2">
                <button 
                  onClick={() => {
                    goTo('/tableware');
                    setTimeout(() => document.getElementById('faq-section')?.scrollIntoView({ behavior: 'smooth' }), 150);
                  }}
                  className="hover:text-white transition-colors text-white/80 underline underline-offset-4"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Policies */}
          <div className="lg:col-span-2 text-left">
            <h3 className="font-bold text-sm tracking-wider uppercase text-white font-['Outfit']">
              Policies
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-white/75 mt-5">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-white/10 mt-14 pt-6 text-center text-xs text-white/50">
          ©notch private limited, 2026
        </div>
      </footer>

      <BrochureEmailModal
        isOpen={isBrochureModalOpen}
        onClose={() => setIsBrochureModalOpen(false)}
        onSuccess={handleBrochureSuccess}
        desktopFileUrl="/assets/NOTCH_Tableware_Catalog_Desktop.pdf"
        desktopFileName="NOTCH_Tableware_Catalog_Desktop.pdf"
        mobileFileUrl="/assets/NOTCH_Tableware_Catalog_Mobile.pdf"
        mobileFileName="NOTCH_Tableware_Catalog_Mobile.pdf"
      />
    </div>
  );
}
