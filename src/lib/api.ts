import { Question, User, UserRole } from '../types';

const TOKEN_KEY = 'agu_guide_token';
const LOCAL_DB_KEY = 'agu_guide_static_db_v1';

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

// ---------- Static / GitHub Pages LocalStorage Fallback ----------
interface StoredUser extends User {
  password: string;
}

interface StoredQuestion {
  id: string;
  facultyId: string;
  departmentId: string;
  interviewId: string | null;
  title: string;
  body: string;
  authorId: string;
  createdAt: string;
  upvotes: string[];
  replies: {
    id: string;
    authorId: string;
    body: string;
    createdAt: string;
  }[];
}

interface LocalDb {
  users: StoredUser[];
  sessions: Record<string, string>;
  questions: StoredQuestion[];
}

function createSeedLocalDb(): LocalDb {
  const now = Date.now();
  const hour = 3600 * 1000;
  const day = 24 * hour;

  return {
    users: [
      {
        id: 'usr_demo',
        name: 'Deniz Kaya',
        email: 'demo@agu.edu.tr',
        role: 'student',
        department: 'Computer Engineering',
        password: 'agu2026',
        createdAt: new Date(now - 30 * day).toISOString(),
      },
      {
        id: 'usr_prospective',
        name: 'Emre Yılmaz',
        email: 'emre@example.com',
        role: 'prospective',
        department: '',
        password: 'agu2026',
        createdAt: new Date(now - 14 * day).toISOString(),
      },
      {
        id: 'usr_alumni',
        name: 'Selin Arslan',
        email: 'selin@agu.edu.tr',
        role: 'alumni',
        department: 'Architecture',
        password: 'agu2026',
        createdAt: new Date(now - 60 * day).toISOString(),
      },
      {
        id: 'usr_mbg',
        name: 'Zeynep Demir',
        email: 'zeynep@agu.edu.tr',
        role: 'student',
        department: 'Molecular Biology and Genetics',
        password: 'agu2026',
        createdAt: new Date(now - 45 * day).toISOString(),
      },
    ],
    sessions: {},
    questions: [
      {
        id: 'q_1',
        facultyId: 'engineering',
        departmentId: 'computer-engineering',
        interviewId: 'int-ce-1',
        title:
          'Bilgisayar Mühendisliğinde ilk sınıftan itibaren araştırma laboratuvarlarına katılabiliyor muyuz?',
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
        title:
          'Moleküler Biyoloji ve Genetik bölümünde laboratuvar yoğunluğu ve yurt dışı staj imkanları nasıl?',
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
    ],
  };
}

function loadLocalDb(): LocalDb {
  try {
    const raw = localStorage.getItem(LOCAL_DB_KEY);
    if (raw) return JSON.parse(raw) as LocalDb;
  } catch {
    // ignore
  }
  const seed = createSeedLocalDb();
  localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(seed));
  return seed;
}

function saveLocalDb(db: LocalDb) {
  localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(db));
}

function sanitizeLocalUser(u: StoredUser): User {
  const { password: _password, ...safe } = u;
  return safe;
}

function getLocalAuthUser(db: LocalDb): StoredUser | null {
  const token = getStoredToken();
  if (!token) return null;
  const uid = db.sessions[token];
  if (!uid) return null;
  return db.users.find((u) => u.id === uid) || null;
}

function hydrateLocalQuestion(
  q: StoredQuestion,
  users: StoredUser[],
  currentUser: StoredUser | null
): Question {
  const userMap = new Map(users.map((u) => [u.id, sanitizeLocalUser(u)]));
  return {
    id: q.id,
    facultyId: q.facultyId,
    departmentId: q.departmentId,
    interviewId: q.interviewId,
    title: q.title,
    body: q.body,
    authorId: q.authorId,
    author: userMap.get(q.authorId) || {
      id: q.authorId,
      name: 'AGÜ Member',
      role: 'prospective',
    },
    createdAt: q.createdAt,
    upvoteCount: q.upvotes.length,
    hasUpvoted: currentUser ? q.upvotes.includes(currentUser.id) : false,
    replies: q.replies.map((r) => ({
      ...r,
      author: userMap.get(r.authorId) || {
        id: r.authorId,
        name: 'AGÜ Member',
        role: 'student',
      },
    })),
  };
}

function randomId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

// Use static localStorage mode automatically on GitHub Pages or non-local static hosts
let useStaticFallback =
  typeof window !== 'undefined' &&
  window.location.hostname !== 'localhost' &&
  window.location.hostname !== '127.0.0.1';

async function request<T>(
  path: string,
  options: RequestInit = {},
  fallbackFn: () => T
): Promise<T> {
  if (useStaticFallback) {
    return fallbackFn();
  }

  try {
    const token = getStoredToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(path, {
      ...options,
      headers,
    });

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      useStaticFallback = true;
      return fallbackFn();
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || 'GENERIC');
    }
    return data as T;
  } catch (err) {
    if (err instanceof TypeError) {
      // Network error (no backend running) -> switch seamlessly to static fallback
      useStaticFallback = true;
      return fallbackFn();
    }
    throw err;
  }
}

export const api = {
  async me(): Promise<{ user: User }> {
    return request('/api/auth/me', {}, () => {
      const db = loadLocalDb();
      const user = getLocalAuthUser(db);
      if (!user) throw new Error('UNAUTHORIZED');
      return { user: sanitizeLocalUser(user) };
    });
  },

  async login(email: string, password: string): Promise<{ token: string; user: User }> {
    return request(
      '/api/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      },
      () => {
        const db = loadLocalDb();
        const normalized = email.trim().toLowerCase();
        const user = db.users.find((u) => u.email.toLowerCase() === normalized);
        if (!user || user.password !== password) {
          throw new Error('INVALID_CREDENTIALS');
        }
        const token = randomId('tok');
        db.sessions[token] = user.id;
        saveLocalDb(db);
        return { token, user: sanitizeLocalUser(user) };
      }
    );
  },

  async register(payload: {
    name: string;
    email: string;
    password: string;
    role: UserRole;
    department?: string;
  }): Promise<{ token: string; user: User }> {
    return request(
      '/api/auth/register',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      () => {
        const { name, email, password, role = 'prospective', department = '' } = payload;
        if (!name.trim() || !email.trim() || !password) throw new Error('MISSING_FIELDS');
        if (password.length < 6) throw new Error('PASSWORD_TOO_SHORT');

        const db = loadLocalDb();
        const normalized = email.trim().toLowerCase();
        if (db.users.some((u) => u.email.toLowerCase() === normalized)) {
          throw new Error('EMAIL_EXISTS');
        }

        const newUser: StoredUser = {
          id: randomId('usr'),
          name: name.trim(),
          email: normalized,
          role,
          department: department.trim(),
          password,
          createdAt: new Date().toISOString(),
        };
        const token = randomId('tok');
        db.users.push(newUser);
        db.sessions[token] = newUser.id;
        saveLocalDb(db);
        return { token, user: sanitizeLocalUser(newUser) };
      }
    );
  },

  async logout(): Promise<void> {
    await request('/api/auth/logout', { method: 'POST' }, () => {
      const token = getStoredToken();
      if (token) {
        const db = loadLocalDb();
        delete db.sessions[token];
        saveLocalDb(db);
      }
      return { ok: true };
    }).catch(() => {});
    setStoredToken(null);
  },

  async getQuestions(params: {
    facultyId?: string;
    departmentId?: string;
    interviewId?: string;
    sort?: 'latest' | 'top' | 'answered';
    q?: string;
  }): Promise<{ questions: Question[] }> {
    const sp = new URLSearchParams();
    if (params.facultyId) sp.set('facultyId', params.facultyId);
    if (params.departmentId) sp.set('departmentId', params.departmentId);
    if (params.interviewId) sp.set('interviewId', params.interviewId);
    if (params.sort) sp.set('sort', params.sort);
    if (params.q) sp.set('q', params.q);

    return request(`/api/questions?${sp.toString()}`, {}, () => {
      const db = loadLocalDb();
      const currentUser = getLocalAuthUser(db);
      let list = db.questions.slice();

      if (params.facultyId && params.facultyId !== 'all') {
        list = list.filter((item) => item.facultyId === params.facultyId);
      }
      if (params.departmentId && params.departmentId !== 'all') {
        list = list.filter((item) => item.departmentId === params.departmentId);
      }
      if (params.interviewId && params.interviewId !== 'all') {
        list = list.filter((item) => item.interviewId === params.interviewId);
      }
      if (params.q && params.q.trim()) {
        const term = params.q.trim().toLowerCase();
        list = list.filter(
          (item) =>
            item.title.toLowerCase().includes(term) ||
            item.body.toLowerCase().includes(term) ||
            item.replies.some((r) => r.body.toLowerCase().includes(term))
        );
      }

      if (params.sort === 'top') {
        list.sort(
          (a, b) =>
            b.upvotes.length - a.upvotes.length ||
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      } else if (params.sort === 'answered') {
        list = list.filter((item) => item.replies.length > 0);
        list.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      } else {
        list.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      }

      return {
        questions: list.map((item) => hydrateLocalQuestion(item, db.users, currentUser)),
      };
    });
  },

  async createQuestion(payload: {
    facultyId: string;
    departmentId: string;
    interviewId?: string | null;
    title: string;
    body: string;
  }): Promise<{ question: Question }> {
    return request(
      '/api/questions',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      () => {
        const db = loadLocalDb();
        const user = getLocalAuthUser(db);
        if (!user) throw new Error('UNAUTHORIZED');
        const q: StoredQuestion = {
          id: randomId('q'),
          facultyId: payload.facultyId,
          departmentId: payload.departmentId,
          interviewId: payload.interviewId || null,
          title: payload.title.trim(),
          body: payload.body.trim(),
          authorId: user.id,
          createdAt: new Date().toISOString(),
          upvotes: [user.id],
          replies: [],
        };
        db.questions.unshift(q);
        saveLocalDb(db);
        return { question: hydrateLocalQuestion(q, db.users, user) };
      }
    );
  },

  async addReply(questionId: string, body: string): Promise<{ question: Question }> {
    return request(
      `/api/questions/${questionId}/replies`,
      {
        method: 'POST',
        body: JSON.stringify({ body }),
      },
      () => {
        const db = loadLocalDb();
        const user = getLocalAuthUser(db);
        if (!user) throw new Error('UNAUTHORIZED');
        const q = db.questions.find((item) => item.id === questionId);
        if (!q) throw new Error('NOT_FOUND');
        q.replies.push({
          id: randomId('r'),
          authorId: user.id,
          body: body.trim(),
          createdAt: new Date().toISOString(),
        });
        saveLocalDb(db);
        return { question: hydrateLocalQuestion(q, db.users, user) };
      }
    );
  },

  async toggleUpvote(questionId: string): Promise<{ question: Question }> {
    return request(
      `/api/questions/${questionId}/upvote`,
      {
        method: 'POST',
      },
      () => {
        const db = loadLocalDb();
        const user = getLocalAuthUser(db);
        if (!user) throw new Error('UNAUTHORIZED');
        const q = db.questions.find((item) => item.id === questionId);
        if (!q) throw new Error('NOT_FOUND');
        const idx = q.upvotes.indexOf(user.id);
        if (idx >= 0) q.upvotes.splice(idx, 1);
        else q.upvotes.push(user.id);
        saveLocalDb(db);
        return { question: hydrateLocalQuestion(q, db.users, user) };
      }
    );
  },
};
