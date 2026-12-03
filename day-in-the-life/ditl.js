// Day in the Life Simulation: the Firebase version of Code.gs.
//
// The student page (index.html) and the teacher page (teacher/index.html) call the same functions the
// Apps Script version had (loadStudent, saveStudent, rollDice, tInit, tRoster, ...). They return the same
// data, but read and write Firestore instead of Google Sheets. Everyone signs in with Google.
//
// Firestore layout (every collection starts with "ditl" so it can't collide with the leaderboards):
//   ditlConfig/settings                       teacher settings (periods, points, salary rule, ranges)
//   ditlTeachers/{email}                      approved teachers (the owner is set below and in the rules)
//   ditlMembers/{email}                       which class code each student joined
//   ditlClasses/{code}                        a class code: name, Open/Closed, who made it
//   ditlClasses/{code}/students/{email}       one student's saved work, scores row and reflection
//   ditlClasses/{code}/students/{email}/rolls/{roll}   dice rolls (can be written once, never changed)
//   ditlClasses/{code}/log/{auto}             teacher log
//
// ┌──────────────────────────────────────────────────────────────────────────────────────────┐
// │ OWNER: the main teacher's Google account. It must match OWNER in the Firestore rules.    │
// └──────────────────────────────────────────────────────────────────────────────────────────┘
export const OWNER = 'mbrower@cvcaroyals.org';

const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';

// ===================== STARTING DEFAULTS =====================
// Used until someone saves the Settings tab on the teacher page.
const PERIODS = ['Period 1', 'Period 2', 'Period 3', 'Period 4', 'Period 5', 'Period 6', 'Period 7', 'Period 8'];
const SECTION_POINTS = { r1: 25, r2: 25, r3: 25, refl: 25 };

const CAREER_LIST = ['Engineer', 'Nurse', 'Computer Science/Information Technology', 'Accountant', 'Teaching',
  'Graphic Design', 'Human Resources', 'Software Developer', 'Social Work', 'Business Administration',
  'Pharmacology', 'Marketing'];
const CITY_LIST = ['Akron, OH', 'San Francisco, CA', 'Pittsburgh, PA', 'Austin, TX', 'New York, NY', 'Seattle, WA',
  'Rochester, NY', 'Charlottesville, VA', 'Des Moines, IA', 'Columbus, OH', 'Grand Rapids, MI', 'Omaha, NE'];

// Starting-salary ranges: [lowest 10% earned, median], U.S. Bureau of Labor Statistics, May 2025 (bls.gov/ooh).
const DEFAULT_SALARY_RANGES = {
  'Engineer': [68240, 104110],
  'Nurse': [68940, 97550],
  'Computer Science/Information Technology': [40980, 100000],
  'Accountant': [56020, 83680],
  'Teaching': [48780, 72040],
  'Graphic Design': [39520, 62960],
  'Human Resources': [47180, 75940],
  'Software Developer': [82460, 135980],
  'Social Work': [42790, 61780],
  'Business Administration': [47000, 101860],
  'Pharmacology': [99290, 140910],
  'Marketing': [43390, 78760]
};
const DEFAULT_OTHER_SALARY = [28000, 130000];
const DEFAULT_CITIES = {
  'Akron, OH':           { income: [38000, 62000],   rent1: [650, 1200],  gas: [2.40, 4.60] },
  'San Francisco, CA':   { income: [110000, 170000], rent1: [2200, 3900], gas: [3.80, 6.80] },
  'Pittsburgh, PA':      { income: [52000, 80000],   rent1: [950, 1750],  gas: [2.80, 4.90] },
  'Austin, TX':          { income: [75000, 105000],  rent1: [1050, 1850], gas: [2.40, 4.40] },
  'New York, NY':        { income: [65000, 90000],   rent1: [2300, 4500], gas: [2.90, 5.20] },
  'Seattle, WA':         { income: [100000, 145000], rent1: [1600, 2800], gas: [3.50, 6.20] },
  'Rochester, NY':       { income: [38000, 58000],   rent1: [900, 1550],  gas: [2.80, 4.90] },
  'Charlottesville, VA': { income: [55000, 85000],   rent1: [1050, 1800], gas: [2.60, 4.60] },
  'Des Moines, IA':      { income: [52000, 78000],   rent1: [750, 1350],  gas: [2.40, 4.50] },
  'Columbus, OH':        { income: [55000, 78000],   rent1: [900, 1550],  gas: [2.40, 4.60] },
  'Grand Rapids, MI':    { income: [52000, 78000],   rent1: [950, 1550],  gas: [2.60, 4.70] },
  'Omaha, NE':           { income: [60000, 88000],   rent1: [850, 1400],  gas: [2.40, 4.50] }
};

const SECTIONS = [
  { key: 'r1',   round: 1, label: 'Round 1: City & Career' },
  { key: 'r2',   round: 2, label: 'Round 2: Needs' },
  { key: 'r3',   round: 3, label: 'Round 3: Wants' },
  { key: 'refl', round: 4, label: 'Reflection' }
];

// Must match the STEPS order in index.html.
const STEP_LIST = [
  ['career', 1, 'Choose a career'], ['salary', 1, 'Research your starting salary'], ['city', 1, 'Choose your city'],
  ['net', 2, 'Monthly take-home pay'], ['giving', 2, 'Giving'], ['saving', 2, 'Saving'], ['housing', 2, 'Housing'],
  ['transport', 2, 'Transportation'], ['debt', 2, 'Student loan debt'], ['internet', 2, 'Internet & phone'],
  ['houseNeeds', 2, 'House needs'], ['groceries', 2, 'Groceries'], ['invest', 2, 'Investing'],
  ['review', 3, 'Where you stand'], ['fitness', 3, 'Fitness'], ['subs', 3, 'Subscriptions'], ['clothing', 3, 'Clothing'],
  ['ent', 3, 'Entertainment & fun money'], ['travel', 3, 'Travel'], ['gifts', 3, 'Gifts'], ['pets', 3, 'Pets'],
  ['balance', 3, 'Balance your budget'], ['reflect', 4, 'Reflection']
];

// A roll can be saved only once (the database rules refuse a second save), so reloading can't re-roll.
const ROLL_RULES = {
  career:    { sides: 12, count: 3, distinct: true, step: 'career' },
  city:      { sides: 12, count: 3, distinct: true, step: 'city' },
  roommates: { sides: 6,  count: 1, reroll: [6], step: 'housing' },
  usedCar:   { sides: 4,  count: 1, step: 'transport' },
  debt:      { sides: 4,  count: 1, step: 'debt' },
  furniture: { sides: 4,  count: 1, reroll: [4], step: 'houseNeeds' },
  clothing:  { sides: 4,  count: 1, reroll: [4], step: 'clothing' },
  invest:    { sides: 4,  count: 1, step: 'invest' }
};

export const HEADERS = {
  scores: ['Email', 'Last Name', 'First Name', 'Period', 'Last Updated', 'Current Step', 'Steps Done', 'Steps Total',
    '% Complete', 'Round 1 Steps', 'Round 1 Completed', 'Round 2 Steps', 'Round 2 Completed', 'Round 3 Steps',
    'Round 3 Completed', 'Reflection Completed', 'Career', 'City', 'Gross Salary', 'Monthly Take-Home',
    'Balance After Needs', 'Final Balance', 'Housing %', 'Transportation %', 'Debt %', 'Investments %',
    'Budget Rules Met (of 4)', 'Math Checks Right 1st Try', 'Math Checks Done', 'Reality Flags Explained'],
  responses: ['Email', 'Last Name', 'First Name', 'Period', 'Last Updated', 'Q1 Realistic / Not Realistic',
    'Q2 Living On My Own', 'Q3 About Myself', 'Habit 1', 'Habit 2', 'Baby Steps', 'Reality-Check Explanations'],
  progress: ['Email', 'Last Name', 'First Name', 'Period', 'Last Saved', 'Current Step', 'Saved Work (do not edit)']
};

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O or 1/I/L
export const UPDATED_MSG = 'TEACHER_UPDATED: Your teacher made a change to your work. Reload the page to continue.';
const MAX_STATE = 300000;

/* =================================================================
   Connection and sign-in
   ================================================================= */

let FB = null;
// Resolves to the Firebase pieces, or null when this copy isn't on the Firebase site (opened as a file, etc.).
export function connect() {
  if (FB) return FB;
  FB = (async () => {
    let res;
    try { res = await fetch('/__/firebase/init.json'); } catch (e) { return null; }
    if (!res.ok) return null;
    const config = await res.json();
    const [{ initializeApp }, A, F] = await Promise.all([
      import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-firestore.js')]);
    const app = initializeApp(config);
    const auth = A.getAuth(app);
    const db = F.getFirestore(app);
    const user = await new Promise(resolve => { const stop = A.onAuthStateChanged(auth, u => { stop(); resolve(u); }); });
    return { app, auth, db, A, F, user };
  })();
  FB.catch(() => { FB = null; });
  return FB;
}

function fb() {
  if (!FBX) throw new Error('Not connected yet.');
  return FBX;
}
let FBX = null;

/** Signs in with a Google account. Call it from a button click (browsers block pop-ups otherwise). */
export async function signIn() {
  const c = await connect();
  const provider = new c.A.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await c.A.signInWithPopup(c.auth, provider);
  c.user = cred.user;
  return c.user.email;
}
export async function signOut() {
  const c = await connect();
  await c.A.signOut(c.auth);
  c.user = null;
}
export function signedInEmail() { return FBX && FBX.auth.currentUser ? String(FBX.auth.currentUser.email || '').toLowerCase() : ''; }

/**
 * Shows a "Sign in with Google" card inside `box` until someone signs in.
 * Resolves with the API once signed in, or with null when the page isn't on the Firebase site.
 */
export async function start(box, opts) {
  opts = opts || {};
  const c = await connect();
  if (!c) return null;
  FBX = c;
  if (c.auth.currentUser) return API;
  if (window.__ditl) window.__ditl.signIn = true; // tells the loading watchdog not to replace this card
  const hide = (opts.hide || []).map(sel => document.querySelector(sel)).filter(Boolean);
  hide.forEach(el => { el.style.visibility = 'hidden'; });
  await new Promise(resolve => {
    const draw = err => {
      box.innerHTML = `<div class="panel card" style="max-width:520px">
        <h2>${esc(opts.title || 'Day in the Life Simulation')}</h2>
        <p>${esc(opts.lead || 'Sign in with your school Google account so your work saves and your teacher can see it.')}</p>
        ${err ? `<p class="chk bad" role="alert">${esc(err)}</p>` : ''}
        <p><button class="btn" id="ditlSignIn">Sign in with Google</button></p>
        <p class="small" style="color:#5d6a62">A Google window opens. If nothing happens, allow pop-ups for this site and try again.</p></div>`;
      box.querySelector('#ditlSignIn').onclick = async ev => {
        ev.target.disabled = true;
        try { await signIn(); resolve(); }
        catch (e) { draw(friendlyAuthError(e)); }
      };
    };
    draw('');
  });
  if (window.__ditl) window.__ditl.signIn = false;
  hide.forEach(el => { el.style.visibility = ''; });
  box.innerHTML = '<div class="panel loading">Loading your work…</div>';
  return API;
}

function friendlyAuthError(e) {
  const code = (e && e.code) || '';
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return 'The sign-in window was closed before you finished. Try again.';
  if (code === 'auth/popup-blocked') return 'Your browser blocked the sign-in window. Allow pop-ups for this site, then try again.';
  if (code === 'auth/operation-not-allowed') return 'Google sign-in isn’t turned on for this site yet. Tell your teacher.';
  if (code === 'auth/unauthorized-domain') return 'This web address isn’t approved for sign-in yet. Tell your teacher.';
  if (code === 'auth/network-request-failed') return 'No internet connection. Check your connection and try again.';
  return 'Sign-in didn’t work' + (e && e.message ? ': ' + e.message.replace(/^Firebase:\s*/, '') : '.') +
    ' If it says your school blocked the app, your teacher needs to ask IT to allow it.';
}

/* =================================================================
   Small helpers (the same jobs as the helpers at the end of Code.gs)
   ================================================================= */

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function getEmail_() {
  const e = signedInEmail();
  if (!e) throw new Error('You aren’t signed in. Reload the page and sign in with your school Google account.');
  return e;
}
function appUrl_() { return location.origin + '/day-in-the-life/'; }
function normCode_(code) { return String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
function text_(v, max) { return String(v == null ? '' : v).trim().slice(0, max || 20000); }
function num_(v) { return (typeof v === 'number' && isFinite(v)) ? Math.round(v * 100) / 100 : ''; }
function steps_(s) { return (s && typeof s.done === 'number' && typeof s.total === 'number') ? s.done + '/' + s.total : ''; }
function iso_(v) {
  if (!v) return '';
  if (typeof v === 'string') return v;
  if (v.toDate) return v.toDate().toISOString();
  if (v instanceof Date) return v.toISOString();
  return '';
}
function parseState_(v) { try { return JSON.parse(v) || {}; } catch (e) { return {}; } }
function randInt(n) {
  const a = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / n) * n; // avoid bias
  do { crypto.getRandomValues(a); } while (a[0] >= limit);
  return a[0] % n;
}
function roll_(rule) {
  const out = [];
  while (out.length < rule.count) {
    const v = 1 + randInt(rule.sides);
    if (rule.reroll && rule.reroll.indexOf(v) >= 0) continue;
    if (rule.distinct && out.indexOf(v) >= 0) continue;
    out.push(v);
  }
  return out;
}
function denied(e) { return e && (e.code === 'permission-denied' || /permission/i.test(e.message || '')); }

// Firestore references
const R = {
  settings: () => fb().F.doc(fb().db, 'ditlConfig', 'settings'),
  teacher: email => fb().F.doc(fb().db, 'ditlTeachers', email),
  teachers: () => fb().F.collection(fb().db, 'ditlTeachers'),
  member: email => fb().F.doc(fb().db, 'ditlMembers', email),
  cls: code => fb().F.doc(fb().db, 'ditlClasses', code),
  classes: () => fb().F.collection(fb().db, 'ditlClasses'),
  student: (code, email) => fb().F.doc(fb().db, 'ditlClasses', code, 'students', email),
  students: code => fb().F.collection(fb().db, 'ditlClasses', code, 'students'),
  roll: (code, email, key) => fb().F.doc(fb().db, 'ditlClasses', code, 'students', email, 'rolls', key),
  rolls: (code, email) => fb().F.collection(fb().db, 'ditlClasses', code, 'students', email, 'rolls'),
  log: code => fb().F.collection(fb().db, 'ditlClasses', code, 'log')
};

/* =================================================================
   Settings
   ================================================================= */

let SETTINGS_MEMO = null;
async function getSettings_(fresh) {
  if (SETTINGS_MEMO && !fresh) return SETTINGS_MEMO;
  let s = {};
  try {
    const snap = await fb().F.getDoc(R.settings());
    if (snap.exists()) s = JSON.parse(snap.data().json || '{}') || {};
  } catch (e) { s = {}; }
  const cities = {};
  CITY_LIST.forEach(c => {
    const d = DEFAULT_CITIES[c], o = (s.cities && s.cities[c]) || {};
    cities[c] = { income: o.income || d.income, rent1: o.rent1 || d.rent1, gas: o.gas || d.gas };
  });
  const sal = {};
  CAREER_LIST.forEach(c => { sal[c] = (s.salaryRanges && s.salaryRanges[c]) || DEFAULT_SALARY_RANGES[c]; });
  SETTINGS_MEMO = {
    periods: (s.periods && s.periods.length) ? s.periods : PERIODS,
    points: Object.assign({}, SECTION_POINTS, s.points || {}),
    salaryMode: s.salaryMode === 'strict' ? 'strict' : 'explain',
    salaryRanges: sal, otherSalary: s.otherSalary || DEFAULT_OTHER_SALARY, cities
  };
  return SETTINGS_MEMO;
}
function publicSettings_(s) {
  return { salaryMode: s.salaryMode, salaryRanges: s.salaryRanges, otherSalary: s.otherSalary, cities: s.cities };
}

/* =================================================================
   Teachers
   ================================================================= */

function owner_() { return OWNER.toLowerCase(); }
const TEACHER_MEMO = {};
async function isTeacher_(email) {
  email = String(email || '').toLowerCase();
  if (!email) return false;
  if (email === owner_()) return true;
  if (email in TEACHER_MEMO) return TEACHER_MEMO[email];
  let ok = false;
  try { ok = (await fb().F.getDoc(R.teacher(email))).exists(); } catch (e) { ok = false; }
  return (TEACHER_MEMO[email] = ok);
}
async function requireTeacher_() {
  const e = getEmail_();
  if (!(await isTeacher_(e))) throw new Error('Only approved teachers can do that.');
  return e;
}
function requireOwner_() {
  const e = getEmail_();
  if (e !== owner_()) throw new Error('Only the teacher who owns this simulation can do that.');
  return e;
}
async function teachersRaw_() {
  const snap = await fb().F.getDocs(R.teachers());
  return snap.docs.map(d => d.data()).map(t => ({ email: t.email, name: t.name || '', added: t.added || '', by: t.by || '' }))
    .sort((a, b) => String(a.added).localeCompare(String(b.added)));
}
async function teachersList_() {
  return [{ email: owner_(), name: '', owner: true }].concat(await teachersRaw_());
}

/* =================================================================
   Class codes
   ================================================================= */

function classFromDoc_(d) {
  const x = d.data();
  return { code: x.code || d.id, name: x.name || '', status: x.status === 'Closed' ? 'Closed' : 'Open',
    by: String(x.createdBy || '').toLowerCase(), created: iso_(x.created), id: x.code || d.id, url: '' };
}
async function classes_() {
  const snap = await fb().F.getDocs(R.classes());
  return snap.docs.map(classFromDoc_).sort((a, b) => String(a.created).localeCompare(String(b.created)));
}
async function getClass_(code) {
  code = normCode_(code);
  if (!code) return null;
  const snap = await fb().F.getDoc(R.cls(code));
  return snap.exists() ? classFromDoc_(snap) : null;
}
/** The owner sees every class; other teachers see the ones they created. Each has a count of its students. */
async function visibleClasses_(me) {
  const isOwner = me === owner_();
  const F = fb().F;
  const list = (await classes_()).filter(c => isOwner || c.by === me);
  // Count each student once, in the class they joined most recently (one cheap count query per class).
  await Promise.all(list.map(async c => {
    try {
      const snap = await F.getCountFromServer(F.query(F.collection(fb().db, 'ditlMembers'), F.where('code', '==', c.code)));
      c.students = snap.data().count;
    } catch (e) { c.students = 0; }
  }));
  return list.map(c => ({ code: c.code, name: c.name, status: c.status, by: c.by, created: c.created, url: c.url, students: c.students }));
}
/** Teacher may use this class: the owner sees every class, other teachers see the ones they created. */
async function requireClass_(code) {
  const me = await requireTeacher_();
  const cls = await getClass_(code);
  if (!cls) throw new Error('That class code wasn’t found.');
  if (me !== owner_() && cls.by !== me) throw new Error('That class belongs to another teacher.');
  return cls;
}

let CLS_MEMO = null; // the student's class, kept for the page's lifetime so saves don't re-read it
async function studentClass_(email, fresh) {
  if (CLS_MEMO && CLS_MEMO.email === email && !fresh) return CLS_MEMO.cls;
  const m = await fb().F.getDoc(R.member(email));
  const code = m.exists() ? m.data().code : '';
  const cls = code ? await getClass_(code) : null;
  CLS_MEMO = { email, cls };
  return cls;
}

async function getRolls_(code, email) {
  const snap = await fb().F.getDocs(R.rolls(code, email));
  const out = {};
  snap.docs.forEach(d => { const v = d.data().values; if (Array.isArray(v)) out[d.id] = v.map(x => parseInt(x, 10)); });
  return out;
}

/* =================================================================
   Student page
   ================================================================= */

async function loadStudent() {
  const email = getEmail_();
  const s = await getSettings_();
  const base = { email, periods: s.periods, settings: publicSettings_(s), isTeacher: await isTeacher_(email), appUrl: appUrl_() };
  const cls = await studentClass_(email, true);
  if (!cls) return Object.assign(base, { needCode: true });
  const snap = await fb().F.getDoc(R.student(cls.code, email));
  let state = null;
  if (snap.exists()) {
    const d = snap.data();
    state = parseState_(d.state);
    // The teacher's approvals and extra rolls live in fields students can't change; they win over the saved copy.
    if (d.teacher) state.teacher = d.teacher;
    if ((d.epoch || 0) > (state.epoch || 0)) state.epoch = d.epoch;
  }
  return Object.assign(base, { state, rolls: await getRolls_(cls.code, email), cls: { code: cls.code, name: cls.name }, term: cls.name });
}

/** Student enters a class code. Returns the same data as loadStudent for that class. */
async function joinClass(code) {
  const email = getEmail_();
  code = normCode_(code);
  const cls = await getClass_(code);
  if (!cls) throw new Error('That code wasn’t found. Check it with your teacher (letters and numbers only).');
  const F = fb().F;
  await F.runTransaction(fb().db, async tx => {
    const m = await tx.get(R.member(email));
    const codes = m.exists() && Array.isArray(m.data().codes) ? m.data().codes.slice() : [];
    const already = codes.indexOf(code) >= 0;
    if (cls.status !== 'Open' && !already) throw new Error('That class isn’t accepting new students. Ask your teacher.');
    if (!already) codes.push(code);
    tx.set(R.member(email), { email, code, codes, updated: F.serverTimestamp() });
  });
  CLS_MEMO = null;
  return loadStudent();
}

async function saveStudent(stateJson, summary) {
  const email = getEmail_();
  if (typeof stateJson !== 'string' || stateJson.length > MAX_STATE) {
    throw new Error('Saved work is too large. Please tell your teacher.');
  }
  const incoming = JSON.parse(stateJson); // throws if not valid JSON
  summary = summary || {};
  const cls = await studentClass_(email);
  if (!cls) throw new Error('Enter your class code first. Reload the page.');
  const F = fb().F;
  const ref = R.student(cls.code, email);
  const now = new Date();
  const last = text_(summary.last, 60), first = text_(summary.first, 60);
  const period = text_(summary.period, 40);
  const sec = summary.sections || {};
  const s = k => sec[k] || {};
  const when = iso => iso ? new Date(iso).toISOString() : '';

  const score = {};
  const scoreRow = [
    email, last, first, period, '', text_(summary.currentStep, 80),
    num_(summary.stepsDone), num_(summary.stepsTotal), num_(summary.pctComplete),
    steps_(s('r1')), when(s('r1').at), steps_(s('r2')), when(s('r2').at), steps_(s('r3')), when(s('r3').at),
    when(s('refl').at),
    text_(summary.career, 100), text_(summary.city, 60),
    num_(summary.gross), num_(summary.net), num_(summary.balNeeds), num_(summary.final),
    num_(summary.housingPct), num_(summary.transportPct), num_(summary.debtPct), num_(summary.investPct),
    num_(summary.rulesMet), num_(summary.mathFirstTry), num_(summary.mathDone), num_(summary.flagsExplained)
  ];
  HEADERS.scores.forEach((h, i) => { score[h] = scoreRow[i]; });

  // seenEpoch: the rules refuse the save if a teacher has changed this work since the page loaded.
  const data = {
    email, last, first, period, currentStep: text_(summary.currentStep, 80),
    state: stateJson, score, seenEpoch: incoming.epoch || 0, updated: F.serverTimestamp()
  };
  const r = summary.responses;
  if (r && (r.q1 || r.q2 || r.q3 || r.h1 || r.h2 || r.babySteps || r.explanations)) {
    const row = [email, last, first, period, '', text_(r.q1), text_(r.q2), text_(r.q3), text_(r.h1), text_(r.h2),
      text_(r.babySteps), text_(r.explanations)];
    data.reflection = {};
    HEADERS.responses.forEach((h, i) => { data.reflection[h] = row[i]; });
  }

  // One write per save, no reads. A teacher change (reset, reopen, approve…) bumps the saved epoch,
  // and the rules then refuse saves from pages opened before it, so older open tabs must reload first.
  try {
    await F.setDoc(ref, data, { merge: true });
  } catch (e) {
    if (!denied(e)) throw e;
    let cur = null;
    try { cur = await F.getDoc(ref); } catch (e2) { cur = null; }
    if (cur && cur.exists() && (cur.data().epoch || 0) > (incoming.epoch || 0)) throw new Error(UPDATED_MSG);
    throw new Error('Your work couldn’t be saved (permission denied). Reload the page; if it keeps happening, tell your teacher.');
  }
  return { savedAt: now.toISOString() };
}

async function rollDice(key) {
  const rule = ROLL_RULES[key];
  if (!rule) throw new Error('Unknown dice roll: ' + key);
  const email = getEmail_();
  const cls = await studentClass_(email);
  if (!cls) throw new Error('Enter your class code first. Reload the page.');
  const F = fb().F;
  const write = async (k, values) => {
    await F.setDoc(R.roll(cls.code, email, k), { key: k, values, email, at: F.serverTimestamp() });
  };
  const mine = await getRolls_(cls.code, email);
  const existing = mine[key];
  if (!existing) {
    const values = roll_(rule);
    try { await write(key, values); }
    catch (e) {
      // Another tab got there first: the database keeps the first roll.
      const again = await getRolls_(cls.code, email);
      if (again[key]) return again[key];
      throw e;
    }
    return values;
  }
  // Rolls are final, except extra rolls a teacher has granted (any roll).
  const used = Object.keys(mine).filter(k => k === key || k.indexOf(key + '#') === 0).length;
  const st = await F.getDoc(R.student(cls.code, email));
  const t = st.exists() ? st.data().teacher : null;
  const granted = (t && t.extraRolls && t.extraRolls[key]) || 0;
  if (used < 1 + granted) {
    const k2 = key + '#' + (used + 1), values2 = roll_(rule);
    try { await write(k2, values2); }
    catch (e) {
      const again = await getRolls_(cls.code, email);
      if (again[k2]) return { key: k2, values: again[k2] };
      throw e;
    }
    return { key: k2, values: values2 };
  }
  return existing;
}

/* =================================================================
   Teacher page
   ================================================================= */

async function tInit() {
  const me = await requireTeacher_();
  const owner = owner_();
  const s = await getSettings_(true);
  return {
    me, owner, isOwner: me === owner, appUrl: appUrl_(),
    classes: await visibleClasses_(me), teachers: await teachersList_(),
    settings: s, defaults: { salaryRanges: DEFAULT_SALARY_RANGES, otherSalary: DEFAULT_OTHER_SALARY, cities: DEFAULT_CITIES,
      periods: PERIODS, points: SECTION_POINTS },
    careers: CAREER_LIST, cities: CITY_LIST, steps: STEP_LIST, sections: SECTIONS,
    rolls: Object.keys(ROLL_RULES).map(k => [k, ROLL_RULES[k].step])
  };
}

// The roster keeps a live connection per class, so refreshing it only reads students whose work changed.
const WATCH = {};
function watchClass_(code) {
  if (WATCH[code]) return WATCH[code].ready;
  const w = WATCH[code] = { docs: new Map() };
  w.ready = new Promise((resolve, reject) => {
    w.stop = fb().F.onSnapshot(R.students(code), snap => {
      snap.docChanges().forEach(ch => {
        if (ch.type === 'removed') w.docs.delete(ch.doc.id); else w.docs.set(ch.doc.id, ch.doc.data());
      });
      resolve(w);
    }, err => { delete WATCH[code]; reject(err); });
  });
  return w.ready;
}
function scoreObj_(d) {
  if (!d || !d.score || !d.score.Email) return null;
  const o = {};
  HEADERS.scores.forEach(h => { o[h] = d.score[h] == null ? '' : d.score[h]; });
  o['Last Updated'] = iso_(d.updated);
  return o;
}

async function tRoster(code) {
  // Once a class is being watched, the permission check already passed, so polling costs no reads.
  const cls = WATCH[normCode_(code)] ? { code: normCode_(code) } : await requireClass_(code);
  const w = await watchClass_(cls.code);
  const students = [];
  w.docs.forEach(d => { const o = scoreObj_(d); if (o) students.push(o); });
  return { at: new Date().toISOString(), code: cls.code, students };
}

async function tStudent(code, email) {
  const cls = await requireClass_(code);
  email = String(email || '').toLowerCase();
  const snap = await fb().F.getDoc(R.student(cls.code, email));
  const d = snap.exists() ? snap.data() : null;
  let state = null, reflection = null;
  if (d) {
    try { state = JSON.parse(d.state); } catch (e) { state = null; }
    if (state && d.teacher) state.teacher = d.teacher;
    if (d.reflection) {
      reflection = {};
      HEADERS.responses.forEach(h => { reflection[h] = d.reflection[h] == null ? '' : d.reflection[h]; });
      reflection['Last Updated'] = iso_(d.updated);
    }
  }
  return { email, score: scoreObj_(d), reflection, state, rolls: await getRolls_(cls.code, email) };
}

/** Marks step i (and, if `andLater`, every later step) not done, and sends the student there. */
function reopenFrom_(st, i, andLater) {
  st.done = st.done || {};
  st.secAt = st.secAt || {};
  STEP_LIST.forEach((s, j) => {
    if (j === i || (andLater && j > i)) {
      delete st.done[s[0]];
      delete st.secAt[s[1]];
    }
  });
  st.cur = i;
}

async function deleteRolls_(code, email, rollKey) {
  const F = fb().F;
  const snap = await F.getDocs(R.rolls(code, email));
  const gone = snap.docs.filter(d => !rollKey || d.id.split('#')[0] === rollKey);
  await Promise.all(gone.map(d => F.deleteDoc(d.ref)));
}

/** Teacher fix-it actions for one student. */
async function tAction(code, email, action, arg) {
  const cls = await requireClass_(code);
  const teacher = getEmail_();
  email = String(email || '').toLowerCase();
  if (!email) throw new Error('No student chosen.');
  const settings = await getSettings_();
  const F = fb().F;
  const ref = R.student(cls.code, email);
  const stepIdx = id => { for (let i = 0; i < STEP_LIST.length; i++) if (STEP_LIST[i][0] === id) return i; return -1; };
  let detail = '';

  if (action === 'reset') {
    await deleteRolls_(cls.code, email);
    await F.runTransaction(fb().db, async tx => {
      const cur = await tx.get(ref);
      const epoch = cur.exists() ? Math.max(cur.data().epoch || 0, parseState_(cur.data().state).epoch || 0) + 1 : 1;
      tx.set(ref, { email, last: '', first: '', period: '', currentStep: 'Reset by teacher', state: JSON.stringify({ epoch }),
        epoch, updated: F.serverTimestamp() });
    });
    detail = 'All work, rolls and answers erased';
  } else {
    if (action === 'clearRoll') {
      if (!ROLL_RULES[arg]) throw new Error('Unknown roll.');
      await deleteRolls_(cls.code, email, arg);
    }
    await F.runTransaction(fb().db, async tx => {
      const cur = await tx.get(ref);
      if (!cur.exists()) throw new Error('This student has no saved work yet.');
      const d = cur.data();
      const st = parseState_(d.state);
      st.teacher = Object.assign({}, st.teacher || {}, d.teacher || {});
      const extra = {};
      if (action === 'approveSalary') {
        st.teacher.salaryOK = !!arg;
        detail = arg ? 'Salary approved' : 'Salary approval removed';
      } else if (action === 'reopen') {
        const i = stepIdx(arg);
        if (i < 0) throw new Error('Unknown step.');
        reopenFrom_(st, i, false);
        detail = 'Reopened “' + STEP_LIST[i][2] + '”';
      } else if (action === 'clearRoll') {
        const rule = ROLL_RULES[arg];
        if (st.rolls) Object.keys(st.rolls).forEach(k => { if (k.split('#')[0] === arg) delete st.rolls[k]; });
        if (st.rollPick) delete st.rollPick[arg];
        const i = stepIdx(rule.step);
        reopenFrom_(st, i, true);
        st.r1 = st.r1 || {}; st.r2 = st.r2 || {};
        if (arg === 'career') delete st.r1.careerPick;
        if (arg === 'city') { delete st.r1.cityPick; st.r1.cityInfo = {}; }
        if (arg === 'roommates') { delete st.r2.pick; delete st.r2.yourRent; delete st.r2.rmPick; }
        detail = 'Cleared the ' + arg + ' roll; student re-rolls at “' + STEP_LIST[i][2] + '”';
      } else if (action === 'grantRoll') {
        const rule = ROLL_RULES[arg];
        if (!rule) throw new Error('Unknown roll.');
        st.teacher.extraRolls = st.teacher.extraRolls || {};
        st.teacher.extraRolls[arg] = (st.teacher.extraRolls[arg] || 0) + 1;
        const si = stepIdx(rule.step);
        if (st.done && st.done[rule.step]) reopenFrom_(st, si, false); // send them back to that step to use it
        detail = 'Gave an extra ' + arg + ' roll (' + st.teacher.extraRolls[arg] + ' extra in total); student rolls again at “' + STEP_LIST[si][2] + '”';
      } else if (action === 'movePeriod') {
        const p = String(arg || '');
        if (settings.periods.indexOf(p) < 0) throw new Error('Unknown period.');
        st.period = p;
        extra.period = p;
        if (d.score) extra.score = Object.assign({}, d.score, { Period: p });
        if (d.reflection) extra.reflection = Object.assign({}, d.reflection, { Period: p });
        detail = 'Moved to ' + p;
      } else {
        throw new Error('Unknown action.');
      }
      st.epoch = Math.max(st.epoch || 0, d.epoch || 0) + 1;
      st.needsSync = true;   // the student's page re-saves its summary after reloading
      tx.update(ref, Object.assign({ state: JSON.stringify(st), epoch: st.epoch, teacher: st.teacher }, extra));
    });
  }
  await log_(cls.code, teacher, email, action, detail);
  return { ok: true, detail };
}

async function log_(code, teacher, student, action, detail) {
  try {
    await fb().F.addDoc(R.log(code), { when: fb().F.serverTimestamp(), teacher, student, action, details: detail });
  } catch (e) { /* the log is a convenience; never block the action */ }
}

async function tLog(code) {
  const cls = await requireClass_(code);
  const F = fb().F;
  const snap = await F.getDocs(F.query(R.log(cls.code), F.orderBy('when', 'desc'), F.limit(200)));
  return snap.docs.map(d => { const x = d.data(); return { when: iso_(x.when), teacher: x.teacher, student: x.student, action: x.action, details: x.details }; });
}

async function tSaveSettings(obj) {
  const me = await requireTeacher_();
  const clean = {};
  const periods = (obj.periods || []).map(p => String(p).replace(/\s+/g, ' ').trim().slice(0, 40))
    .filter((p, i, a) => p && a.indexOf(p) === i);
  if (!periods.length) throw new Error('Add at least one class period.');
  if (periods.length > 30) throw new Error('Use 30 or fewer class periods.');
  clean.periods = periods;
  clean.points = {};
  SECTIONS.forEach(s => {
    const v = Number(obj.points && obj.points[s.key]);
    if (!isFinite(v) || v < 0 || v > 1000) throw new Error('Points must be between 0 and 1000.');
    clean.points[s.key] = Math.round(v * 100) / 100;
  });
  clean.salaryMode = obj.salaryMode === 'strict' ? 'strict' : 'explain';
  const pair = (v, label) => {
    const a = Number(v && v[0]), b = Number(v && v[1]);
    if (!isFinite(a) || !isFinite(b) || a < 0 || b <= a) throw new Error(label + ': the high number must be bigger than the low number.');
    return [a, b];
  };
  clean.salaryRanges = {};
  CAREER_LIST.forEach(c => { clean.salaryRanges[c] = pair(obj.salaryRanges && obj.salaryRanges[c], c + ' salary'); });
  clean.otherSalary = pair(obj.otherSalary, 'Other career salary');
  clean.cities = {};
  CITY_LIST.forEach(c => {
    const o = (obj.cities && obj.cities[c]) || {};
    clean.cities[c] = { income: pair(o.income, c + ' income'), rent1: pair(o.rent1, c + ' rent'), gas: pair(o.gas, c + ' gas') };
  });
  await fb().F.setDoc(R.settings(), { json: JSON.stringify(clean), updated: fb().F.serverTimestamp(), by: me });
  return getSettings_(true);
}

async function tAddTeacher(email, name) {
  const me = requireOwner_();
  email = String(email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('That doesn\'t look like an email address.');
  if (email === owner_()) throw new Error('That\'s you — you\'re already the owner.');
  const list = await teachersRaw_();
  if (list.some(t => t.email === email)) throw new Error('That teacher is already approved.');
  await fb().F.setDoc(R.teacher(email), { email, name: String(name || '').trim().slice(0, 80), added: new Date().toISOString(), by: me });
  return teachersList_();
}

async function tRemoveTeacher(email) {
  requireOwner_();
  email = String(email || '').toLowerCase();
  await fb().F.deleteDoc(R.teacher(email));
  return teachersList_();
}

/** Creates a class code. Any approved teacher can create one. */
async function tCreateClass(name, wanted) {
  const me = await requireTeacher_();
  name = String(name || '').replace(/\s+/g, ' ').trim();
  if (!name || name.length > 60) throw new Error('Give the class a name of 60 characters or fewer, like “Spring 2027 – Period 3”.');
  const F = fb().F;
  let code;
  if (wanted) {
    code = normCode_(wanted);
    if (code.length < 4 || code.length > 12) throw new Error('A custom code needs 4–12 letters or numbers.');
  }
  for (let tries = 0; tries < 20; tries++) {
    if (!wanted) { code = ''; for (let i = 0; i < 6; i++) code += CODE_CHARS[randInt(CODE_CHARS.length)]; }
    let taken = false;
    await F.runTransaction(fb().db, async tx => {
      const cur = await tx.get(R.cls(code));
      if (cur.exists()) { taken = true; return; }
      tx.set(R.cls(code), { code, name, status: 'Open', createdBy: me, created: F.serverTimestamp() });
    });
    if (!taken) return { code, classes: await visibleClasses_(me) };
    if (wanted) throw new Error('That code is already used. Pick another.');
  }
  throw new Error('Couldn’t find an unused code. Try again.');
}

/** Opens or closes a class code to new students. Students already in it keep working. */
async function tSetClassStatus(code, open) {
  const cls = await requireClass_(code);
  await fb().F.updateDoc(R.cls(cls.code), { status: open ? 'Open' : 'Closed' });
  return visibleClasses_(getEmail_());
}

/* =================================================================
   Gradebook (replaces the Gradebook tab of each class spreadsheet)
   ================================================================= */

/**
 * Builds the gradebook from tRoster's students. Returns { title, note, header, groups: [{ period, rows }] }.
 * Each row matches the old spreadsheet: names, section points (or "3/9" progress), total, % complete,
 * math right on the first try, budget rules met, final balance, last active, email.
 */
export function buildGradebook(students, settings, cls) {
  const POINTS = settings.points, PERIOD_ORDER = settings.periods;
  const totalPts = SECTIONS.reduce((a, s) => a + (POINTS[s.key] || 0), 0);
  const header = ['Last Name', 'First Name']
    .concat(SECTIONS.map(s => s.label + ' (' + (POINTS[s.key] || 0) + ')'))
    .concat(['Total (' + totalPts + ')', 'Progress', 'Math Right 1st Try', 'Budget Rules Met (of 4)',
      'Final Balance', 'Last Active', 'Email']);
  const groups = {};
  students.forEach(r => {
    if (!r.Email) return;
    const p = String(r.Period || 'No period chosen');
    (groups[p] = groups[p] || []).push(r);
  });
  const order = Object.keys(groups).sort((a, b) => {
    const ia = PERIOD_ORDER.indexOf(a), ib = PERIOD_ORDER.indexOf(b);
    return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib) || a.localeCompare(b);
  });
  const cmp = (a, b) => String(a).localeCompare(String(b), 'en', { sensitivity: 'base' });
  return {
    title: 'Gradebook — ' + (cls ? cls.name + ' (code ' + cls.code + ')' : ''),
    note: 'Points are given when a section is finished. "3/9" means 3 of 9 steps done.',
    header, totalPts,
    groups: order.map(p => ({
      period: p,
      rows: groups[p].sort((a, b) => cmp(a['Last Name'], b['Last Name']) || cmp(a['First Name'], b['First Name'])).map(r => {
        let total = 0;
        const cells = SECTIONS.map(s => {
          const doneAt = s.key === 'refl' ? r['Reflection Completed'] : r['Round ' + s.round + ' Completed'];
          if (doneAt) { total += POINTS[s.key] || 0; return POINTS[s.key] || 0; }
          if (s.key === 'refl') return r['Round 3 Completed'] ? 'Not submitted' : '';
          const st = String(r['Round ' + s.round + ' Steps'] || '');
          return /^0\//.test(st) || !st ? '' : st;
        });
        const mathDone = r['Math Checks Done'];
        return [r['Last Name'], r['First Name']].concat(cells).concat([
          total,
          r['% Complete'] === '' ? '' : r['% Complete'] / 100,
          mathDone ? r['Math Checks Right 1st Try'] + ' of ' + mathDone : '',
          r['Reflection Completed'] || r['Final Balance'] !== '' ? r['Budget Rules Met (of 4)'] : '',
          r['Final Balance'],
          r['Last Updated'],
          r.Email
        ]);
      })
    }))
  };
}

/** The gradebook as a CSV file (one row per student, with a Period column) for Excel, Sheets or Canvas. */
export function gradebookCSV(gb) {
  const q = v => {
    if (v == null) v = '';
    let s = String(v);
    if (typeof v === 'string' && /^[=+\-@]/.test(s)) s = "'" + s; // keeps typed text from running as a spreadsheet formula
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  const head = ['Period'].concat(gb.header);
  const lines = [head.map(q).join(',')];
  const pc = SECTIONS.length + 3, la = SECTIONS.length + 7;
  gb.groups.forEach(g => g.rows.forEach(row => {
    const out = row.slice();
    if (out[pc] !== '') out[pc] = Math.round(out[pc] * 100) + '%';
    if (out[la]) { const d = new Date(out[la]); if (!isNaN(d)) out[la] = d.toLocaleString('en-US'); }
    // Excel would turn "3/9" into a date (March 9), so write it as "3 of 9 steps".
    out.forEach((v, i) => { if (typeof v === 'string' && /^\d+\/\d+$/.test(v)) out[i] = v.replace('/', ' of ') + ' steps'; });
    lines.push([g.period].concat(out).map(q).join(','));
  }));
  return '﻿' + lines.join('\r\n');
}

/* =================================================================
   The API both pages call (same names as the Apps Script functions)
   ================================================================= */

export const API = {
  loadStudent, joinClass, saveStudent, rollDice,
  tInit, tRoster, tStudent, tAction, tSaveSettings, tAddTeacher, tRemoveTeacher, tCreateClass, tSetClassStatus, tLog
};
