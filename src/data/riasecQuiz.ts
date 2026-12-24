import { LocalizedText } from '../types';

export type RiasecCode = 'R' | 'I' | 'A' | 'S' | 'E' | 'C';

export interface RiasecQuestion {
  id: number;
  dimension: RiasecCode;
  text: LocalizedText;
}

export interface RiasecDimensionInfo {
  code: RiasecCode;
  name: LocalizedText;
  archetypeTitle: LocalizedText;
  summary: LocalizedText;
  image: string;
  accent: string;
  bgSoft: string;
  borderSoft: string;
  recommendedDepartmentIds: string[];
}

export const RIASEC_ORDER: RiasecCode[] = ['R', 'I', 'A', 'S', 'E', 'C'];

export const RIASEC_META = {
  eyebrow: {
    tr: 'Holland RIASEC · Bölüm Uyumluluk Keşfi',
    en: 'Holland RIASEC · Department Match Explorer',
  },
  title: {
    tr: 'Senin İçin Hangi Bölüm Daha Uygun?',
    en: 'Which AGÜ Department Fits Your Personality?',
  },
  introText: {
    tr: 'Bu kısa form klinik bir kişilik testi, zeka/yetenek ölçümü ya da kesin karar verdirici bir araç değildir. Holland’ın RIASEC (Mesleki İlgi Alanları) yaklaşımından esinlenerek hazırlanmıştır. Amacı, hangi çalışma biçimlerinin ve konuların ilgini çekebileceğini fark etmene yardımcı olmak ve sitemizdeki röportajlardan sana uygun olanları öne çıkarmaktır.',
    en: 'This short quiz is not a clinical personality test, IQ/aptitude assessment, or definitive decision tool. Inspired by Holland’s RIASEC vocational interest framework, it helps you discover which work styles and topics excite you and highlights the most relevant AGÜ department interviews.',
  },
  howToHint: {
    tr: 'Her ifadeyi "Bunu yapmak bana ne kadar keyif verir / beni ne kadar tanımlar?" diye düşünerek 1 (Hiç katılmıyorum) – 5 (Tamamen katılıyorum) arasında puanla.',
    en: 'Rate each statement from 1 (Strongly Disagree) to 5 (Strongly Agree) based on how much it describes or excites you.',
  },
  resultDisclaimerText: {
    tr: 'Bu sonuçlar klinik bir değerlendirme, zeka/yetenek ölçümü ya da kesin meslek seçimi sunmaz; yalnızca Holland’ın RIASEC ilgi alanları yaklaşımına dayalı bir keşif rehberidir. Bölüm kararını verirken ders programlarını, kendi hedeflerini ve sitemizdeki öğrenci ve akademisyen röportajlarını birlikte değerlendirmeni öneririz.',
    en: 'These results are not a clinical evaluation, aptitude test, or definitive career prescription—they serve solely as an exploratory guide based on Holland’s RIASEC framework. We encourage you to explore curricula, your personal goals, and our interviews together before deciding.',
  },
  scaleLabels: {
    1: { tr: 'Hiç katılmıyorum', en: 'Strongly Disagree' },
    2: { tr: 'Az katılıyorum', en: 'Disagree' },
    3: { tr: 'Kararsızım', en: 'Neutral' },
    4: { tr: 'Katılıyorum', en: 'Agree' },
    5: { tr: 'Tamamen katılıyorum', en: 'Strongly Agree' },
  } as Record<number, LocalizedText>,
};

export const RIASEC_DIMENSIONS: Record<RiasecCode, RiasecDimensionInfo> = {
  R: {
    code: 'R',
    name: { tr: 'Gerçekçi', en: 'Realistic' },
    archetypeTitle: { tr: 'Uygulamacı Kurucu', en: 'The Builder' },
    summary: {
      tr: 'Somut sistemler kurmayı, teknolojiyle ve uygulamalı araçlarla çalışmayı seviyorsun.',
      en: 'You love building tangible systems and working hands-on with technology, tools, and labs.',
    },
    image: './assets/riasec/realistic.jpg',
    accent: '#2C8C7C',
    bgSoft: '#EAF6F3',
    borderSoft: '#B9E3DA',
    recommendedDepartmentIds: [
      'mechanical-engineering',
      'electrical-electronics',
      'civil-engineering',
      'materials-nano',
      'bioengineering',
    ],
  },
  I: {
    code: 'I',
    name: { tr: 'Araştırmacı', en: 'Investigative' },
    archetypeTitle: { tr: 'Bilim Kaşifi', en: 'The Scientist' },
    summary: {
      tr: 'Analiz etmeyi, neden-sonuç ilişkisi kurmayı ve bilimsel verilerle derinleşmeyi seviyorsun.',
      en: 'You enjoy analyzing complex problems, uncovering cause-and-effect, and diving deep into scientific evidence.',
    },
    image: './assets/riasec/investigative.jpg',
    accent: '#88619A',
    bgSoft: '#F4EFF7',
    borderSoft: '#D7C4E2',
    recommendedDepartmentIds: [
      'molecular-biology',
      'computer-engineering',
      'psychology',
      'bioengineering',
    ],
  },
  A: {
    code: 'A',
    name: { tr: 'Sanatsal', en: 'Artistic' },
    archetypeTitle: { tr: 'Vizyoner Tasarımcı', en: 'The Visionary' },
    summary: {
      tr: 'Özgün fikirler üretmeyi, estetik bakış açısını ve kendini yaratıcı yollarla ifade etmeyi seviyorsun.',
      en: 'You thrive on generating original concepts, aesthetic design, and expressing ideas creatively.',
    },
    image: './assets/riasec/artistic.jpg',
    accent: '#D95D78',
    bgSoft: '#FDF0F3',
    borderSoft: '#F4C2CE',
    recommendedDepartmentIds: ['architecture', 'psychology'],
  },
  S: {
    code: 'S',
    name: { tr: 'Sosyal', en: 'Social' },
    archetypeTitle: { tr: 'İnsan Rehberi', en: 'The Mentor' },
    summary: {
      tr: 'İnsanlarla iletişim kurmak, anlamak, destek olmak ve toplumsal fayda üretmek senin güçlü yanın.',
      en: 'Connecting with people, understanding human behavior, mentoring, and creating social impact are your strengths.',
    },
    image: './assets/riasec/social.jpg',
    accent: '#33A474',
    bgSoft: '#ECF7F1',
    borderSoft: '#BCE5D1',
    recommendedDepartmentIds: ['psychology', 'political-science'],
  },
  E: {
    code: 'E',
    name: { tr: 'Girişimci', en: 'Enterprising' },
    archetypeTitle: { tr: 'Stratejist Lider', en: 'The Strategist' },
    summary: {
      tr: 'İnisiyatif almayı, proje başlatmayı, ekip yönetmeyi ve insanları harekete geçirmeyi seviyorsun.',
      en: 'You naturally take initiative, launch ventures, rally teams, and thrive in dynamic decision-making roles.',
    },
    image: './assets/riasec/enterprising.jpg',
    accent: '#D4941F',
    bgSoft: '#FCF6E6',
    borderSoft: '#F2DC9F',
    recommendedDepartmentIds: ['business', 'economics', 'political-science'],
  },
  C: {
    code: 'C',
    name: { tr: 'Düzenli', en: 'Conventional' },
    archetypeTitle: { tr: 'Sistem Mimarı', en: 'The Organizer' },
    summary: {
      tr: 'Planlama, sistem kurma, veri düzenleme ve süreç takibi senin güçlü yanın.',
      en: 'Structured planning, building reliable systems, organizing data, and optimizing workflows come naturally to you.',
    },
    image: './assets/riasec/conventional.jpg',
    accent: '#4298B4',
    bgSoft: '#EDF6F9',
    borderSoft: '#BDE0EC',
    recommendedDepartmentIds: ['industrial-engineering', 'economics', 'computer-engineering'],
  },
};

export const RIASEC_QUESTIONS: RiasecQuestion[] = [
  {
    id: 1,
    dimension: 'R',
    text: {
      tr: 'Bir cihazın, makinenin veya sistemin nasıl çalıştığını parçalarını inceleyerek ya da bizzat kurcalayarak öğrenmek hoşuma gider.',
      en: 'I enjoy learning how a device, machine, or system works by inspecting its parts or experimenting with it hands-on.',
    },
  },
  {
    id: 2,
    dimension: 'R',
    text: {
      tr: 'Masa başında sürekli teori okumaktansa sahada, laboratuvarda veya atölyede somut bir ürün ortaya çıkarmayı tercih ederim.',
      en: 'Rather than only reading theory at a desk, I prefer creating tangible results in a lab, workshop, or the field.',
    },
  },
  {
    id: 3,
    dimension: 'R',
    text: {
      tr: 'Fiziksel bir problemi pratik araçlar ve teknik çözümler kullanarak gidermek bana tatmin verir.',
      en: 'Solving a physical problem using practical tools and technical methods gives me real satisfaction.',
    },
  },
  {
    id: 4,
    dimension: 'I',
    text: {
      tr: 'Bir olayın veya sorunun arkasındaki "neden" ve "nasıl" sorularını verilerle ve araştırmalarla çözmeye çalışmak ilgimi çeker.',
      en: 'I am drawn to uncovering the "why" and "how" behind events or problems through data and research.',
    },
  },
  {
    id: 5,
    dimension: 'I',
    text: {
      tr: 'Karmaşık bir problemi parçalara ayırıp mantıksal analiz yapmak veya bilimsel bir hipotezi test etmek beni heyecanlandırır.',
      en: 'Breaking down a complex problem logically or testing a scientific hypothesis genuinely excites me.',
    },
  },
  {
    id: 6,
    dimension: 'I',
    text: {
      tr: 'Karar verirken sezgilerimden çok kanıtlara, gözlemlere ve sistemli incelemeye güvenirim.',
      en: 'When making decisions, I rely more on evidence, observation, and systematic analysis than gut feelings.',
    },
  },
  {
    id: 7,
    dimension: 'A',
    text: {
      tr: 'Bir fikri görsel tasarım, yazı, dijital içerik veya özgün bir konsept haline getirerek ifade etmekten keyif alırım.',
      en: 'I enjoy expressing ideas through visual design, writing, digital media, or original concepts.',
    },
  },
  {
    id: 8,
    dimension: 'A',
    text: {
      tr: 'Katı kurallara bağlı kalmak yerine kendi bakış açımı katabileceğim, yaratıcılık gerektiren projelerde daha verimli olurum.',
      en: 'I work best on creative projects where I can bring my own perspective rather than following rigid rules.',
    },
  },
  {
    id: 9,
    dimension: 'S',
    text: {
      tr: 'İnsanların yaşadığı zorlukları dinlemek, onlara rehberlik etmek veya gelişimlerine katkı sağlamak beni mutlu eder.',
      en: 'Listening to people’s challenges, guiding them, or contributing to their growth makes me genuinely happy.',
    },
  },
  {
    id: 10,
    dimension: 'S',
    text: {
      tr: 'Bir ekibin içinde insanlarla iletişim kurarak, iş birliği yaparak ve toplumsal fayda üreterek çalışmayı tercih ederim.',
      en: 'I prefer working collaboratively in a team, communicating closely with people to create social value.',
    },
  },
  {
    id: 11,
    dimension: 'S',
    text: {
      tr: 'İnsan davranışlarını, duygularını ve sosyal ilişkilerin dinamiklerini anlamak her zaman ilgimi çekmiştir.',
      en: 'Understanding human behavior, emotions, and the dynamics of social relationships has always fascinated me.',
    },
  },
  {
    id: 12,
    dimension: 'E',
    text: {
      tr: 'Yeni bir proje fikri başlatmak, ekibi organize etmek ve insanları ortak bir hedef etrafında ikna etmek bana doğal gelir.',
      en: 'Launching a new initiative, organizing a team, and rallying people around a shared goal feels natural to me.',
    },
  },
  {
    id: 13,
    dimension: 'E',
    text: {
      tr: 'Rekabetçi, dinamik ve karar alma sorumluluğu gerektiren ortamlarda kendimi enerjik hissederim.',
      en: 'I feel energized in competitive, fast-paced environments that involve decision-making responsibility.',
    },
  },
  {
    id: 14,
    dimension: 'C',
    text: {
      tr: 'Bilgileri düzenli bir sistemde toplamak, tablolaştırmak, plan yapmak ve işlerin eksiksiz yürümesini sağlamak hoşuma gider.',
      en: 'I enjoy organizing information systematically, building plans or spreadsheets, and making sure processes run smoothly.',
    },
  },
  {
    id: 15,
    dimension: 'C',
    text: {
      tr: 'Belirsiz ve dağınık süreçler yerine kuralları, adımları ve hedefleri net olan projelerde daha rahat çalışırım.',
      en: 'I feel most comfortable in structured projects with clear steps, rules, and well-defined goals.',
    },
  },
];

export interface RiasecScoreEntry {
  code: RiasecCode;
  avg: number;
  pct: number;
}

export interface RiasecResult {
  scores: RiasecScoreEntry[];
  top1: RiasecScoreEntry;
  top2: RiasecScoreEntry;
  profileCode: string;
  isBalancedTie: boolean;
  tiedCodes: RiasecCode[];
  recommendedDepartments: {
    departmentId: string;
    matchPct: number;
    matchedCodes: RiasecCode[];
  }[];
}

export function calculateRiasecResult(answers: Record<number, number>): RiasecResult {
  const buckets: Record<RiasecCode, number[]> = {
    R: [],
    I: [],
    A: [],
    S: [],
    E: [],
    C: [],
  };

  for (const q of RIASEC_QUESTIONS) {
    const val = answers[q.id] ?? 3;
    buckets[q.dimension].push(val);
  }

  const scores: RiasecScoreEntry[] = RIASEC_ORDER.map((code) => {
    const vals = buckets[code];
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    const pct = Math.round(((avg - 1) / 4) * 100);
    return { code, avg: Number(avg.toFixed(2)), pct };
  });

  const sorted = [...scores].sort((a, b) => b.avg - a.avg);
  const top1 = sorted[0];
  const top2 = sorted[1];

  const tiedTop = sorted.filter((s) => Math.abs(s.avg - top1.avg) < 0.001);
  const isBalancedTie = tiedTop.length >= 2;
  const tiedCodes = tiedTop.map((s) => s.code);
  const profileCode = `${top1.code}-${top2.code}`;

  // Build department recommendations from top 2 (or all tied top) dimensions
  const scoreMap = Object.fromEntries(scores.map((s) => [s.code, s.pct])) as Record<RiasecCode, number>;
  const deptScores = new Map<string, { scoreSum: number; count: number; codes: Set<RiasecCode> }>();

  const primaryCodes = isBalancedTie ? tiedCodes : [top1.code, top2.code];
  primaryCodes.forEach((code, idx) => {
    const weight = idx === 0 ? 1.0 : 0.88;
    for (const deptId of RIASEC_DIMENSIONS[code].recommendedDepartmentIds) {
      const existing = deptScores.get(deptId) || { scoreSum: 0, count: 0, codes: new Set<RiasecCode>() };
      existing.scoreSum += scoreMap[code] * weight;
      existing.count += weight;
      existing.codes.add(code);
      deptScores.set(deptId, existing);
    }
  });

  // Bonus for departments matching BOTH top dimensions
  const recommendedDepartments = Array.from(deptScores.entries())
    .map(([departmentId, info]) => {
      const base = info.scoreSum / info.count;
      const dualBonus = info.codes.size >= 2 ? 9 : 0;
      const matchPct = Math.min(99, Math.max(45, Math.round(base * 0.85 + 15 + dualBonus)));
      return {
        departmentId,
        matchPct,
        matchedCodes: Array.from(info.codes),
      };
    })
    .sort((a, b) => b.matchPct - a.matchPct || b.matchedCodes.length - a.matchedCodes.length)
    .slice(0, 5);

  return {
    scores,
    top1,
    top2,
    profileCode,
    isBalancedTie,
    tiedCodes,
    recommendedDepartments,
  };
}
