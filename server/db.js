import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

export function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  const [salt, originalHash] = stored.split(':');
  if (!salt || !originalHash) return false;
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(originalHash, 'hex'), Buffer.from(derived, 'hex'));
}

function createInitialData() {
  const now = Date.now();
  const hour = 3600 * 1000;
  const day = 24 * hour;

  const users = [
    {
      id: 'usr_demo',
      name: 'Deniz Kaya',
      email: 'demo@agu.edu.tr',
      role: 'student',
      department: 'Computer Engineering',
      passwordHash: hashPassword('agu2026'),
      createdAt: new Date(now - 30 * day).toISOString(),
    },
    {
      id: 'usr_prospective',
      name: 'Emre Yılmaz',
      email: 'emre@example.com',
      role: 'prospective',
      department: '',
      passwordHash: hashPassword('agu2026'),
      createdAt: new Date(now - 14 * day).toISOString(),
    },
    {
      id: 'usr_alumni',
      name: 'Selin Arslan',
      email: 'selin@agu.edu.tr',
      role: 'alumni',
      department: 'Architecture',
      passwordHash: hashPassword('agu2026'),
      createdAt: new Date(now - 60 * day).toISOString(),
    },
    {
      id: 'usr_mbg',
      name: 'Zeynep Demir',
      email: 'zeynep@agu.edu.tr',
      role: 'student',
      department: 'Molecular Biology and Genetics',
      passwordHash: hashPassword('agu2026'),
      createdAt: new Date(now - 45 * day).toISOString(),
    },
  ];

  const questions = [
    {
      id: 'q_1',
      facultyId: 'engineering',
      departmentId: 'computer-engineering',
      interviewId: 'int-ce-1',
      title: 'Bilgisayar Mühendisliğinde ilk sınıftan itibaren araştırma laboratuvarlarına katılabiliyor muyuz?',
      body: 'Röportajda hocamız lisans araştırmalarından bahsetti. 1. veya 2. sınıfta yapay zeka ya da sistem laboratuvarlarında görev almak için belirli bir ortalama şartı var mı?',
      authorId: 'usr_prospective',
      createdAt: new Date(now - 5 * hour).toISOString(),
      upvotes: ['usr_demo', 'usr_alumni', 'usr_mbg'],
      replies: [
        {
          id: 'r_1',
          authorId: 'usr_demo',
          body: 'Evet! AGÜ’de öğrenci sayısı görece az olduğu için hocalarla birebir iletişim kurmak çok kolay. Ben 2. sınıfın ilk döneminden itibaren bir araştırma grubunda aktif olarak çalışmaya başladım, önemli olan ilgini göstermek ve temel dersleri takip etmek.',
          createdAt: new Date(now - 3 * hour).toISOString(),
        },
      ],
    },
    {
      id: 'q_2',
      facultyId: 'engineering',
      departmentId: 'computer-engineering',
      interviewId: 'int-ce-1',
      title: 'How intense is the English preparatory year if I start at B1 level?',
      body: 'I am considering applying to AGÜ Computer Engineering. Since the whole curriculum is 100% English, how well does the prep school prepare students for technical lectures?',
      authorId: 'usr_prospective',
      createdAt: new Date(now - 18 * hour).toISOString(),
      upvotes: ['usr_demo', 'usr_mbg'],
      replies: [
        {
          id: 'r_2',
          authorId: 'usr_demo',
          body: 'AGÜ Prep School is actually one of the strongest parts of the university. Starting at B1, you get lots of academic writing and presentation practice, so by freshman year technical English feels natural.',
          createdAt: new Date(now - 14 * hour).toISOString(),
        },
      ],
    },
    {
      id: 'q_3',
      facultyId: 'architecture',
      departmentId: 'architecture',
      interviewId: 'int-arch-1',
      title: 'Sümer Kampüsü’ndeki tarihi fabrika ortamı stüdyo derslerini nasıl etkiliyor?',
      body: 'Mimarlık bölümü röportajını izledim, kampüsün endüstriyel miras alanı olması çok ilgimi çekti. Stüdyo imkanları ve 7/24 çalışma alanları nasıl?',
      authorId: 'usr_prospective',
      createdAt: new Date(now - 2 * day).toISOString(),
      upvotes: ['usr_alumni', 'usr_demo', 'usr_prospective'],
      replies: [
        {
          id: 'r_3',
          authorId: 'usr_alumni',
          body: 'Büyük Ambar ve fabrika binalarının dönüştürülmüş atölyelerinde proje çizmek inanılmaz ilham verici. Maket atölyesi, lazer kesim imkanları ve jüri alanları oldukça modern ve ferah.',
          createdAt: new Date(now - 1 * day - 12 * hour).toISOString(),
        },
      ],
    },
    {
      id: 'q_4',
      facultyId: 'life-sciences',
      departmentId: 'molecular-biology',
      interviewId: 'int-mbg-1',
      title: 'Moleküler Biyoloji ve Genetik bölümünde laboratuvar yoğunluğu ve yurt dışı staj imkanları nasıl?',
      body: 'Erasmus+ staj hareketliliği veya yaz aylarında yurt dışı araştırma merkezlerine kabul alan öğrenciler oluyor mu?',
      authorId: 'usr_prospective',
      createdAt: new Date(now - 3 * day).toISOString(),
      upvotes: ['usr_mbg', 'usr_demo'],
      replies: [
        {
          id: 'r_4',
          authorId: 'usr_mbg',
          body: 'Laboratuvar derslerimiz 2. sınıftan itibaren oldukça yoğun ve pratik odaklı. Her yaz Almanya, Hollanda ve ABD’deki laboratuvarlara staja giden çok arkadaşımız oluyor; hocalarımız referans konusunda gerçekten çok destekleyici.',
          createdAt: new Date(now - 2 * day - 10 * hour).toISOString(),
        },
      ],
    },
    {
      id: 'q_5',
      facultyId: 'managerial',
      departmentId: 'business',
      interviewId: 'int-bus-1',
      title: 'GLB (Global Issues) dersleri İşletme müfredatına nasıl entegre ediliyor?',
      body: 'AGÜ’ye özgü GLB derslerinden çok bahsediliyor. Farklı bölümlerden öğrencilerle ortak proje yapmak gerçekten faydalı oluyor mu?',
      authorId: 'usr_prospective',
      createdAt: new Date(now - 4 * day).toISOString(),
      upvotes: ['usr_demo', 'usr_alumni'],
      replies: [],
    },
    {
      id: 'q_6',
      facultyId: 'humanities',
      departmentId: 'psychology',
      interviewId: 'int-psy-1',
      title: 'Psikoloji bölümünde klinik ve bilişsel psikoloji ağırlığı dengeli mi?',
      body: 'Seçmeli ders havuzu hakkında bilgi alabilir miyim? Mühendislik veya sinirbilim tarafıyla disiplinlerarası dersler alınabiliyor mu?',
      authorId: 'usr_prospective',
      createdAt: new Date(now - 5 * day).toISOString(),
      upvotes: ['usr_mbg'],
      replies: [],
    },
  ];

  return {
    users,
    sessions: {},
    questions,
  };
}

export function loadDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const initial = createInitialData();
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

export function saveDb(db) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

export function sanitizeUser(user) {
  if (!user) return null;
  const { passwordHash, ...safe } = user;
  return safe;
}
