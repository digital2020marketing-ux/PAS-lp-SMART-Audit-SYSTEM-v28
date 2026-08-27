import React from 'react';
import { CheckCircle2, ShoppingBag, ArrowRight, Quote } from 'lucide-react';
import { CHECKOUT_URL, trackCheckoutClick } from '../constants';
import { SMARTBOOK_IMAGES, handleImageFallback } from '../imageConstants';
import imgTesti1Webp from '../assets/images/testi1.webp';
import imgTesti1Png from '../assets/images/testi1.png';
import imgTesti2Webp from '../assets/images/testi2.webp';
import imgTesti2Png from '../assets/images/testi2.png';
import imgTesti3Webp from '../assets/images/testi3.webp';
import imgTesti3Png from '../assets/images/testi3.png';
import imgTesti4Webp from '../assets/images/testi4.webp';
import imgTesti4Png from '../assets/images/testi4.png';
import imgTesti5Webp from '../assets/images/testi5.webp';
import imgTesti5Png from '../assets/images/testi5.png';
import imgTesti6Webp from '../assets/images/testi6.webp';
import imgTesti6Png from '../assets/images/testi6.png';

interface TestimonialsSectionProps {
  onCheckoutClick?: () => void;
}

interface TestimonialItem {
  id: number;
  title: string;
  imageWebp: string;
  imagePng: string;
  webpLocal: string;
  localUrl: string;
  remoteUrl: string;
  context: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    title: 'Testimoni 1 - Kemudahan Workflow',
    imageWebp: imgTesti1Webp,
    imagePng: imgTesti1Png,
    webpLocal: SMARTBOOK_IMAGES.testi1.webpLocal,
    localUrl: SMARTBOOK_IMAGES.testi1.local,
    remoteUrl: SMARTBOOK_IMAGES.testi1.url,
    context: '“Sebelumnya harus menyusun checklist dan draf pertanyaan sendiri dari nol. Sekarang punya starting point yang jauh lebih terstruktur.”'
  },
  {
    id: 2,
    title: 'Testimoni 2 - Formulasi Temuan PLOR',
    imageWebp: imgTesti2Webp,
    imagePng: imgTesti2Png,
    webpLocal: SMARTBOOK_IMAGES.testi2.webpLocal,
    localUrl: SMARTBOOK_IMAGES.testi2.local,
    remoteUrl: SMARTBOOK_IMAGES.testi2.url,
    context: '“Bantuan AI PLOR mempermudah perumusan temuan yang objektif sehingga auditee langsung paham tanpa ada debat kusir.”'
  },
  {
    id: 3,
    title: 'Testimoni 3 - Efisiensi Waktu Persiapan',
    imageWebp: imgTesti3Webp,
    imagePng: imgTesti3Png,
    webpLocal: SMARTBOOK_IMAGES.testi3.webpLocal,
    localUrl: SMARTBOOK_IMAGES.testi3.local,
    remoteUrl: SMARTBOOK_IMAGES.testi3.url,
    context: '“Waktu persiapan audit terpangkas drastis. Format worksheet Word dan Excel-nya sangat rapi dan langsung siap pakai.”'
  },
  {
    id: 4,
    title: 'Testimoni 4 - Kejelasan Analisis CAPA',
    imageWebp: imgTesti4Webp,
    imagePng: imgTesti4Png,
    webpLocal: SMARTBOOK_IMAGES.testi4.webpLocal,
    localUrl: SMARTBOOK_IMAGES.testi4.local,
    remoteUrl: SMARTBOOK_IMAGES.testi4.url,
    context: '“Fitur 5-Why Analysis sangat membantu mengarahkan auditee menemukan akar masalah riil, bukan sekadar menambal gejala permukaan.”'
  },
  {
    id: 5,
    title: 'Testimoni 5 - Sangat Membantu Auditor Pemula',
    imageWebp: imgTesti5Webp,
    imagePng: imgTesti5Png,
    webpLocal: SMARTBOOK_IMAGES.testi5.webpLocal,
    localUrl: SMARTBOOK_IMAGES.testi5.local,
    remoteUrl: SMARTBOOK_IMAGES.testi5.url,
    context: '“Sangat recommended bagi auditor internal maupun tim QA/HSE yang ingin punya standar alur kerja audit profesional.”'
  },
  {
    id: 6,
    title: 'Testimoni 6 - Sistem Terintegrasi',
    imageWebp: imgTesti6Webp,
    imagePng: imgTesti6Png,
    webpLocal: SMARTBOOK_IMAGES.testi6.webpLocal,
    localUrl: SMARTBOOK_IMAGES.testi6.local,
    remoteUrl: SMARTBOOK_IMAGES.testi6.url,
    context: '“Modul pembelajaran dan checklist-nya lengkap. Akses dashboard-nya cepat dan tanpa ribet instalasi aplikasi tambahan.”'
  },
];

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = () => {
  const handleCtaClick = () => {
    trackCheckoutClick('social_proof_buy', 'Social Proof - Dapatkan SMART Audit System Rp347.000');
  };

  return (
    <section id="testimoni" className="py-14 sm:py-20 bg-slate-100/90 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* HEADLINE */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 bg-emerald-100 border border-emerald-300 text-emerald-900 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
            <span>BUKTI & VALIDASI PENGGUNA NYATA</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-3">
            Apa Kata Praktisi Setelah Menggunakan SMART Audit SYSTEM?
          </h2>
          <p className="text-sm sm:text-base text-gray-700 font-medium max-w-2xl mx-auto">
            Tangkapan layar asli dan umpan balik riil dari praktisi mutu, auditor internal, dan lead auditor ISO di berbagai industri:
          </p>
        </div>

        {/* TESTIMONIAL IMAGE & CONTEXT GALLERY */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div className="p-3 bg-slate-900/5 flex items-center justify-center border-b border-gray-100 min-h-[220px]">
                <picture className="w-full flex justify-center">
                  <source srcSet={item.imageWebp} type="image/webp" />
                  <img
                    src={item.imagePng}
                    onError={(e) => handleImageFallback(e, item.webpLocal, item.localUrl, item.remoteUrl)}
                    referrerPolicy="no-referrer"
                    alt={item.title}
                    width={400}
                    height={500}
                    className="w-full h-auto max-h-[340px] object-contain rounded-xl block shadow-xs"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>

              <div className="p-4 bg-slate-50/80 flex items-start gap-2.5">
                <Quote className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <p className="text-xs text-gray-700 font-medium leading-relaxed italic">
                  {item.context}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA 3: Consistent Call to Action */}
        <div className="text-center max-w-md mx-auto space-y-3">
          <a
            id="social-proof-buy-cta"
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCtaClick}
            className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800 active:scale-[0.98] text-white rounded-2xl font-black text-sm sm:text-base transition-all shadow-xl shadow-red-600/30 hover:shadow-red-600/40 border border-red-500/40 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5 shrink-0" />
            <span>DAPATKAN SMART AUDIT SYSTEM — Rp347.000</span>
            <ArrowRight className="w-4 h-4 hidden sm:inline shrink-0" />
          </a>
          <p className="text-xs text-gray-500 font-medium">
            Sekali bayar • Akses seumur hidup • Tanpa biaya bulanan
          </p>
        </div>

      </div>
    </section>
  );
};
