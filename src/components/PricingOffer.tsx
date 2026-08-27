import React from 'react';
import { 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  ArrowRight, 
  Sparkles, 
  MessageCircle, 
  FileSpreadsheet, 
  Layers, 
  Bot, 
  BookOpen, 
  ShoppingBag,
  HelpCircle,
  QrCode,
  CreditCard,
  Wallet
} from 'lucide-react';
import { CHECKOUT_URL, getWhatsAppUrl, trackCheckoutClick, trackWhatsAppClick } from '../constants';

interface PricingOfferProps {
  onCheckoutClick?: () => void;
}

export const PricingOffer: React.FC<PricingOfferProps> = () => {
  const handleOfferBuyClick = () => {
    trackCheckoutClick('offer_buy', 'Pricing Box - Beli SMART Audit System Rp347.000');
  };

  const handleOfferAskClick = () => {
    trackWhatsAppClick('offer_ask', 'Pricing Box - Tanya Tim via WA');
  };

  return (
    <section id="penawaran" className="py-14 sm:py-20 bg-slate-900 text-white border-t border-slate-800 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 bg-emerald-950/80 border border-emerald-800 text-emerald-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>PENAWARAN LENGKAP SEKALI BAYAR</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-center leading-tight tracking-tight text-white">
            Dapatkan Akses Penuh SMART Audit SYSTEM
          </h2>
          <p className="text-slate-300 mt-3 text-sm sm:text-base max-w-2xl mx-auto">
            Satu sistem kerja terintegrasi yang siap Anda gunakan berulang kali di setiap siklus audit berikutnya.
          </p>
        </div>

        {/* MAIN PRICING & VALUE CARD */}
        <div className="bg-white text-gray-900 rounded-3xl overflow-hidden shadow-2xl max-w-2xl mx-auto border border-gray-100 mb-10">
          
          {/* Card Top Banner */}
          <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-3.5 px-6 text-center text-xs sm:text-sm font-black flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>AKSES SEUMUR HIDUP • TANPA BIAYA BULANAN</span>
          </div>

          <div className="p-6 sm:p-9">
            
            {/* Value Anchor Explanation */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 mb-6 text-left">
              <h4 className="font-black text-sm sm:text-base text-gray-900 mb-1 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-blue-900 shrink-0" />
                <span>Investasi Berkelanjutan untuk Auditor</span>
              </h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-1">
                Bandingkan jika Anda harus menyusun format checklist, merapikan audit plan, membuat template temuan PLOR, dan merancang alur 5-Why dari nol di setiap siklus penugasan.
              </p>
              <p className="text-xs sm:text-sm text-blue-950 font-bold mt-2">
                SMART Audit SYSTEM memberikan starting point instan yang siap pakai kapan pun Anda butuhkan.
              </p>
            </div>

            {/* Price display */}
            <div className="text-center mb-6 py-2">
              <span className="text-xs text-gray-500 font-bold uppercase tracking-wider block mb-1">
                Investasi Sekali Bayar
              </span>
              <div className="text-4xl sm:text-5xl font-black text-emerald-600 tracking-tight">
                Rp347.000
              </div>
              <div className="inline-block bg-emerald-50 border border-emerald-300 text-emerald-900 font-bold mt-2 text-xs py-1 px-4 rounded-full shadow-xs">
                Akses Penuh Seumur Hidup • Bebas Update Berkala
              </div>
            </div>

            {/* What's Included Summary Checklist */}
            <div className="border-t border-b border-gray-100 py-5 mb-6 text-left space-y-2.5 text-xs sm:text-sm">
              <p className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-2">Semua Yang Anda Dapatkan:</p>
              
              <div className="flex items-start gap-2.5 text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Core AI Suite:</strong> AI Checklist & 5W+1H, AI PLOR Formulator, AI CAPA 5-Why Assistant, ISO 19011 Co-Pilot.</span>
              </div>

              <div className="flex items-start gap-2.5 text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>7 Worksheet Word & Excel:</strong> Program Audit, Plan, Jadwal, Checklist, PTKP, CAPA Tracker, Laporan (100% Editable).</span>
              </div>

              <div className="flex items-start gap-2.5 text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Knowledge System:</strong> 9 Modul Panduan Praktis ISO 9001 & 19011, Slide Presentasi, Mind Map, Evaluasi Pre/Post Test.</span>
              </div>

              <div className="flex items-start gap-2.5 text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Multimedia Bonus:</strong> Podcast Audio Learning Series & Lembar Ringkasan Klausul Standar.</span>
              </div>
            </div>

            {/* DIRECT CTA BUTTON */}
            <div className="space-y-3">
              {/* Primary CTA */}
              <a
                id="pricing-box-buy-cta"
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleOfferBuyClick}
                className="block w-full bg-gradient-to-r from-red-600 via-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800 active:scale-[0.98] text-white rounded-2xl font-black text-sm sm:text-base py-4 text-center transition-all shadow-xl shadow-red-600/30 hover:shadow-red-600/40 border border-red-500/40 cursor-pointer"
              >
                <span className="flex items-center justify-center gap-2">
                  <ShoppingBag className="w-5 h-5 shrink-0" />
                  <span>DAPATKAN SMART AUDIT SYSTEM — Rp347.000</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </span>
              </a>

              {/* Microcopy */}
              <p className="text-center text-xs text-gray-600 font-semibold">
                Sekali bayar • Akses seumur hidup • Tanpa biaya bulanan
              </p>

              {/* WhatsApp Checkout Fallback Option */}
              <div className="pt-2">
                <a
                  href={getWhatsAppUrl('offer_wa_order')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleOfferAskClick}
                  className="w-full inline-flex items-center justify-center gap-2 p-3 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 rounded-xl text-emerald-950 font-bold text-xs sm:text-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Ingin Transfer Manual? Pesan Langsung via WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Payment Method Badges */}
            <div className="mt-6 pt-5 border-t border-gray-100 text-center">
              <span className="text-[11px] text-gray-500 font-bold block mb-3 uppercase tracking-wider">
                Metode Pembayaran Instan & Otomatis:
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-gray-600">
                <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg flex items-center gap-1">
                  <QrCode className="w-3.5 h-3.5 text-blue-900" /> QRIS (BCA Mobile, myBCA, & Semua Bank)
                </span>
                <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg flex items-center gap-1">
                  <CreditCard className="w-3.5 h-3.5 text-blue-900" /> Virtual Account (Mandiri, BRI, BNI, BSI, BJB)
                </span>
                <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg flex items-center gap-1">
                  <Wallet className="w-3.5 h-3.5 text-blue-900" /> E-Wallet (GoPay, OVO, ShopeePay, DANA)
                </span>
                <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-300 text-emerald-950 font-bold rounded-lg flex items-center gap-1">
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-700" /> Transfer BCA Manual (via WA)
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
