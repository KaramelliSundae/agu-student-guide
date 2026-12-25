import { Department, Faculty, Interview } from '../types';
import { MELISA_TECIK_TRANSCRIPT } from './melisaTranscript';
import { LOCAL_INTERVIEWS_META } from './localInterviewsMeta';

export const HERO_YOUTUBE_ID = 'cMAaW6YR9uY';

export const FACULTIES: Faculty[] = [
  {
    id: 'engineering',
    name: { tr: 'Mühendislik Fakültesi', en: 'Faculty of Engineering' },
    shortName: { tr: 'Mühendislik', en: 'Engineering' },
    description: {
      tr: 'Araştırma odaklı, laboratuvar ağırlıklı ve %100 İngilizce mühendislik programları.',
      en: 'Research-driven, lab-intensive, 100% English engineering programs.',
    },
    accent: '#9E121A',
  },
  {
    id: 'architecture',
    name: { tr: 'Mimarlık Fakültesi', en: 'Faculty of Architecture' },
    shortName: { tr: 'Mimarlık', en: 'Architecture' },
    description: {
      tr: 'Sümer Kampüsü’nün tarihi endüstriyel mirası içinde çağdaş stüdyo eğitimi.',
      en: 'Contemporary studio education inside Sümer Campus’s historic industrial heritage.',
    },
    accent: '#1B365D',
  },
  {
    id: 'managerial',
    name: { tr: 'Yönetim Bilimleri Fakültesi', en: 'Faculty of Managerial Sciences' },
    shortName: { tr: 'Yönetim Bilimleri', en: 'Managerial Sciences' },
    description: {
      tr: 'Küresel ekonomi, veri analitiği ve sürdürülebilir girişimcilik odağı.',
      en: 'Focused on global economics, data analytics, and sustainable entrepreneurship.',
    },
    accent: '#0F4C5C',
  },
  {
    id: 'life-sciences',
    name: { tr: 'Yaşam ve Doğa Bilimleri Fakültesi', en: 'Faculty of Life & Natural Sciences' },
    shortName: { tr: 'Yaşam & Doğa', en: 'Life Sciences' },
    description: {
      tr: 'Biyoteknoloji, genetik ve disiplinlerarası yaşam bilimleri araştırmaları.',
      en: 'Biotechnology, genetics, and interdisciplinary life sciences research.',
    },
    accent: '#1E6F5C',
  },
  {
    id: 'humanities',
    name: { tr: 'İnsan ve Toplum Bilimleri Fakültesi', en: 'Faculty of Humanities & Social Sciences' },
    shortName: { tr: 'İnsan & Toplum', en: 'Humanities' },
    description: {
      tr: 'Küresel politika, insan davranışı ve eleştirel sosyal bilimler perspektifi.',
      en: 'Global politics, human behavior, and critical social sciences perspectives.',
    },
    accent: '#6B2D5C',
  },
  {
    id: 'campus-life',
    name: { tr: 'AGÜ Genel, Yönetim & Kampüs Yaşamı', en: 'AGÜ Leadership, Alumni & Campus Life' },
    shortName: { tr: 'Kampüs & Genel', en: 'Campus & General' },
    description: {
      tr: 'Rektörlük söyleşileri, mezun deneyimleri, %100 İngilizce eğitim ve Kayseri’de kampüs hayatı.',
      en: 'Leadership Q&As, alumni perspectives, 100% English education, and campus life in Kayseri.',
    },
    accent: '#334155',
  },
];

export const DEPARTMENTS: Department[] = [
  // Engineering
  {
    id: 'computer-engineering',
    facultyId: 'engineering',
    code: 'CE',
    name: { tr: 'Bilgisayar Mühendisliği', en: 'Computer Engineering' },
    tagline: {
      tr: 'Yapay zeka, dağıtık sistemler ve yazılım mühendisliğinde proje temelli eğitim.',
      en: 'Project-based education in AI, distributed systems, and software engineering.',
    },
    language: { tr: '%100 İngilizce', en: '100% English' },
    highlights: [
      { tr: 'Lisans Araştırma Bursları', en: 'Undergraduate Research Grants' },
      { tr: 'Yapay Zeka & Sistem Labları', en: 'AI & Systems Labs' },
    ],
  },
  {
    id: 'electrical-electronics',
    facultyId: 'engineering',
    code: 'EE',
    name: { tr: 'Elektrik-Elektronik Mühendisliği', en: 'Electrical & Electronics Engineering' },
    tagline: {
      tr: 'Haberleşme, gömülü sistemler, fotonik ve akıllı enerji teknolojileri.',
      en: 'Communications, embedded systems, photonics, and smart energy technologies.',
    },
    language: { tr: '%100 İngilizce', en: '100% English' },
    highlights: [
      { tr: 'Gömülü & RF Laboratuvarları', en: 'Embedded & RF Labs' },
      { tr: 'Sanayi İş Birliği Projeleri', en: 'Industry Collaboration Projects' },
    ],
  },
  {
    id: 'industrial-engineering',
    facultyId: 'engineering',
    code: 'IE',
    name: { tr: 'Endüstri Mühendisliği', en: 'Industrial Engineering' },
    tagline: {
      tr: 'Veri bilimi, optimizasyon, tedarik zinciri ve sistem tasarımı.',
      en: 'Data science, optimization, supply chains, and systems design.',
    },
    language: { tr: '%100 İngilizce', en: '100% English' },
    highlights: [
      { tr: 'Karar Analitiği', en: 'Decision Analytics' },
      { tr: 'Gerçek Vaka Çalışmaları', en: 'Real-World Case Studies' },
    ],
  },
  {
    id: 'mechanical-engineering',
    facultyId: 'engineering',
    code: 'ME',
    name: { tr: 'Makine Mühendisliği', en: 'Mechanical Engineering' },
    tagline: {
      tr: 'Robotik, termodinamik, yenilenebilir enerji ve ileri üretim sistemleri.',
      en: 'Robotics, thermodynamics, renewable energy, and advanced manufacturing.',
    },
    language: { tr: '%100 İngilizce', en: '100% English' },
    highlights: [
      { tr: 'Mekatronik & CAD Atölyeleri', en: 'Mechatronics & CAD Studios' },
      { tr: 'Enerji Sistemleri', en: 'Energy Systems' },
    ],
  },
  {
    id: 'civil-engineering',
    facultyId: 'engineering',
    code: 'CIV',
    name: { tr: 'İnşaat Mühendisliği', en: 'Civil Engineering' },
    tagline: {
      tr: 'Depreme dayanıklı yapılar, sürdürülebilir altyapı ve akıllı şehirler.',
      en: 'Earthquake-resilient structures, sustainable infrastructure, and smart cities.',
    },
    language: { tr: '%100 İngilizce', en: '100% English' },
    highlights: [
      { tr: 'Yapı Mekaniği Labı', en: 'Structural Mechanics Lab' },
      { tr: 'Sürdürülebilir Kentleşme', en: 'Sustainable Urbanization' },
    ],
  },
  {
    id: 'materials-nano',
    facultyId: 'engineering',
    code: 'MSN',
    name: {
      tr: 'Malzeme Bilimi ve Nanoteknoloji',
      en: 'Materials Science & Nanotechnology',
    },
    tagline: {
      tr: 'Nanomalzemeler, batarya teknolojileri ve yeni nesil kompozitler.',
      en: 'Nanomaterials, battery technologies, and next-generation composites.',
    },
    language: { tr: '%100 İngilizce', en: '100% English' },
    highlights: [
      { tr: 'İleri Karakterizasyon Labı', en: 'Advanced Characterization Lab' },
      { tr: 'Temiz Oda İmkanları', en: 'Cleanroom Facilities' },
    ],
  },

  // Architecture
  {
    id: 'architecture',
    facultyId: 'architecture',
    code: 'ARCH',
    name: { tr: 'Mimarlık', en: 'Architecture' },
    tagline: {
      tr: 'Endüstriyel miras kampüsünde hesaplamalı tasarım ve sürdürülebilir mimarlık.',
      en: 'Computational design and sustainable architecture in an industrial heritage campus.',
    },
    language: { tr: '%100 İngilizce', en: '100% English' },
    highlights: [
      { tr: 'Büyük Ambar Stüdyoları', en: 'Büyük Ambar Design Studios' },
      { tr: 'Dijital Fabrikasyon', en: 'Digital Fabrication' },
    ],
  },

  // Managerial Sciences
  {
    id: 'business',
    facultyId: 'managerial',
    code: 'BA',
    name: { tr: 'İşletme', en: 'Business Administration' },
    tagline: {
      tr: 'Küresel strateji, dijital pazarlama ve etki odaklı girişimcilik.',
      en: 'Global strategy, digital marketing, and impact-driven entrepreneurship.',
    },
    language: { tr: '%100 İngilizce', en: '100% English' },
    highlights: [
      { tr: 'Girişimcilik Ekosistemi', en: 'Entrepreneurship Ecosystem' },
      { tr: 'Uluslararası Vaka Yarışmaları', en: 'Global Case Competitions' },
    ],
  },
  {
    id: 'economics',
    facultyId: 'managerial',
    code: 'ECON',
    name: { tr: 'Ekonomi', en: 'Economics' },
    tagline: {
      tr: 'Ekonometri, davranışsal iktisat ve veri temelli politika analizi.',
      en: 'Econometrics, behavioral economics, and data-driven policy analysis.',
    },
    language: { tr: '%100 İngilizce', en: '100% English' },
    highlights: [
      { tr: 'Nicel Analiz & Veri', en: 'Quantitative Analysis & Data' },
      { tr: 'Küresel Kalkınma', en: 'Global Development' },
    ],
  },

  // Life & Natural Sciences
  {
    id: 'molecular-biology',
    facultyId: 'life-sciences',
    code: 'MBG',
    name: { tr: 'Moleküler Biyoloji ve Genetik', en: 'Molecular Biology & Genetics' },
    tagline: {
      tr: 'Genomik, kanser biyolojisi ve modern moleküler araştırma laboratuvarları.',
      en: 'Genomics, cancer biology, and modern molecular research laboratories.',
    },
    language: { tr: '%100 İngilizce', en: '100% English' },
    highlights: [
      { tr: 'Erken Lab Deneyimi', en: 'Early Lab Experience' },
      { tr: 'Yurt Dışı Staj Ağı', en: 'International Internship Network' },
    ],
  },
  {
    id: 'bioengineering',
    facultyId: 'life-sciences',
    code: 'BIOE',
    name: { tr: 'Biyomühendislik', en: 'Bioengineering' },
    tagline: {
      tr: 'Biyomalzemeler, doku mühendisliği ve sağlık teknolojileri tasarımı.',
      en: 'Biomaterials, tissue engineering, and healthcare technology design.',
    },
    language: { tr: '%100 İngilizce', en: '100% English' },
    highlights: [
      { tr: 'Disiplinlerarası AR-GE', en: 'Interdisciplinary R&D' },
      { tr: 'Biyomedikal İnovasyon', en: 'Biomedical Innovation' },
    ],
  },

  // Humanities & Social Sciences
  {
    id: 'psychology',
    facultyId: 'humanities',
    code: 'PSY',
    name: { tr: 'Psikoloji', en: 'Psychology' },
    tagline: {
      tr: 'Bilişsel, sosyal ve klinik psikolojide deneysel araştırma yaklaşımı.',
      en: 'Experimental research approach across cognitive, social, and clinical psychology.',
    },
    language: { tr: '%100 İngilizce', en: '100% English' },
    highlights: [
      { tr: 'Deneysel Psikoloji Labı', en: 'Experimental Psychology Lab' },
      { tr: 'Saha & Gözlem Projeleri', en: 'Field & Observation Projects' },
    ],
  },
  {
    id: 'political-science',
    facultyId: 'humanities',
    code: 'POLS',
    name: {
      tr: 'Siyaset Bilimi ve Uluslararası İlişkiler',
      en: 'Political Science & International Relations',
    },
    tagline: {
      tr: 'Küresel diplomasi, kamu politikası ve sürdürülebilir kalkınma çalışmaları.',
      en: 'Global diplomacy, public policy, and sustainable development studies.',
    },
    language: { tr: '%100 İngilizce', en: '100% English' },
    highlights: [
      { tr: 'BM & Küresel Sorunlar Odağı', en: 'UN & Global Issues Focus' },
      { tr: 'Diplomasi Simülasyonları', en: 'Diplomacy Simulations' },
    ],
  },

  // Campus & General
  {
    id: 'leadership-alumni',
    facultyId: 'campus-life',
    code: 'AGÜ',
    name: { tr: 'Rektörlük & Mezun Söyleşileri', en: 'Rectorate & Alumni Q&A' },
    tagline: {
      tr: 'Rektöre Sor, Rektör Yardımcısına Sor ve Mezuna Sor yayınları.',
      en: 'Ask the Rector, Ask the Vice Rector, and Ask the Alumni sessions.',
    },
    language: { tr: 'Genel Tanıtım', en: 'University Overview' },
    highlights: [
      { tr: '3. Nesil Üniversite Vizyonu', en: '3rd Gen University Vision' },
      { tr: 'Mezun Kariyer Hikayeleri', en: 'Alumni Career Stories' },
    ],
  },
  {
    id: 'student-life',
    facultyId: 'campus-life',
    code: 'LIFE',
    name: { tr: 'Kampüs, Kayseri & %100 İngilizce', en: 'Campus, Kayseri & 100% English' },
    tagline: {
      tr: 'AGÜ öğrencilerinin gözünden kampüs yaşamı, Kayseri ve yurt dışı fırsatları.',
      en: 'Campus life, living in Kayseri, and global opportunities through AGÜ students’ eyes.',
    },
    language: { tr: 'Öğrenci Gözüyle', en: 'Student Perspective' },
    highlights: [
      { tr: 'Sümer Kampüsü Deneyimi', en: 'Sümer Campus Experience' },
      { tr: 'Erasmus & Yurt Dışı', en: 'Erasmus & Study Abroad' },
    ],
  },
];

export const INTERVIEWS: Interview[] = [
  // ==================== COMPUTER ENGINEERING ====================
  {
    id: 'int-ce-1',
    departmentId: 'computer-engineering',
    facultyId: 'engineering',
    professorName: 'Prof. Dr. Yusuf Zafer Aydın',
    professorTitle: {
      tr: 'Bilgisayar Mühendisliği Öğretim Üyesi',
      en: 'Professor of Computer Engineering',
    },
    researchFocus: {
      tr: 'Bilgisayar Mühendisliği Bölüm Tanıtımı',
      en: 'Computer Engineering Department Overview',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Bilgisayar Mühendisliği - Prof. Dr. Yusuf Zafer Aydın',
      en: 'Tercih Meselesi 2026 | Computer Engineering - Prof. Dr. Yusuf Zafer Aydın',
    },
    summary: {
      tr: 'Prof. Dr. Yusuf Zafer Aydın ile AGÜ Bilgisayar Mühendisliği müfredatı, %100 İngilizce eğitimin katkıları, lisans araştırmaları ve mezunların kariyer yolculukları üzerine kapsamlı söyleşi.',
      en: 'In-depth conversation with Prof. Dr. Yusuf Zafer Aydın on AGÜ Computer Engineering curriculum, 100% English instruction, undergraduate research, and graduate careers.',
    },
    duration: '41:36',
    youtubeId: '5K6rA4RPHA4',
    topics: [
      { tr: 'Bilgisayar Mühendisliği', en: 'Computer Engineering' },
      { tr: 'Tercih Meselesi 2026', en: 'Tercih Meselesi 2026' },
      { tr: 'Kariyer & Araştırma', en: 'Career & Research' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Bölüme Genel Bakış', en: 'Department Overview' } },
      { time: '15:00', label: { tr: 'Müfredat ve Laboratuvarlar', en: 'Curriculum & Labs' } },
      { time: '30:00', label: { tr: 'Aday Öğrencilerden Sorular', en: 'Prospective Student Q&A' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-ce-challenge',
    departmentId: 'computer-engineering',
    facultyId: 'engineering',
    professorName: 'AGÜ Mühendislik Ekibi',
    professorTitle: {
      tr: 'Bölüm Karşılaştırması · Challenge Serisi',
      en: 'Department Comparison · Challenge Series',
    },
    researchFocus: {
      tr: 'Bilgisayar Mühendisliği vs Elektrik-Elektronik Mühendisliği',
      en: 'Computer Engineering vs Electrical & Electronics Engineering',
    },
    title: {
      tr: 'Challenge: Bilgisayar Mühendisliği / Elektrik-Elektronik Mühendisliği',
      en: 'Challenge: Computer Engineering vs Electrical & Electronics Engineering',
    },
    summary: {
      tr: 'Bilgisayar Mühendisliği ve Elektrik-Elektronik Mühendisliği arasında kararsız kalan adaylar için iki bölümün ortak noktaları, farkları ve kariyer alanları.',
      en: 'Comparing Computer Engineering and Electrical & Electronics Engineering for prospective students deciding between the two.',
    },
    duration: '31:22',
    youtubeId: 'KYiWb_xXcQc',
    topics: [
      { tr: 'Challenge', en: 'Challenge' },
      { tr: 'CE vs EE', en: 'CE vs EE' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'İki Bölümün Karşılaştırması', en: 'Side-by-Side Comparison' } },
    ],
    recordedDate: '2026',
  },

  // ==================== ELECTRICAL & ELECTRONICS ====================
  {
    id: 'int-ee-evren-video',
    departmentId: 'electrical-electronics',
    facultyId: 'engineering',
    professorName: 'Prof. Dr. Evren Mutlugün',
    professorTitle: {
      tr: 'Araştırmadan Sorumlu Rektör Yardımcısı · Elektrik-Elektronik Müh. Öğretim Üyesi',
      en: 'Vice Rector for Research · Professor of Electrical & Electronics Engineering',
    },
    researchFocus: {
      tr: 'Geleceğin Meslekleri, Aktif Öğrenme & AGÜ Eğitim Modeli',
      en: 'Future Careers, Active Learning & AGÜ Educational Model',
    },
    title: {
      tr: 'AGÜ Özel Video — Prof. Dr. Evren Mutlugün: Geleceğin Yetkinlikleri ve AGÜ Farkı',
      en: 'AGÜ Exclusive Video — Prof. Evren Mutlugün: Future Competencies & The AGÜ Difference',
    },
    summary: {
      tr: 'Prof. Dr. Evren Mutlugün ile üniversite tercihinde karar alma, değişen dünyada adaptasyon (agility), aktif öğrenme, sanayi iş birliği, soft skills ve sınıf dışı mentorluk modeli.',
      en: 'Exclusive video with Vice Rector Prof. Evren Mutlugün on university decision-making, adaptability in a changing world, active learning, industry collaboration, and competency-based education.',
    },
    duration: LOCAL_INTERVIEWS_META.evrenVideo.duration,
    youtubeId: '',
    localVideoUrl: './videos/evren-mutlugun-agu.mp4',
    posterUrl: './videos/evren-mutlugun-agu-poster.jpg',
    captionsUrl: './videos/evren-mutlugun-agu.vtt',
    isVertical: true,
    transcript: LOCAL_INTERVIEWS_META.evrenVideo.transcript,
    topics: [
      { tr: 'AGÜ Eğitim Modeli', en: 'AGÜ Education Model' },
      { tr: 'Geleceğin Meslekleri', en: 'Future Careers' },
      { tr: 'Aktif Öğrenme & Sanayi', en: 'Active Learning & Industry' },
    ],
    chapters: LOCAL_INTERVIEWS_META.evrenVideo.chapters,
    recordedDate: '2026',
  },
  {
    id: 'int-ee-evren-audio',
    departmentId: 'electrical-electronics',
    facultyId: 'engineering',
    professorName: 'Prof. Dr. Evren Mutlugün',
    professorTitle: {
      tr: 'Elektrik-Elektronik Mühendisliği Öğretim Üyesi · Rektör Yardımcısı',
      en: 'Professor of Electrical & Electronics Engineering · Vice Rector',
    },
    researchFocus: {
      tr: 'Elektrik-Elektronik Mühendisliği, Yapay Zeka & Akademik Girişimcilik',
      en: 'Electrical & Electronics Engineering, AI & Academic Entrepreneurship',
    },
    title: {
      tr: 'Sesli Röportaj: Elektrik-Elektronik Mühendisliği ve Yapay Zeka Çağı — Prof. Dr. Evren Mutlugün',
      en: 'Audio Interview: Electrical & Electronics Engineering in the AI Era — Prof. Evren Mutlugün',
    },
    summary: {
      tr: 'Öğrencimiz Eylül tarafından gerçekleştirilen özel röportaj: EEE’nin doğruları ve yanlışları, bu bölümde mutlu olacak öğrenci profili, yapay zekanın mühendisliğe etkisi ve akademi vs. girişimcilik.',
      en: 'Student-led audio interview covering EEE myths vs. reality, ideal student mindset, how AI reshapes engineering, and comparing academia with entrepreneurship and industry.',
    },
    duration: LOCAL_INTERVIEWS_META.evrenAudio.duration,
    youtubeId: '',
    localAudioUrl: './audio/evren-mutlugun-eee.m4a',
    transcript: LOCAL_INTERVIEWS_META.evrenAudio.transcript,
    topics: [
      { tr: 'EEE Doğrular & Yanlışlar', en: 'EEE Myths & Truths' },
      { tr: 'Yapay Zeka & Mühendislik', en: 'AI & Engineering' },
      { tr: 'Akademi vs. Girişimcilik', en: 'Academia vs. Entrepreneurship' },
    ],
    chapters: LOCAL_INTERVIEWS_META.evrenAudio.chapters,
    recordedDate: '2026',
  },
  {
    id: 'int-ee-1',
    departmentId: 'electrical-electronics',
    facultyId: 'engineering',
    professorName: 'Dr. Öğr. Üyesi Talha Erdem',
    professorTitle: {
      tr: 'Elektrik-Elektronik Müh. Öğretim Üyesi',
      en: 'Asst. Professor of Electrical & Electronics Eng.',
    },
    researchFocus: {
      tr: 'Elektrik-Elektronik Mühendisliği Bölüm Tanıtımı',
      en: 'Electrical & Electronics Engineering Overview',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Elektrik-Elektronik Mühendisliği - Dr. Öğr. Üyesi Talha Erdem',
      en: 'Tercih Meselesi 2026 | Electrical & Electronics Eng. - Asst. Prof. Talha Erdem',
    },
    summary: {
      tr: 'Dr. Öğr. Üyesi Talha Erdem ile AGÜ Elektrik-Elektronik Mühendisliği laboratuvar imkanları, araştırma alanları ve adayların merak ettiği sorular.',
      en: 'Interview with Asst. Prof. Talha Erdem covering AGÜ Electrical & Electronics Engineering labs, research tracks, and prospective student questions.',
    },
    duration: '24:32',
    youtubeId: 'MDAwIyJFD7A',
    topics: [
      { tr: 'Elektrik-Elektronik', en: 'Electrical & Electronics' },
      { tr: 'Laboratuvarlar', en: 'Labs' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Bölüm Tanıtımı', en: 'Program Introduction' } },
      { time: '12:00', label: { tr: 'Laboratuvar & Araştırma', en: 'Labs & Research' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-ee-challenge',
    departmentId: 'electrical-electronics',
    facultyId: 'engineering',
    professorName: 'AGÜ Mühendislik Ekibi',
    professorTitle: {
      tr: 'Bölüm Karşılaştırması · Challenge Serisi',
      en: 'Department Comparison · Challenge Series',
    },
    researchFocus: {
      tr: 'Bilgisayar Mühendisliği vs Elektrik-Elektronik Mühendisliği',
      en: 'Computer Engineering vs Electrical & Electronics Engineering',
    },
    title: {
      tr: 'Challenge: Bilgisayar Mühendisliği / Elektrik-Elektronik Mühendisliği',
      en: 'Challenge: Computer Engineering vs Electrical & Electronics Engineering',
    },
    summary: {
      tr: 'Donanım ve yazılım ekseninde iki bölümün farklarını ve kesişim alanlarını keşfedin.',
      en: 'Explore the differences and overlaps between hardware- and software-focused engineering tracks.',
    },
    duration: '31:22',
    youtubeId: 'KYiWb_xXcQc',
    topics: [
      { tr: 'Challenge', en: 'Challenge' },
      { tr: 'CE vs EE', en: 'CE vs EE' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Karşılaştırma', en: 'Comparison' } },
    ],
    recordedDate: '2026',
  },

  // ==================== INDUSTRIAL ENGINEERING ====================
  {
    id: 'int-ie-1',
    departmentId: 'industrial-engineering',
    facultyId: 'engineering',
    professorName: 'Dr. Öğr. Üyesi Betül Kayışoğlu',
    professorTitle: {
      tr: 'Endüstri Mühendisliği Öğretim Üyesi',
      en: 'Asst. Professor of Industrial Engineering',
    },
    researchFocus: {
      tr: 'Endüstri Mühendisliği Bölüm Tanıtımı',
      en: 'Industrial Engineering Department Overview',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Endüstri Mühendisliği - Dr. Öğr. Üyesi Betül Kayışoğlu',
      en: 'Tercih Meselesi 2026 | Industrial Engineering - Asst. Prof. Betül Kayışoğlu',
    },
    summary: {
      tr: 'Dr. Öğr. Üyesi Betül Kayışoğlu ile AGÜ Endüstri Mühendisliği ders yapısı, sistem optimizasyonu, staj olanakları ve iş dünyası bağlantıları.',
      en: 'Conversation with Asst. Prof. Betül Kayışoğlu on AGÜ Industrial Engineering coursework, optimization, internships, and industry ties.',
    },
    duration: '31:05',
    youtubeId: 'RSoDzFtjdNo',
    topics: [
      { tr: 'Endüstri Mühendisliği', en: 'Industrial Engineering' },
      { tr: 'Optimizasyon & Veri', en: 'Optimization & Data' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Bölüme Giriş', en: 'Introduction' } },
      { time: '15:00', label: { tr: 'Staj ve Kariyer', en: 'Internships & Career' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-ie-challenge',
    departmentId: 'industrial-engineering',
    facultyId: 'engineering',
    professorName: 'AGÜ Mühendislik Ekibi',
    professorTitle: {
      tr: 'Bölüm Karşılaştırması · Challenge Serisi',
      en: 'Department Comparison · Challenge Series',
    },
    researchFocus: {
      tr: 'Endüstri, Makine ve Malzeme Bilimi Karşılaştırması',
      en: 'Industrial, Mechanical & Materials Science Comparison',
    },
    title: {
      tr: 'Challenge: Endüstri Müh. / Makine Müh. / Malzeme Bilimi ve Nanoteknoloji Müh.',
      en: 'Challenge: Industrial Eng. / Mechanical Eng. / Materials Science & Nanotech',
    },
    summary: {
      tr: 'Endüstri, Makine ve Malzeme Bilimi mühendisliklerinin karşılaştırmalı tanıtımı.',
      en: 'Comparative overview of Industrial, Mechanical, and Materials Science & Nanotechnology Engineering.',
    },
    duration: '35:56',
    youtubeId: '-9CF0NyGAZk',
    topics: [
      { tr: 'Challenge', en: 'Challenge' },
      { tr: 'IE / ME / MSN', en: 'IE / ME / MSN' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Üç Bölümün Farkları', en: 'Comparing the Three Programs' } },
    ],
    recordedDate: '2026',
  },

  // ==================== MECHANICAL ENGINEERING ====================
  {
    id: 'int-me-1',
    departmentId: 'mechanical-engineering',
    facultyId: 'engineering',
    professorName: 'Eren Tahiroğlu',
    professorTitle: {
      tr: 'Makine Mühendisliği Bölüm Tanıtımı',
      en: 'Mechanical Engineering Program Spotlight',
    },
    researchFocus: {
      tr: 'Makine Mühendisliği Eğitim & Proje Süreçleri',
      en: 'Mechanical Engineering Education & Projects',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Makine Mühendisliği Bölüm Tanıtımı - Eren Tahiroğlu',
      en: 'Tercih Meselesi 2026 | Mechanical Engineering Overview - Eren Tahiroğlu',
    },
    summary: {
      tr: 'AGÜ Makine Mühendisliği bölümü, laboratuvar ve atölye deneyimleri ile öğrenci projeleri hakkında detaylı tanıtım.',
      en: 'Detailed overview of AGÜ Mechanical Engineering, hands-on workshops, and student engineering projects.',
    },
    duration: '16:04',
    youtubeId: 'WstzwczBisA',
    topics: [
      { tr: 'Makine Mühendisliği', en: 'Mechanical Engineering' },
      { tr: 'Tasarım & Üretim', en: 'Design & Manufacturing' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Bölüm Tanıtımı', en: 'Program Overview' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-me-challenge',
    departmentId: 'mechanical-engineering',
    facultyId: 'engineering',
    professorName: 'AGÜ Mühendislik Ekibi',
    professorTitle: {
      tr: 'Bölüm Karşılaştırması · Challenge Serisi',
      en: 'Department Comparison · Challenge Series',
    },
    researchFocus: {
      tr: 'Endüstri, Makine ve Malzeme Bilimi Karşılaştırması',
      en: 'Industrial, Mechanical & Materials Science Comparison',
    },
    title: {
      tr: 'Challenge: Endüstri Müh. / Makine Müh. / Malzeme Bilimi ve Nanoteknoloji Müh.',
      en: 'Challenge: Industrial Eng. / Mechanical Eng. / Materials Science & Nanotech',
    },
    summary: {
      tr: 'Üç mühendislik disiplininin kesişim alanları ve tercih sürecinde dikkat edilmesi gerekenler.',
      en: 'Overlaps across the three engineering disciplines and key points for prospective students.',
    },
    duration: '35:56',
    youtubeId: '-9CF0NyGAZk',
    topics: [
      { tr: 'Challenge', en: 'Challenge' },
      { tr: 'IE / ME / MSN', en: 'IE / ME / MSN' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Karşılaştırma', en: 'Comparison' } },
    ],
    recordedDate: '2026',
  },

  // ==================== CIVIL ENGINEERING ====================
  {
    id: 'int-civ-1',
    departmentId: 'civil-engineering',
    facultyId: 'engineering',
    professorName: 'Prof. Dr. Burak Uzal',
    professorTitle: {
      tr: 'İnşaat Mühendisliği Öğretim Üyesi',
      en: 'Professor of Civil Engineering',
    },
    researchFocus: {
      tr: 'İnşaat Mühendisliği & Sürdürülebilir Yapılar',
      en: 'Civil Engineering & Sustainable Structures',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | İnşaat Mühendisliği - Prof. Dr. Burak Uzal',
      en: 'Tercih Meselesi 2026 | Civil Engineering - Prof. Dr. Burak Uzal',
    },
    summary: {
      tr: 'Prof. Dr. Burak Uzal ile AGÜ İnşaat Mühendisliği eğitimi, laboratuvar olanakları, sürdürülebilir yapı malzemeleri ve mezuniyet sonrası kariyer fırsatları.',
      en: 'Interview with Prof. Dr. Burak Uzal on AGÜ Civil Engineering education, labs, sustainable materials, and career paths.',
    },
    duration: '33:24',
    youtubeId: 'FBvVdzmCxds',
    topics: [
      { tr: 'İnşaat Mühendisliği', en: 'Civil Engineering' },
      { tr: 'Yapı & Deprem', en: 'Structures & Resilience' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Bölüm Vizyonu', en: 'Department Vision' } },
      { time: '16:00', label: { tr: 'Saha & Laboratuvar', en: 'Field & Lab Work' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-civ-challenge',
    departmentId: 'civil-engineering',
    facultyId: 'engineering',
    professorName: 'AGÜ Mühendislik & Mimarlık',
    professorTitle: {
      tr: 'Bölüm Karşılaştırması · Challenge Serisi',
      en: 'Department Comparison · Challenge Series',
    },
    researchFocus: {
      tr: 'İnşaat Mühendisliği mi Mimarlık mı?',
      en: 'Civil Engineering or Architecture?',
    },
    title: {
      tr: 'Challenge: İnşaat Mühendisliği mi Mimarlık mı?',
      en: 'Challenge: Civil Engineering or Architecture?',
    },
    summary: {
      tr: 'Yapılı çevreye ilgi duyan adaylar için İnşaat Mühendisliği ile Mimarlık arasındaki farklar ve ortak projeler.',
      en: 'Differences and collaborations between Civil Engineering and Architecture for prospective students.',
    },
    duration: '32:41',
    youtubeId: 'U3sX0JUczzM',
    topics: [
      { tr: 'Challenge', en: 'Challenge' },
      { tr: 'İnşaat vs Mimarlık', en: 'Civil vs Architecture' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Karşılaştırma', en: 'Comparison' } },
    ],
    recordedDate: '2026',
  },

  // ==================== MATERIALS SCIENCE & NANOTECH ====================
  {
    id: 'int-msn-mehmet-sahin',
    departmentId: 'materials-nano',
    facultyId: 'engineering',
    professorName: 'Prof. Dr. Mehmet Şahin',
    professorTitle: {
      tr: 'Malzeme Bilimi ve Nanoteknoloji Müh. Kurucu Bölüm Başkanı',
      en: 'Founding Chair, Materials Science & Nanotechnology Engineering',
    },
    researchFocus: {
      tr: 'Yarı İletken Nano Yapılar, Kuantum Fiziği & Yeni Nesil Aygıtlar',
      en: 'Semiconductor Nanostructures, Quantum Physics & Next-Gen Devices',
    },
    title: {
      tr: 'Sesli Röportaj: Nanoteknoloji Mühendisliği, 7+1 Modeli ve Kariyer — Prof. Dr. Mehmet Şahin',
      en: 'Audio Interview: Nanotechnology Engineering, 7+1 Model & Careers — Prof. Mehmet Şahin',
    },
    summary: {
      tr: 'Kurucu Bölüm Başkanı Prof. Dr. Mehmet Şahin ile nanoteknolojinin özü (QLED, kuantum noktalar), temel bilim sevgisi, 7+1 iş yeri/akademik deneyim modeli, ASELSAN Nanoteknoloji ve küresel istihdam.',
      en: 'Exclusive audio interview with Founding Chair Prof. Mehmet Şahin on nanotechnology fundamentals, quantum dots/QLEDs, the 7+1 industry/academic experience track, ASELSAN Nanotechnology, and global careers.',
    },
    duration: LOCAL_INTERVIEWS_META.mehmetSahin.duration,
    youtubeId: '',
    localAudioUrl: './audio/mehmet-sahin-nano.m4a',
    transcript: LOCAL_INTERVIEWS_META.mehmetSahin.transcript,
    topics: [
      { tr: 'Nanoteknoloji & Kuantum', en: 'Nanotechnology & Quantum' },
      { tr: '7+1 Staj & Akademik Yol', en: '7+1 Industry & Academic Track' },
      { tr: 'Savunma Sanayi & Yurt Dışı', en: 'Defense Industry & Global Jobs' },
    ],
    chapters: LOCAL_INTERVIEWS_META.mehmetSahin.chapters,
    recordedDate: '2026',
  },
  {
    id: 'int-msn-1',
    departmentId: 'materials-nano',
    facultyId: 'engineering',
    professorName: 'Prof. Dr. Hakan Usta',
    professorTitle: {
      tr: 'Malzeme Bilimi ve Nanoteknoloji Öğretim Üyesi',
      en: 'Professor of Materials Science & Nanotech',
    },
    researchFocus: {
      tr: 'Malzeme Bilimi, Nanoteknoloji & İleri AR-GE',
      en: 'Materials Science, Nanotechnology & Advanced R&D',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Malzeme Bilimi ve Nanoteknoloji Müh. - Prof. Dr. Hakan Usta',
      en: 'Tercih Meselesi 2026 | Materials Science & Nanotech - Prof. Dr. Hakan Usta',
    },
    summary: {
      tr: 'Prof. Dr. Hakan Usta ile AGÜ Malzeme Bilimi ve Nanoteknoloji Mühendisliği araştırma altyapısı, uluslararası yayınlar ve yüksek teknoloji kariyerleri.',
      en: 'Interview with Prof. Dr. Hakan Usta on AGÜ Materials Science & Nanotechnology research facilities, publications, and deep-tech careers.',
    },
    duration: '30:28',
    youtubeId: '1chKmaW_gxw',
    topics: [
      { tr: 'Nanoteknoloji', en: 'Nanotechnology' },
      { tr: 'AR-GE & Laboratuvar', en: 'R&D & Labs' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Nanoteknoloji Vizyonu', en: 'Nanotechnology Vision' } },
      { time: '14:00', label: { tr: 'Araştırma Fırsatları', en: 'Research Opportunities' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-msn-challenge',
    departmentId: 'materials-nano',
    facultyId: 'engineering',
    professorName: 'AGÜ Mühendislik Ekibi',
    professorTitle: {
      tr: 'Bölüm Karşılaştırması · Challenge Serisi',
      en: 'Department Comparison · Challenge Series',
    },
    researchFocus: {
      tr: 'Endüstri, Makine ve Malzeme Bilimi Karşılaştırması',
      en: 'Industrial, Mechanical & Materials Science Comparison',
    },
    title: {
      tr: 'Challenge: Endüstri Müh. / Makine Müh. / Malzeme Bilimi ve Nanoteknoloji Müh.',
      en: 'Challenge: Industrial Eng. / Mechanical Eng. / Materials Science & Nanotech',
    },
    summary: {
      tr: 'Malzeme Bilimi, Makine ve Endüstri Mühendisliği bölümlerinin karşılaştırmalı sohbeti.',
      en: 'Comparative discussion across Materials Science, Mechanical, and Industrial Engineering.',
    },
    duration: '35:56',
    youtubeId: '-9CF0NyGAZk',
    topics: [
      { tr: 'Challenge', en: 'Challenge' },
      { tr: 'IE / ME / MSN', en: 'IE / ME / MSN' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Karşılaştırma', en: 'Comparison' } },
    ],
    recordedDate: '2026',
  },

  // ==================== ARCHITECTURE ====================
  {
    id: 'int-arch-sinan-akyuz',
    departmentId: 'architecture',
    facultyId: 'architecture',
    professorName: 'Dr. Öğr. Üyesi Sinan Akyüz',
    professorTitle: {
      tr: 'Mimarlık Fakültesi Öğretim Üyesi',
      en: 'Asst. Professor, Faculty of Architecture',
    },
    researchFocus: {
      tr: 'Şehir & Bölge Planlama, Research by Design & Mekan Sosyolojisi',
      en: 'Urban Planning, Research by Design & Spatial Studies',
    },
    title: {
      tr: 'Sesli Röportaj: Mimarlıkta Mitler, Research by Design ve Oyun/Dijital Mekan — Dr. Öğr. Üyesi Sinan Akyüz',
      en: 'Audio Interview: Architecture Myths, Research by Design & Digital Spaces — Dr. Sinan Akyüz',
    },
    summary: {
      tr: 'Dr. Öğr. Üyesi Sinan Akyüz ile çizim/matematik mitleri, AGÜ stüdyo kültürü, tarihi Sümer Kampüsü, müşteri-yönetmelik dengesi, mimarlıktan oyun/sinema tasarımına geçiş ve akademi vs. sektör.',
      en: 'In-depth audio interview with Dr. Sinan Akyüz covering drawing/math myths, AGÜ studio integration, historic Sümer Campus, real-world design constraints, game/cinema spatial design, and academia vs. practice.',
    },
    duration: LOCAL_INTERVIEWS_META.sinanAkyuz.duration,
    youtubeId: '',
    localAudioUrl: './audio/sinan-akyuz-mimarlik.m4a',
    transcript: LOCAL_INTERVIEWS_META.sinanAkyuz.transcript,
    topics: [
      { tr: 'Research by Design', en: 'Research by Design' },
      { tr: 'Çizim & Matematik Mitleri', en: 'Drawing & Math Myths' },
      { tr: 'Oyun & Dijital Mekan', en: 'Game & Digital Space Design' },
    ],
    chapters: LOCAL_INTERVIEWS_META.sinanAkyuz.chapters,
    recordedDate: '2026',
  },
  {
    id: 'int-arch-1',
    departmentId: 'architecture',
    facultyId: 'architecture',
    professorName: 'Doç. Dr. Buket Metin',
    professorTitle: {
      tr: 'Mimarlık Bölümü Öğretim Üyesi',
      en: 'Assoc. Professor of Architecture',
    },
    researchFocus: {
      tr: 'Mimarlık Eğitimi, Stüdyo Kültürü & Sümer Kampüsü',
      en: 'Architectural Education, Studio Culture & Sümer Campus',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Mimarlık - Doç. Dr. Buket Metin',
      en: 'Tercih Meselesi 2026 | Architecture - Assoc. Prof. Buket Metin',
    },
    summary: {
      tr: 'Doç. Dr. Buket Metin ile tarihi Sümer Kampüsü’nde mimarlık stüdyoları, tasarım yaklaşımı, uluslararası deneyim ve mezuniyet sonrası yollar.',
      en: 'Conversation with Assoc. Prof. Buket Metin on architecture studios at historic Sümer Campus, design pedagogy, and global paths.',
    },
    duration: '28:03',
    youtubeId: 'dGzC0eMyH9Q',
    topics: [
      { tr: 'Mimarlık', en: 'Architecture' },
      { tr: 'Stüdyo Kültürü', en: 'Studio Culture' },
      { tr: 'Sümer Kampüsü', en: 'Sümer Campus' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Sümer Kampüsü’nde Mimarlık', en: 'Architecture at Sümer Campus' } },
      { time: '14:00', label: { tr: 'Stüdyo & Jüri Süreci', en: 'Studio & Jury Culture' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-arch-challenge',
    departmentId: 'architecture',
    facultyId: 'architecture',
    professorName: 'AGÜ Mimarlık & Mühendislik',
    professorTitle: {
      tr: 'Bölüm Karşılaştırması · Challenge Serisi',
      en: 'Department Comparison · Challenge Series',
    },
    researchFocus: {
      tr: 'İnşaat Mühendisliği mi Mimarlık mı?',
      en: 'Civil Engineering or Architecture?',
    },
    title: {
      tr: 'Challenge: İnşaat Mühendisliği mi Mimarlık mı?',
      en: 'Challenge: Civil Engineering or Architecture?',
    },
    summary: {
      tr: 'Mimarlık ve İnşaat Mühendisliği arasında karar verirken bilmeniz gereken temel farklar.',
      en: 'Key distinctions to help you choose between Architecture and Civil Engineering.',
    },
    duration: '32:41',
    youtubeId: 'U3sX0JUczzM',
    topics: [
      { tr: 'Challenge', en: 'Challenge' },
      { tr: 'Mimarlık vs İnşaat', en: 'Architecture vs Civil' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Karşılaştırma', en: 'Comparison' } },
    ],
    recordedDate: '2026',
  },

  // ==================== BUSINESS ADMINISTRATION ====================
  {
    id: 'int-bus-1',
    departmentId: 'business',
    facultyId: 'managerial',
    professorName: 'Doç. Dr. Adil Oran',
    professorTitle: {
      tr: 'İşletme Bölümü Öğretim Üyesi',
      en: 'Assoc. Professor of Business Administration',
    },
    researchFocus: {
      tr: 'İşletme, Girişimcilik & Küresel Strateji',
      en: 'Business Administration, Entrepreneurship & Global Strategy',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | İşletme - Doç. Dr. Adil Oran',
      en: 'Tercih Meselesi 2026 | Business Administration - Assoc. Prof. Adil Oran',
    },
    summary: {
      tr: 'Doç. Dr. Adil Oran ile AGÜ İşletme eğitimi, girişimcilik ekosistemi, vaka analizleri ve uluslararası kariyer imkanları üzerine söyleşi.',
      en: 'Interview with Assoc. Prof. Adil Oran on AGÜ Business education, entrepreneurship ecosystem, case studies, and global careers.',
    },
    duration: '37:17',
    youtubeId: '3vbl0zbvSHE',
    topics: [
      { tr: 'İşletme', en: 'Business' },
      { tr: 'Girişimcilik', en: 'Entrepreneurship' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Bölüm Vizyonu', en: 'Department Vision' } },
      { time: '18:00', label: { tr: 'Girişimcilik & Kariyer', en: 'Entrepreneurship & Career' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-bus-challenge',
    departmentId: 'business',
    facultyId: 'managerial',
    professorName: 'AGÜ Yönetim Bilimleri',
    professorTitle: {
      tr: 'Bölüm Karşılaştırması · Challenge Serisi',
      en: 'Department Comparison · Challenge Series',
    },
    researchFocus: {
      tr: 'Ekonomi mi İşletme mi?',
      en: 'Economics or Business Administration?',
    },
    title: {
      tr: 'Challenge: Ekonomi mi İşletme mi?',
      en: 'Challenge: Economics or Business Administration?',
    },
    summary: {
      tr: 'Yönetim Bilimleri Fakültesi’ndeki iki kardeş bölüm: Ekonomi ve İşletme arasındaki farklar.',
      en: 'Comparing the two sister programs in the Faculty of Managerial Sciences: Economics and Business.',
    },
    duration: '33:51',
    youtubeId: 'FxmXAp7QlYI',
    topics: [
      { tr: 'Challenge', en: 'Challenge' },
      { tr: 'Ekonomi vs İşletme', en: 'Economics vs Business' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Karşılaştırma', en: 'Comparison' } },
    ],
    recordedDate: '2026',
  },

  // ==================== ECONOMICS ====================
  {
    id: 'int-econ-mehmet-sari',
    departmentId: 'economics',
    facultyId: 'managerial',
    professorName: 'Dr. Öğr. Üyesi Mehmet Sarı',
    professorTitle: {
      tr: 'Ekonomi Bölümü Öğretim Üyesi',
      en: 'Asst. Professor of Economics',
    },
    researchFocus: {
      tr: 'İktisat Teorisi, Karar Alma Süreçleri & Uluslararası Ekonomi',
      en: 'Economic Theory, Decision-Making & International Economics',
    },
    title: {
      tr: 'AGÜ Ekonomi Özel Röportajı — Dr. Öğr. Üyesi Mehmet Sarı',
      en: 'AGÜ Economics Exclusive Interview — Asst. Prof. Mehmet Sarı',
    },
    summary: {
      tr: 'ABD’de iktisat doktorasını tamamlayan Dr. Öğr. Üyesi Mehmet Sarı ile iktisadın gerçek tanımı (sadece borsa ve para mı?), tercih beklentileri, genç yurt dışı doktoralı kadro ve %100 İngilizce eğitimin farkı.',
      en: 'Exclusive video interview with US-trained Asst. Prof. Mehmet Sarı on what Economics truly studies beyond stocks & finance, realistic student expectations, AGÜ’s agile young faculty, and 100% English instruction.',
    },
    duration: LOCAL_INTERVIEWS_META.mehmetSari.duration,
    youtubeId: '',
    localVideoUrl: './videos/mehmet-sari-econ.mp4',
    posterUrl: './videos/mehmet-sari-econ-poster.jpg',
    captionsUrl: './videos/mehmet-sari-econ.vtt',
    isVertical: false,
    transcript: LOCAL_INTERVIEWS_META.mehmetSari.transcript,
    topics: [
      { tr: 'Karar Alma Bilimi', en: 'Science of Decision-Making' },
      { tr: 'Beklentiler vs. Gerçekler', en: 'Expectations vs. Reality' },
      { tr: '%100 İngilizce Ekonomi', en: '100% English Economics' },
    ],
    chapters: LOCAL_INTERVIEWS_META.mehmetSari.chapters,
    recordedDate: '2026',
  },
  {
    id: 'int-econ-1',
    departmentId: 'economics',
    facultyId: 'managerial',
    professorName: 'Dr. Öğr. Üyesi Tamer Güven',
    professorTitle: {
      tr: 'Ekonomi Bölümü Öğretim Üyesi',
      en: 'Asst. Professor of Economics',
    },
    researchFocus: {
      tr: 'Ekonomi, Veri Analizi & Küresel İktisat',
      en: 'Economics, Data Analysis & Global Markets',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Ekonomi - Dr. Öğr. Üyesi Tamer Güven',
      en: 'Tercih Meselesi 2026 | Economics - Asst. Prof. Tamer Güven',
    },
    summary: {
      tr: 'Dr. Öğr. Üyesi Tamer Güven ile AGÜ Ekonomi bölümü, analitik eğitim yaklaşımı, veri odaklı iktisat ve mezunların çalışma alanları.',
      en: 'Interview with Asst. Prof. Tamer Güven on AGÜ Economics, analytical training, data-driven economics, and graduate careers.',
    },
    duration: '24:53',
    youtubeId: 'bYpNMbmxyzg',
    topics: [
      { tr: 'Ekonomi', en: 'Economics' },
      { tr: 'Veri Analizi', en: 'Data Analysis' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Modern Ekonomi Eğitimi', en: 'Modern Economics Education' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-econ-challenge',
    departmentId: 'economics',
    facultyId: 'managerial',
    professorName: 'AGÜ Yönetim Bilimleri',
    professorTitle: {
      tr: 'Bölüm Karşılaştırması · Challenge Serisi',
      en: 'Department Comparison · Challenge Series',
    },
    researchFocus: {
      tr: 'Ekonomi mi İşletme mi?',
      en: 'Economics or Business Administration?',
    },
    title: {
      tr: 'Challenge: Ekonomi mi İşletme mi?',
      en: 'Challenge: Economics or Business Administration?',
    },
    summary: {
      tr: 'Ekonomi ve İşletme bölümlerinin müfredat, beceri seti ve kariyer ekseninde karşılaştırması.',
      en: 'Comparing Economics and Business across curriculum, skill sets, and careers.',
    },
    duration: '33:51',
    youtubeId: 'FxmXAp7QlYI',
    topics: [
      { tr: 'Challenge', en: 'Challenge' },
      { tr: 'Ekonomi vs İşletme', en: 'Economics vs Business' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Karşılaştırma', en: 'Comparison' } },
    ],
    recordedDate: '2026',
  },

  // ==================== MOLECULAR BIOLOGY & GENETICS ====================
  {
    id: 'int-mbg-melisa-tecik',
    departmentId: 'molecular-biology',
    facultyId: 'life-sciences',
    professorName: 'Melisa Tecik',
    professorTitle: {
      tr: 'Bütünleşik Doktora Öğrencisi · AGÜ MBG (2022 Mezunu)',
      en: 'Integrated PhD Student · AGÜ MBG (Class of 2022)',
    },
    researchFocus: {
      tr: 'İlaç Dirençli Kanser Hücreleri, Epigenetik & Genetik',
      en: 'Drug-Resistant Cancer Cells, Epigenetics & Genetics',
    },
    title: {
      tr: 'AGÜ MBG Öğrenci & Doktora Röportajı — Melisa Tecik',
      en: 'AGÜ MBG Student & PhD Interview — Melisa Tecik',
    },
    summary: {
      tr: 'AGÜ Moleküler Biyoloji ve Genetik 2022 mezunu ve bütünleşik doktora öğrencisi Melisa Tecik ile laboratuvar yoğunluğu, genç akademik kadro, TÜBİTAK 2209/TÜSEB projeleri, yapay zeka & biyoinformatik dersleri, Erasmus ve kariyer deneyimi.',
      en: 'Interview with AGÜ MBG alumna and integrated PhD student Melisa Tecik covering hands-on lab culture, young faculty, TÜBİTAK 2209/TÜSEB undergraduate research, AI & bioinformatics, Erasmus, and career advice.',
    },
    duration: '06:24',
    youtubeId: '',
    localVideoUrl: './videos/melisa-tecik-mbg.mp4',
    posterUrl: './videos/melisa-tecik-mbg-poster.jpg',
    captionsUrl: './videos/melisa-tecik-mbg.vtt',
    isVertical: true,
    transcript: MELISA_TECIK_TRANSCRIPT,
    topics: [
      { tr: 'Doktora & Kanser Araştırması', en: 'PhD & Cancer Research' },
      { tr: 'TÜBİTAK 2209 & TÜSEB', en: 'TÜBİTAK 2209 & TÜSEB' },
      { tr: 'Biyoinformatik & Yapay Zeka', en: 'Bioinformatics & AI' },
      { tr: 'Erasmus & Lab Deneyimi', en: 'Erasmus & Lab Experience' },
    ],
    chapters: [
      {
        time: '00:00',
        label: {
          tr: "Giriş ve Melisa Tecik'in akademik yolculuğu",
          en: "Introduction & Melisa Tecik's academic journey",
        },
      },
      {
        time: '01:08',
        label: {
          tr: "AGÜ Yaşam ve Doğa Bilimleri Fakültesi'ni ayıran özellikler",
          en: 'What sets AGÜ Faculty of Life & Natural Sciences apart',
        },
      },
      {
        time: '02:53',
        label: {
          tr: 'Lisans öğrencilerinin araştırma projeleri (TÜBİTAK 2209 & TÜSEB)',
          en: 'Undergraduate research projects (TÜBİTAK 2209 & TÜSEB)',
        },
      },
      {
        time: '03:48',
        label: {
          tr: 'Yapay zeka ve biyoinformatik alanında AGÜ MBG eğitimi',
          en: 'AI and bioinformatics preparation in AGÜ MBG',
        },
      },
      {
        time: '04:47',
        label: {
          tr: 'Not ortalaması, laboratuvar deneyimi ve kariyer yolları',
          en: 'GPA, lab experience, and career paths',
        },
      },
      {
        time: '06:09',
        label: {
          tr: 'Kapanış ve aday öğrencilere mesaj',
          en: 'Closing & message to prospective students',
        },
      },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-mbg-1',
    departmentId: 'molecular-biology',
    facultyId: 'life-sciences',
    professorName: 'Dr. Öğr. Üyesi Sebiha Çevik Kaplan',
    professorTitle: {
      tr: 'Moleküler Biyoloji ve Genetik Öğretim Üyesi',
      en: 'Asst. Professor of Molecular Biology & Genetics',
    },
    researchFocus: {
      tr: 'Moleküler Biyoloji, Genetik & Lisans Araştırmaları',
      en: 'Molecular Biology, Genetics & Undergrad Research',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Moleküler Biyoloji ve Genetik - Dr. Öğr. Üyesi Sebiha Çevik Kaplan',
      en: 'Tercih Meselesi 2026 | Molecular Biology & Genetics - Asst. Prof. Sebiha Çevik Kaplan',
    },
    summary: {
      tr: 'Dr. Öğr. Üyesi Sebiha Çevik Kaplan ile AGÜ Moleküler Biyoloji ve Genetik laboratuvar kültürü, bilimsel araştırma fırsatları ve yurt dışı yüksek lisans/doktora süreçleri.',
      en: 'Interview with Asst. Prof. Sebiha Çevik Kaplan on AGÜ Molecular Biology & Genetics lab culture, research training, and global grad school pathways.',
    },
    duration: '19:01',
    youtubeId: 'Q82uEs34apg',
    topics: [
      { tr: 'Moleküler Biyoloji', en: 'Molecular Biology' },
      { tr: 'Genetik & Lab', en: 'Genetics & Labs' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Bölüm ve Laboratuvarlar', en: 'Department & Labs' } },
      { time: '10:00', label: { tr: 'Akademik Kariyer', en: 'Academic Career' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-mbg-challenge',
    departmentId: 'molecular-biology',
    facultyId: 'life-sciences',
    professorName: 'AGÜ Yaşam ve Doğa Bilimleri',
    professorTitle: {
      tr: 'Bölüm Karşılaştırması · Challenge Serisi',
      en: 'Department Comparison · Challenge Series',
    },
    researchFocus: {
      tr: 'Moleküler Biyoloji ve Genetik / Biyomühendislik',
      en: 'Molecular Biology & Genetics vs Bioengineering',
    },
    title: {
      tr: 'Challenge: Moleküler Biyoloji ve Genetik / Biyomühendislik',
      en: 'Challenge: Molecular Biology & Genetics vs Bioengineering',
    },
    summary: {
      tr: 'Yaşam bilimlerinde temel bilim mi yoksa mühendislik yaklaşımı mı? İki bölümün detaylı karşılaştırması.',
      en: 'Basic science or engineering in life sciences? A detailed comparison of MBG and Bioengineering.',
    },
    duration: '44:35',
    youtubeId: 'F5SgzNK3f98',
    topics: [
      { tr: 'Challenge', en: 'Challenge' },
      { tr: 'MBG vs Biyomühendislik', en: 'MBG vs Bioengineering' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Karşılaştırma', en: 'Comparison' } },
    ],
    recordedDate: '2026',
  },

  // ==================== BIOENGINEERING ====================
  {
    id: 'int-bioe-1',
    departmentId: 'bioengineering',
    facultyId: 'life-sciences',
    professorName: 'Doç. Dr. İsmail Alper İşoğlu',
    professorTitle: {
      tr: 'Biyomühendislik Öğretim Üyesi',
      en: 'Assoc. Professor of Bioengineering',
    },
    researchFocus: {
      tr: 'Biyomühendislik, Biyomalzemeler & Sağlık Teknolojileri',
      en: 'Bioengineering, Biomaterials & Health Tech',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Biyomühendislik - Doç. Dr. İsmail Alper İşoğlu',
      en: 'Tercih Meselesi 2026 | Bioengineering - Assoc. Prof. İsmail Alper İşoğlu',
    },
    summary: {
      tr: 'Doç. Dr. İsmail Alper İşoğlu ile AGÜ Biyomühendislik bölümü, disiplinlerarası projeler, laboratuvar altyapısı ve biyoteknoloji sektörü.',
      en: 'Interview with Assoc. Prof. İsmail Alper İşoğlu on AGÜ Bioengineering, interdisciplinary projects, labs, and the biotech industry.',
    },
    duration: '46:41',
    youtubeId: 'OFyqv-Kcjh8',
    topics: [
      { tr: 'Biyomühendislik', en: 'Bioengineering' },
      { tr: 'Biyoteknoloji', en: 'Biotechnology' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Bölüm Tanıtımı', en: 'Program Introduction' } },
      { time: '22:00', label: { tr: 'AR-GE & Kariyer', en: 'R&D & Career' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-bioe-challenge',
    departmentId: 'bioengineering',
    facultyId: 'life-sciences',
    professorName: 'AGÜ Yaşam ve Doğa Bilimleri',
    professorTitle: {
      tr: 'Bölüm Karşılaştırması · Challenge Serisi',
      en: 'Department Comparison · Challenge Series',
    },
    researchFocus: {
      tr: 'Moleküler Biyoloji ve Genetik / Biyomühendislik',
      en: 'Molecular Biology & Genetics vs Bioengineering',
    },
    title: {
      tr: 'Challenge: Moleküler Biyoloji ve Genetik / Biyomühendislik',
      en: 'Challenge: Molecular Biology & Genetics vs Bioengineering',
    },
    summary: {
      tr: 'Moleküler Biyoloji ve Genetik ile Biyomühendislik arasındaki ders, laboratuvar ve kariyer farkları.',
      en: 'Comparing Molecular Biology & Genetics and Bioengineering across courses, labs, and careers.',
    },
    duration: '44:35',
    youtubeId: 'F5SgzNK3f98',
    topics: [
      { tr: 'Challenge', en: 'Challenge' },
      { tr: 'MBG vs Biyomühendislik', en: 'MBG vs Bioengineering' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Karşılaştırma', en: 'Comparison' } },
    ],
    recordedDate: '2026',
  },

  // ==================== PSYCHOLOGY ====================
  {
    id: 'int-psy-omer-topuz',
    departmentId: 'psychology',
    facultyId: 'humanities',
    professorName: 'Arş. Gör. Ömer Topuz',
    professorTitle: {
      tr: 'Psikoloji Bölümü Araştırma Görevlisi · ODTÜ Doktora Adayı',
      en: 'Research Assistant in Psychology · METU PhD Candidate',
    },
    researchFocus: {
      tr: 'Sosyal Psikoloji, Gruplar Arası İlişkiler & Cinsiyet Psikolojisi',
      en: 'Social Psychology, Intergroup Relations & Gender Psychology',
    },
    title: {
      tr: 'AGÜ Psikoloji Özel Röportajı — Arş. Gör. Ömer Topuz',
      en: 'AGÜ Psychology Exclusive Interview — Res. Asst. Ömer Topuz',
    },
    summary: {
      tr: 'Psikoloji 3. sınıf öğrencimiz Betül ile Arş. Gör. Ömer Topuz’un kapsamlı söyleşisi: Psikoloji–PDR–Sosyoloji farkları, "iyi dinleyici" yanılgısı, yüksek lisanssız kariyer yolları, erken araştırma deneyimi ve lise son sınıf tavsiyesi.',
      en: 'Comprehensive student-led video interview with Res. Asst. Ömer Topuz covering Psychology vs. PDR & Sociology, common misconceptions, career paths beyond clinical therapy, early research, and advice for seniors.',
    },
    duration: LOCAL_INTERVIEWS_META.omerTopuz.duration,
    youtubeId: '',
    localVideoUrl: './videos/omer-topuz-psikoloji.mp4',
    posterUrl: './videos/omer-topuz-psikoloji-poster.jpg',
    captionsUrl: './videos/omer-topuz-psikoloji.vtt',
    isVertical: true,
    transcript: LOCAL_INTERVIEWS_META.omerTopuz.transcript,
    topics: [
      { tr: 'Psikoloji vs. PDR & Sosyoloji', en: 'Psychology vs. PDR & Sociology' },
      { tr: 'Terapi Dışı Kariyerler', en: 'Careers Beyond Therapy' },
      { tr: 'Sosyal Kimlik & Araştırma', en: 'Social Identity & Research' },
    ],
    chapters: LOCAL_INTERVIEWS_META.omerTopuz.chapters,
    recordedDate: '2026',
  },
  {
    id: 'int-psy-1',
    departmentId: 'psychology',
    facultyId: 'humanities',
    professorName: 'Dr. Muhammed Coşkun',
    professorTitle: {
      tr: 'Psikoloji Bölümü Öğretim Üyesi',
      en: 'Asst. Professor of Psychology',
    },
    researchFocus: {
      tr: 'Psikoloji Eğitimi & Araştırma Yöntemleri',
      en: 'Psychology Education & Research Methods',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Psikoloji - Dr. Muhammed Coşkun',
      en: 'Tercih Meselesi 2026 | Psychology - Dr. Muhammed Coşkun',
    },
    summary: {
      tr: 'Dr. Muhammed Coşkun ile AGÜ Psikoloji müfredatı, bilimsel araştırma yaklaşımı, uygulamalı çalışmalar ve uzmanlaşma alanları.',
      en: 'Interview with Dr. Muhammed Coşkun on AGÜ Psychology curriculum, scientific research training, and specialization pathways.',
    },
    duration: '32:48',
    youtubeId: 'cpcIJ8g7RmY',
    topics: [
      { tr: 'Psikoloji', en: 'Psychology' },
      { tr: 'Araştırma', en: 'Research' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Psikoloji Yaklaşımımız', en: 'Our Approach to Psychology' } },
      { time: '16:00', label: { tr: 'Uzmanlaşma & Kariyer', en: 'Specialization & Career' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-psy-challenge',
    departmentId: 'psychology',
    facultyId: 'humanities',
    professorName: 'AGÜ İnsan ve Toplum Bilimleri',
    professorTitle: {
      tr: 'Bölüm Karşılaştırması · Challenge Serisi',
      en: 'Department Comparison · Challenge Series',
    },
    researchFocus: {
      tr: 'Siyaset Bilimi ve Uluslararası İlişkiler / Psikoloji',
      en: 'Political Science & IR vs Psychology',
    },
    title: {
      tr: 'Challenge: Siyaset Bilimi ve Uluslararası İlişkiler / Psikoloji',
      en: 'Challenge: Political Science & IR vs Psychology',
    },
    summary: {
      tr: 'İnsan ve Toplum Bilimleri Fakültesi’ndeki iki bölümün karşılaştırması.',
      en: 'Comparing the two programs in the Faculty of Humanities & Social Sciences.',
    },
    duration: '43:17',
    youtubeId: 'D6NlxA2O3wU',
    topics: [
      { tr: 'Challenge', en: 'Challenge' },
      { tr: 'POLS vs Psikoloji', en: 'POLS vs Psychology' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Karşılaştırma', en: 'Comparison' } },
    ],
    recordedDate: '2026',
  },

  // ==================== POLITICAL SCIENCE & IR ====================
  {
    id: 'int-pols-1',
    departmentId: 'political-science',
    facultyId: 'humanities',
    professorName: 'Doç. Dr. Gökten Doğangün',
    professorTitle: {
      tr: 'Siyaset Bilimi ve Uluslararası İlişkiler Öğretim Üyesi',
      en: 'Assoc. Professor of Political Science & IR',
    },
    researchFocus: {
      tr: 'Küresel Politika, Diplomasi & Uluslararası İlişkiler',
      en: 'Global Politics, Diplomacy & International Relations',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Siyaset Bilimi ve Uluslararası İlişkiler - Doç. Dr. Gökten Doğangün',
      en: 'Tercih Meselesi 2026 | Political Science & IR - Assoc. Prof. Gökten Doğangün',
    },
    summary: {
      tr: 'Doç. Dr. Gökten Doğangün ile AGÜ Siyaset Bilimi ve Uluslararası İlişkiler eğitimi, uluslararası bağlantılar ve mezunların kariyer yolculukları.',
      en: 'Interview with Assoc. Prof. Gökten Doğangün on AGÜ Political Science & IR, global connections, and graduate paths.',
    },
    duration: '29:00',
    youtubeId: '5zO-0PQ5CXM',
    topics: [
      { tr: 'Siyaset Bilimi', en: 'Political Science' },
      { tr: 'Uluslararası İlişkiler', en: 'International Relations' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Uluslararası Vizyon', en: 'International Vision' } },
      { time: '14:00', label: { tr: 'Kariyer & Değişim', en: 'Career & Exchange' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-pols-challenge',
    departmentId: 'political-science',
    facultyId: 'humanities',
    professorName: 'AGÜ İnsan ve Toplum Bilimleri',
    professorTitle: {
      tr: 'Bölüm Karşılaştırması · Challenge Serisi',
      en: 'Department Comparison · Challenge Series',
    },
    researchFocus: {
      tr: 'Siyaset Bilimi ve Uluslararası İlişkiler / Psikoloji',
      en: 'Political Science & IR vs Psychology',
    },
    title: {
      tr: 'Challenge: Siyaset Bilimi ve Uluslararası İlişkiler / Psikoloji',
      en: 'Challenge: Political Science & IR vs Psychology',
    },
    summary: {
      tr: 'Siyaset Bilimi ve Uluslararası İlişkiler ile Psikoloji bölümlerinin karşılaştırmalı söyleşisi.',
      en: 'Comparative discussion between Political Science & IR and Psychology.',
    },
    duration: '43:17',
    youtubeId: 'D6NlxA2O3wU',
    topics: [
      { tr: 'Challenge', en: 'Challenge' },
      { tr: 'POLS vs Psikoloji', en: 'POLS vs Psychology' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Karşılaştırma', en: 'Comparison' } },
    ],
    recordedDate: '2026',
  },

  // ==================== CAMPUS & GENERAL ====================
  {
    id: 'int-leadership-evren',
    departmentId: 'leadership-alumni',
    facultyId: 'campus-life',
    professorName: 'Prof. Dr. Evren Mutlugün',
    professorTitle: {
      tr: 'Araştırmadan Sorumlu Rektör Yardımcısı · Elektrik-Elektronik Müh.',
      en: 'Vice Rector for Research · Electrical & Electronics Engineering',
    },
    researchFocus: {
      tr: 'AGÜ Eğitim Vizyonu, Aktif Öğrenme & Geleceğin Yetkinlikleri',
      en: 'AGÜ Educational Vision, Active Learning & Future Competencies',
    },
    title: {
      tr: 'Rektör Yardımcısı Prof. Dr. Evren Mutlugün ile AGÜ Eğitim Modeli ve Tercih Rehberi',
      en: 'Vice Rector Prof. Evren Mutlugün on AGÜ’s Education Model & Choosing a University',
    },
    summary: {
      tr: 'AGÜ Araştırmadan Sorumlu Rektör Yardımcısı Prof. Dr. Evren Mutlugün’ün aday öğrencilere özel videosu: değişen dünyada yetkinlik kazanma, sınıf dışı aktif öğrenme, sanayi iş birliği ve akran öğrenmesi.',
      en: 'Special message from AGÜ Vice Rector Prof. Evren Mutlugün to prospective students on adaptability, beyond-classroom mentorship, industry ties, soft skills, and peer learning.',
    },
    duration: LOCAL_INTERVIEWS_META.evrenVideo.duration,
    youtubeId: '',
    localVideoUrl: './videos/evren-mutlugun-agu.mp4',
    posterUrl: './videos/evren-mutlugun-agu-poster.jpg',
    captionsUrl: './videos/evren-mutlugun-agu.vtt',
    isVertical: true,
    transcript: LOCAL_INTERVIEWS_META.evrenVideo.transcript,
    topics: [
      { tr: 'Rektör Yardımcısı Mesajı', en: 'Vice Rector Message' },
      { tr: 'Yetkinlik Havuzu & Mentorluk', en: 'Competencies & Mentorship' },
      { tr: 'AGÜ Kampüs Ekosistemi', en: 'AGÜ Campus Ecosystem' },
    ],
    chapters: LOCAL_INTERVIEWS_META.evrenVideo.chapters,
    recordedDate: '2026',
  },
  {
    id: 'int-rector-radyoturk',
    departmentId: 'leadership-alumni',
    facultyId: 'campus-life',
    professorName: 'Prof. Dr. Cengiz Yılmaz',
    professorTitle: {
      tr: 'Abdullah Gül Üniversitesi Rektörü · Radyo Türk (Uyan Kayseri)',
      en: 'Rector of Abdullah Gül University · Radyo Türk (Uyan Kayseri)',
    },
    researchFocus: {
      tr: 'Üniversite–Sanayi İş Birliği, Ar-Ge & İnovasyon',
      en: 'University–Industry Collaboration, R&D & Innovation',
    },
    title: {
      tr: 'Radyo Türk · Uyan Kayseri | Kayseri Sanayisi Bilimin Gücünden Yeterince Faydalanıyor mu? — Prof. Dr. Cengiz Yılmaz',
      en: 'Radyo Türk · Uyan Kayseri | Does Kayseri Industry Leverage Science Enough? — Prof. Cengiz Yılmaz',
    },
    summary: {
      tr: 'Mesut Bayazıt’ın moderatörlüğünde Radyo Türk “Uyan Kayseri” programına konuk olan AGÜ Rektörü Prof. Dr. Cengiz Yılmaz, Kayseri sanayisinin üretim gücü, üniversite–sanayi iş birliği, Ar-Ge ve AGÜ’nün bilimsel katkısını değerlendiriyor.',
      en: 'AGÜ Rector Prof. Cengiz Yılmaz joins Mesut Bayazıt on Radyo Türk’s “Uyan Kayseri” to discuss university–industry collaboration, R&D, innovation capacity, and AGÜ’s scientific impact in Kayseri.',
    },
    duration: 'Radyo Türk',
    youtubeId: 'RJk0hb4Kuvg',
    topics: [
      { tr: 'Üniversite–Sanayi İş Birliği', en: 'University–Industry Collaboration' },
      { tr: 'Ar-Ge & İnovasyon', en: 'R&D & Innovation' },
      { tr: 'Radyo Türk Yayını', en: 'Radyo Türk Broadcast' },
    ],
    chapters: [
      {
        time: '00:00',
        label: {
          tr: 'Radyo Türk · Uyan Kayseri Yayını (Prof. Dr. Cengiz Yılmaz)',
          en: 'Radyo Türk · Uyan Kayseri Broadcast (Prof. Cengiz Yılmaz)',
        },
      },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-rector',
    departmentId: 'leadership-alumni',
    facultyId: 'campus-life',
    professorName: 'Prof. Dr. Cengiz Yılmaz',
    professorTitle: {
      tr: 'Abdullah Gül Üniversitesi Rektörü',
      en: 'Rector of Abdullah Gül University',
    },
    researchFocus: {
      tr: 'AGÜ Vizyonu & 3. Nesil Üniversite Modeli',
      en: 'AGÜ Vision & 3rd Generation University Model',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Rektöre Sor - Prof. Dr. Cengiz Yılmaz',
      en: 'Tercih Meselesi 2026 | Ask the Rector - Prof. Dr. Cengiz Yılmaz',
    },
    summary: {
      tr: 'AGÜ Rektörü Prof. Dr. Cengiz Yılmaz aday öğrencilerin üniversite, eğitim modeli ve gelecek vizyonu hakkındaki sorularını yanıtlıyor.',
      en: 'AGÜ Rector Prof. Dr. Cengiz Yılmaz answers prospective students’ questions on the university’s model and future vision.',
    },
    duration: '43:18',
    youtubeId: 'Ao8RqBNvwwo',
    topics: [
      { tr: 'Rektöre Sor', en: 'Ask the Rector' },
      { tr: 'AGÜ Vizyonu', en: 'AGÜ Vision' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Rektörlük Söyleşisi', en: 'Rector Q&A' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-vice-rector',
    departmentId: 'leadership-alumni',
    facultyId: 'campus-life',
    professorName: 'Prof. Dr. Evren Mutlugün',
    professorTitle: {
      tr: 'Abdullah Gül Üniversitesi Rektör Yardımcısı',
      en: 'Vice Rector of Abdullah Gül University',
    },
    researchFocus: {
      tr: 'Araştırma Ekosistemi & Akademik Fırsatlar',
      en: 'Research Ecosystem & Academic Opportunities',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Rektör Yardımcısına Sor - Prof. Dr. Evren Mutlugün',
      en: 'Tercih Meselesi 2026 | Ask the Vice Rector - Prof. Dr. Evren Mutlugün',
    },
    summary: {
      tr: 'Prof. Dr. Evren Mutlugün ile AGÜ’nün araştırma kültürü, uluslararası sıralamaları ve öğrenci destekleri.',
      en: 'Discussion with Prof. Dr. Evren Mutlugün on AGÜ’s research culture, global rankings, and student support.',
    },
    duration: '1:10:22',
    youtubeId: 'dmlxKt8e_BM',
    topics: [
      { tr: 'Rektör Yardımcısına Sor', en: 'Ask the Vice Rector' },
      { tr: 'Araştırma', en: 'Research' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Soru-Cevap', en: 'Q&A Session' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-alumni',
    departmentId: 'leadership-alumni',
    facultyId: 'campus-life',
    professorName: 'AGÜ Mezunları',
    professorTitle: {
      tr: 'Mezun Deneyimleri · Tercih Meselesi 2026',
      en: 'Alumni Perspectives · Tercih Meselesi 2026',
    },
    researchFocus: {
      tr: 'Mezuniyet Sonrası Kariyer & AGÜ Deneyimi',
      en: 'Post-Graduation Careers & AGÜ Experience',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Mezuna Sor',
      en: 'Tercih Meselesi 2026 | Ask the Alumni',
    },
    summary: {
      tr: 'AGÜ mezunları üniversite yıllarını, iş dünyasına ve yurt dışı yüksek lisans süreçlerine geçişlerini anlatıyor.',
      en: 'AGÜ alumni share their university years and transitions into global careers and graduate schools.',
    },
    duration: '1:03:30',
    youtubeId: '3t-YsxeMkvM',
    topics: [
      { tr: 'Mezuna Sor', en: 'Ask the Alumni' },
      { tr: 'Kariyer', en: 'Careers' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Mezun Hikayeleri', en: 'Alumni Stories' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-campus-life',
    departmentId: 'student-life',
    facultyId: 'campus-life',
    professorName: 'Enes Akay',
    professorTitle: {
      tr: 'AGÜ Biyomühendislik Öğrencisi',
      en: 'AGÜ Bioengineering Student',
    },
    researchFocus: {
      tr: 'Kampüste Yaşam & Kayseri’de Öğrenci Olmak',
      en: 'Campus Life & Student Life in Kayseri',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Kampüste Yaşam & Kayseri’de Yaşam - Enes Akay',
      en: 'Tercih Meselesi 2026 | Campus Life & Living in Kayseri - Enes Akay',
    },
    summary: {
      tr: 'AGÜ öğrencisi Enes Akay’ın gözünden Sümer Kampüsü, yurtlar, öğrenci kulüpleri ve Kayseri’de öğrenci hayatı.',
      en: 'Sümer Campus, dorms, student clubs, and student life in Kayseri from AGÜ student Enes Akay.',
    },
    duration: '24:03',
    youtubeId: 'Yl9sY6-RGe4',
    topics: [
      { tr: 'Kampüste Yaşam', en: 'Campus Life' },
      { tr: 'Kayseri', en: 'Kayseri' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'Kampüs & Şehir Deneyimi', en: 'Campus & City Life' } },
    ],
    recordedDate: '2026',
  },
  {
    id: 'int-english-abroad',
    departmentId: 'student-life',
    facultyId: 'campus-life',
    professorName: 'Goncagül Yüksel',
    professorTitle: {
      tr: 'AGÜ Psikoloji Öğrencisi',
      en: 'AGÜ Psychology Student',
    },
    researchFocus: {
      tr: '%100 İngilizce Eğitim & Yurt Dışı Olanakları',
      en: '100% English Instruction & Study Abroad',
    },
    title: {
      tr: 'Tercih Meselesi 2026 | Neden %100 İngilizce & Yurt Dışı Olanakları - Goncagül Yüksel',
      en: 'Tercih Meselesi 2026 | Why 100% English & Study Abroad - Goncagül Yüksel',
    },
    summary: {
      tr: 'AGÜ Psikoloji öğrencisi Goncagül Yüksel, %100 İngilizce eğitimin avantajlarını ve yurt dışı değişim/staj fırsatlarını anlatıyor.',
      en: 'AGÜ Psychology student Goncagül Yüksel discusses 100% English education and international exchange opportunities.',
    },
    duration: '22:13',
    youtubeId: 'M35VnYsWYdU',
    topics: [
      { tr: '%100 İngilizce', en: '100% English' },
      { tr: 'Yurt Dışı', en: 'Study Abroad' },
    ],
    chapters: [
      { time: '00:00', label: { tr: 'İngilizce & Uluslararası Fırsatlar', en: 'English & Global Opportunities' } },
    ],
    recordedDate: '2026',
  },
];
