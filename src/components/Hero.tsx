import React from 'react';
import { ShoppingBag, ShieldCheck, MessageCircle, Sparkles, ArrowRight } from 'lucide-react';
import { CHECKOUT_URL, getWhatsAppUrl, trackCheckoutClick, trackWhatsAppClick } from '../constants';
import { SMARTBOOK_IMAGES, handleImageFallback } from '../imageConstants';
import imgDashboardWebp from '../assets/images/gambar-dashbord-SAS.webp';
import imgDashboardJpg from '../assets/images/gambar-dashbord-SAS.jpg';

interface HeroProps {
  onCheckoutClick?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const handleHeroBuyClick = () => {
    trackCheckoutClick('hero_buy', 'Hero - Dapatkan SMART Audit System Rp347.000');
  };

  const handleHeroAskClick = () => {
    trackWhatsAppClick('hero_ask', 'Hero - Tanya Tim via WA');
  };

  return (
    <header className="relative pt-20 pb-12 sm:pt-28 sm:pb-16 md:pt-32 md:pb-20 hero-pattern border-b border-gray-200/80 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-64 bg-blue-100/50 rounded-full -z-10 pointer-events-none blur-2xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-900 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-4 sm:mb-6 shadow-xs text-left">
          <Sparkles className="w-3.5 h-3.5 text-blue-700 shrink-0" />
          <span>Workflow Terpadu untuk Auditor Internal ISO 9001 & ISO 19011</span>
        </div>

        {/* (1) HEADLINE */}
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-gray-900 mb-4 sm:mb-6 leading-tight">
          Audit Internal Sudah Dekat, Tapi Checklist, Pertanyaan & Dokumen Audit Masih Belum Siap?
        </h1>

        {/* (2) SUBHEADLINE & SUPPORTING COPY */}
        <div className="max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2.5">
          <p className="text-lg sm:text-xl md:text-2xl font-black text-blue-950 leading-snug">
            Mulai Audit Tanpa Harus Menyusun Semuanya dari File Kosong.
          </p>
          <p className="text-sm sm:text-base md:text-lg text-gray-700 font-medium leading-relaxed">
            <strong className="text-gray-900 font-bold">SMART Audit SYSTEM</strong> membantu Auditor Internal ISO 9001 mendapatkan starting point pertanyaan audit 5W+1H, panduan bukti objektif, formulasi temuan PLOR hingga analisis 5-Why & CAPA dalam satu workflow kerja terstruktur.
          </p>
        </div>

        {/* (3) WORKFLOW VISUALIZATION BADGE */}
        <div className="mb-8 flex items-center justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 bg-slate-900 text-white px-4 py-2 rounded-2xl shadow-lg border border-slate-800 text-xs sm:text-sm font-black">
            <span className="text-blue-400">PREPARE</span>
            <span className="text-slate-500">→</span>
            <span className="text-amber-400">AUDIT</span>
            <span className="text-slate-500">→</span>
            <span className="text-rose-400">FIND</span>
            <span className="text-slate-500">→</span>
            <span className="text-emerald-400">FIX</span>
            <span className="text-slate-500">→</span>
            <span className="text-teal-300">REPORT</span>
          </div>
        </div>

        {/* (4) VISUAL WAJIB #1: Screenshot Dashboard SMART Audit SYSTEM */}
        <div className="mb-8 sm:mb-10 relative max-w-3xl mx-auto">
          <div className="relative rounded-2xl sm:rounded-3xl p-1.5 sm:p-2 bg-gradient-to-b from-slate-200 via-slate-100 to-slate-200 border border-slate-300 shadow-2xl overflow-hidden">
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
              {/* Minimalist Browser bar */}
              <div className="flex items-center justify-between px-3 sm:px-4 py-2 bg-slate-900 border-b border-slate-800 text-left">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                </div>
                <span className="text-[10px] sm:text-xs text-slate-400 font-mono tracking-tight truncate max-w-[200px] sm:max-w-none">
                  app.smartauditsystem.com/dashboard
                </span>
                <span className="text-[9px] sm:text-[10px] font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2 py-0.5 rounded-full">
                  DASHBOARD ASLI
                </span>
              </div>

              {/* Dashboard image display with high priority & zero CLS */}
              <div className="relative bg-slate-950 aspect-16/9 sm:aspect-16/9 overflow-hidden">
                <picture>
                  <source srcSet={imgDashboardWebp} type="image/webp" />
                  <img 
                    src={imgDashboardJpg} 
                    referrerPolicy="no-referrer"
                    onError={(e) => handleImageFallback(e, SMARTBOOK_IMAGES.dashboard.webpLocal, SMARTBOOK_IMAGES.dashboard.local, SMARTBOOK_IMAGES.dashboard.url)}
                    alt="Screenshot ASLI Dashboard SMART Audit SYSTEM" 
                    width={1200}
                    height={675}
                    className="w-full h-auto object-cover block"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>

        {/* (5) PRIMARY CTA & MICROCOPY */}
        <div className="space-y-3 max-w-md mx-auto">
          <a
            id="hero-buy-cta"
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleHeroBuyClick}
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-4 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800 active:scale-[0.98] text-white rounded-2xl font-black text-sm sm:text-base transition-all shadow-xl shadow-red-600/30 hover:shadow-red-600/40 border border-red-500/40 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5 shrink-0" />
            <span>DAPATKAN SMART AUDIT SYSTEM — Rp347.000</span>
            <ArrowRight className="w-4 h-4 hidden sm:inline shrink-0" />
          </a>

          {/* Microcopy exactly as instructed */}
          <p className="text-xs text-gray-700 font-bold">
            Sekali Bayar • Akses Seumur Hidup • Tanpa Biaya Bulanan
          </p>

          {/* Guarantee line */}
          <div className="p-2.5 bg-emerald-50 border border-emerald-300 rounded-xl flex items-center justify-center gap-2 text-left">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="text-[11.5px] text-emerald-950 font-bold">
              100% Garansi Uang Kembali sesuai ketentuan
            </span>
          </div>

          <div className="pt-1">
            <a
              href={getWhatsAppUrl('hero_ask')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleHeroAskClick}
              className="text-xs text-blue-900 hover:text-blue-950 font-bold underline inline-flex items-center gap-1"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              Tanya Tim via WhatsApp
            </a>
          </div>
        </div>

      </div>
    </header>
  );
};

