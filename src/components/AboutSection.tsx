import { BookOpenCheck, GraduationCap, Sparkles, Target, Users } from 'lucide-react';
import { Lang, LocalizedText } from '../types';

interface TeamMember {
  name: string;
  initials: string;
  departmentCode: string;
  department: LocalizedText;
  focus: LocalizedText;
  accent: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Damla Yulu',
    initials: 'DY',
    departmentCode: 'MBG',
    department: {
      tr: 'Moleküler Biyoloji ve Genetik',
      en: 'Molecular Biology and Genetics (MBG)',
    },
    focus: {
      tr: 'Biyoistatistiksel Veri Analizi ve Anket Değerlendirmesi',
      en: 'Biostatistical Data Analysis & Survey Interpretation in RStudio',
    },
    accent: '#1E6F5C',
  },
  {
    name: 'Erva Uğurlu',
    initials: 'EU',
    departmentCode: 'ECON',
    department: {
      tr: 'Ekonomi',
      en: 'Economics',
    },
    focus: {
      tr: 'Teorik Çerçeve, İşgücü Piyasası Verileri ve Sosyal Girişim Modeli',
      en: 'Theoretical Framing, Labor Market Data & Social Enterprise Model',
    },
    accent: '#0F4C5C',
  },
  {
    name: 'Eylül Yaren Kuku',
    initials: 'EK',
    departmentCode: 'EEE',
    department: {
      tr: 'Elektrik-Elektronik Mühendisliği',
      en: 'Electrical and Electronics Engineering',
    },
    focus: {
      tr: 'Puanlama Sistemi Mantığı, Uçtan Uca Test ve Mühendislik İçeriği',
      en: 'Scoring System Logic, End-to-End Testing & Engineering Content',
    },
    accent: '#9E121A',
  },
  {
    name: 'Nadire Betül Yükselay',
    initials: 'BY',
    departmentCode: 'PSY',
    department: {
      tr: 'Psikoloji',
      en: 'Psychology',
    },
    focus: {
      tr: 'Akademisyen Röportajları, RIASEC İlgi Envanteri ve Kariyer Rehberliği',
      en: 'Faculty Interviews, Personality Inventory & Career Guidance',
    },
    accent: '#6B2D5C',
  },
  {
    name: 'Yusuf Ömer Sözdutmaz',
    initials: 'YS',
    departmentCode: 'CE',
    department: {
      tr: 'Bilgisayar Mühendisliği',
      en: 'Computer Engineering',
    },
    focus: {
      tr: 'Veri Hatları, Platform Mimarisi ve Nicel Telemetri',
      en: 'Data Pipelines, Platform Architecture & Quantitative Telemetry',
    },
    accent: '#1B365D',
  },
];

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  return (
    <section id="about-section" className="border-b border-slate-200/70 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Unified Section Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9E121A]">
            <Users className="h-3.5 w-3.5" />
            {lang === 'tr' ? 'Hakkında · GLB 300 – Grup 7' : 'About · GLB 300 – Group 7'}
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0F1E36] sm:text-3xl">
            {lang === 'tr'
              ? 'Neden AGÜ Öğrenci Tanıtım Platformu?'
              : 'Why We Built the AGÜ Student Guide'}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {lang === 'tr'
              ? 'Üniversite tercih döneminde aday öğrencilerin karşılaştığı en büyük sorun bilgi asimetrisi: broşürler ve sıralama tabloları, bir bölümün günlük laboratuvar kültürünü, ders zorluğunu ve gerçek kariyer dinamiklerini göstermiyor. Abdullah Gül Üniversitesi’nin 5 farklı bölümünden öğrenciler olarak, BM Sürdürülebilir Kalkınma Amaçları’ndan SDG 4 (Nitelikli Eğitim) odağında, aday öğrencilerin bilinçli ve kendilerine uygun bölüm seçimi yapabilmesi için bu açık rehberi geliştirdik.'
              : 'During university placement, prospective students face severe information asymmetry—brochures and ranking tables rarely show daily lab culture, realistic expectations, or real career pathways. As students from 5 different departments at Abdullah Gül University, we created this open platform under UN SDG 4 (Quality Education) to help candidates make informed, confident major choices.'}
          </p>
        </div>

        {/* 3 Core Pillars Strip */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#9E121A]/10 text-[#9E121A]">
              <Target className="h-4.5 w-4.5" />
            </div>
            <h3 className="mt-3.5 font-display text-sm font-bold text-[#0F1E36]">
              {lang === 'tr' ? 'SDG 4 · Nitelikli Eğitim Odağı' : 'SDG 4 · Quality Education'}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {lang === 'tr'
                ? 'Her lise öğrencisinin bölüm içeriklerine, akademisyen görüşlerine ve kariyer gerçeklerine ücretsiz ve eşit erişimini destekliyoruz.'
                : 'Promoting free, equal access to realistic department insights, faculty advice, and career expectations for every high school student.'}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B365D]/10 text-[#1B365D]">
              <BookOpenCheck className="h-4.5 w-4.5" />
            </div>
            <h3 className="mt-3.5 font-display text-sm font-bold text-[#0F1E36]">
              {lang === 'tr' ? 'Doğrudan Kaynaktan İçerik' : 'First-Hand Voices'}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {lang === 'tr'
                ? 'Rektörlük, akademisyenler, doktora araştırmacıları ve öğrencilerle yapılan gerçek röportajları altyazı, zaman damgası ve transkriptle sunuyoruz.'
                : 'Authentic video & audio interviews with AGÜ leadership, faculty, and PhD researchers—complete with captions, chapters, and transcripts.'}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E6F5C]/10 text-[#1E6F5C]">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <h3 className="mt-3.5 font-display text-sm font-bold text-[#0F1E36]">
              {lang === 'tr' ? 'Bilimsel İlgi Eşleştirmesi' : 'Evidence-Inspired Matching'}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {lang === 'tr'
                ? 'Holland’ın RIASEC yaklaşımından esinlenen 15 soruluk keşif formu, adayları ilgi alanlarına en yakın AGÜ bölümlerinin röportajlarına yönlendirir.'
                : 'Our 15-item RIASEC interest explorer guides students toward the AGÜ departments and interviews that best match their working style.'}
            </p>
          </div>
        </div>

        {/* Interdisciplinary Team Grid (5 Members) */}
        <div className="mt-10">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-lg font-extrabold text-[#0F1E36] sm:text-xl">
                {lang === 'tr'
                  ? 'Disiplinlerarası Proje Ekibi'
                  : 'Interdisciplinary Project Team'}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                {lang === 'tr'
                  ? 'Abdullah Gül Üniversitesi · GLB 300 (Küresel Sorunlar) – Grup 7'
                  : 'Abdullah Gül University · GLB 300 (Global Challenges) – Group 7'}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-600 sm:self-auto">
              <GraduationCap className="h-3.5 w-3.5 text-[#9E121A]" />
              {lang === 'tr' ? '5 Farklı Bölüm · 5 Öğrenci' : '5 Departments · 5 Students'}
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      style={{ backgroundColor: member.accent }}
                      className="flex h-10 w-10 items-center justify-center rounded-xl font-display text-xs font-extrabold text-white shadow-xs"
                    >
                      {member.initials}
                    </div>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                      {member.departmentCode}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-sm font-extrabold text-[#0F1E36]">
                    {member.name}
                  </h4>
                  <div
                    style={{ color: member.accent }}
                    className="mt-0.5 text-xs font-semibold"
                  >
                    {member.department[lang]}
                  </div>
                </div>

                <p className="mt-3.5 border-t border-slate-100 pt-3 text-[11px] leading-relaxed text-slate-500">
                  {member.focus[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
