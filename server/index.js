import express from 'express';
import cors from 'cors';
import crypto from 'node:crypto';
import { loadDb, saveDb, hashPassword, verifyPassword, sanitizeUser } from './db.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

function getAuthUser(req, db) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : null;
  if (!token) return null;
  const userId = db.sessions[token];
  if (!userId) return null;
  return db.users.find((u) => u.id === userId) || null;
}

function hydrateQuestion(q, users) {
  const userMap = new Map(users.map((u) => [u.id, sanitizeUser(u)]));
  return {
    ...q,
    author: userMap.get(q.authorId) || {
      id: q.authorId,
      name: 'AGÜ Member',
      role: 'prospective',
    },
    upvoteCount: q.upvotes.length,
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

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// Register
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, role = 'prospective', department = '' } = req.body || {};

  if (!name || !name.trim() || !email || !email.trim() || !password) {
    return res.status(400).json({ error: 'MISSING_FIELDS' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'PASSWORD_TOO_SHORT' });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const db = loadDb();

  if (db.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    return res.status(409).json({ error: 'EMAIL_EXISTS' });
  }

  const allowedRoles = ['prospective', 'student', 'alumni'];
  const safeRole = allowedRoles.includes(role) ? role : 'prospective';

  const newUser = {
    id: `usr_${crypto.randomUUID().slice(0, 8)}`,
    name: name.trim(),
    email: normalizedEmail,
    role: safeRole,
    department: String(department || '').trim(),
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };

  const token = crypto.randomBytes(24).toString('hex');
  db.users.push(newUser);
  db.sessions[token] = newUser.id;
  saveDb(db);

  res.status(201).json({
    token,
    user: sanitizeUser(newUser),
  });
});

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'MISSING_FIELDS' });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const db = loadDb();
  const user = db.users.find((u) => u.email.toLowerCase() === normalizedEmail);

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ error: 'INVALID_CREDENTIALS' });
  }

  const token = crypto.randomBytes(24).toString('hex');
  db.sessions[token] = user.id;
  saveDb(db);

  res.json({
    token,
    user: sanitizeUser(user),
  });
});

// Logout
app.post('/api/auth/logout', (req, res) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : null;
  if (token) {
    const db = loadDb();
    delete db.sessions[token];
    saveDb(db);
  }
  res.json({ ok: true });
});

// Current user
app.get('/api/auth/me', (req, res) => {
  const db = loadDb();
  const user = getAuthUser(req, db);
  if (!user) {
    return res.status(401).json({ error: 'UNAUTHORIZED' });
  }
  res.json({ user: sanitizeUser(user) });
});

// List questions
app.get('/api/questions', (req, res) => {
  const { facultyId, departmentId, interviewId, sort = 'latest', q = '' } = req.query;
  const db = loadDb();
  const currentUser = getAuthUser(req, db);

  let list = db.questions.slice();

  if (facultyId && facultyId !== 'all') {
    list = list.filter((item) => item.facultyId === facultyId);
  }
  if (departmentId && departmentId !== 'all') {
    list = list.filter((item) => item.departmentId === departmentId);
  }
  if (interviewId && interviewId !== 'all') {
    list = list.filter((item) => item.interviewId === interviewId);
  }
  if (q && String(q).trim()) {
    const term = String(q).trim().toLowerCase();
    list = list.filter(
      (item) =>
        item.title.toLowerCase().includes(term) ||
        item.body.toLowerCase().includes(term) ||
        item.replies.some((r) => r.body.toLowerCase().includes(term))
    );
  }

  if (sort === 'top') {
    list.sort((a, b) => b.upvotes.length - a.upvotes.length || new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sort === 'answered') {
    list = list.filter((item) => item.replies.length > 0);
    list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else {
    list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  const hydrated = list.map((item) => ({
    ...hydrateQuestion(item, db.users),
    hasUpvoted: currentUser ? item.upvotes.includes(currentUser.id) : false,
  }));

  res.json({ questions: hydrated });
});

// Create question
app.post('/api/questions', (req, res) => {
  const db = loadDb();
  const user = getAuthUser(req, db);
  if (!user) {
    return res.status(401).json({ error: 'UNAUTHORIZED' });
  }

  const { facultyId, departmentId, interviewId = null, title, body } = req.body || {};
  if (!facultyId || !departmentId || !title || !title.trim() || !body || !body.trim()) {
    return res.status(400).json({ error: 'MISSING_FIELDS' });
  }

  const question = {
    id: `q_${crypto.randomUUID().slice(0, 8)}`,
    facultyId,
    departmentId,
    interviewId,
    title: title.trim(),
    body: body.trim(),
    authorId: user.id,
    createdAt: new Date().toISOString(),
    upvotes: [user.id],
    replies: [],
  };

  db.questions.unshift(question);
  saveDb(db);

  res.status(201).json({
    question: {
      ...hydrateQuestion(question, db.users),
      hasUpvoted: true,
    },
  });
});

// Add reply
app.post('/api/questions/:id/replies', (req, res) => {
  const db = loadDb();
  const user = getAuthUser(req, db);
  if (!user) {
    return res.status(401).json({ error: 'UNAUTHORIZED' });
  }

  const { body } = req.body || {};
  if (!body || !body.trim()) {
    return res.status(400).json({ error: 'MISSING_FIELDS' });
  }

  const question = db.questions.find((q) => q.id === req.params.id);
  if (!question) {
    return res.status(404).json({ error: 'NOT_FOUND' });
  }

  const reply = {
    id: `r_${crypto.randomUUID().slice(0, 8)}`,
    authorId: user.id,
    body: body.trim(),
    createdAt: new Date().toISOString(),
  };

  question.replies.push(reply);
  saveDb(db);

  res.status(201).json({
    question: {
      ...hydrateQuestion(question, db.users),
      hasUpvoted: question.upvotes.includes(user.id),
    },
  });
});

// Toggle upvote
app.post('/api/questions/:id/upvote', (req, res) => {
  const db = loadDb();
  const user = getAuthUser(req, db);
  if (!user) {
    return res.status(401).json({ error: 'UNAUTHORIZED' });
  }

  const question = db.questions.find((q) => q.id === req.params.id);
  if (!question) {
    return res.status(404).json({ error: 'NOT_FOUND' });
  }

  const idx = question.upvotes.indexOf(user.id);
  if (idx >= 0) {
    question.upvotes.splice(idx, 1);
  } else {
    question.upvotes.push(user.id);
  }
  saveDb(db);

  res.json({
    question: {
      ...hydrateQuestion(question, db.users),
      hasUpvoted: question.upvotes.includes(user.id),
    },
  });
});

app.listen(PORT, () => {
  console.log(`AGÜ Student Guide API running on http://localhost:${PORT}`);
});
