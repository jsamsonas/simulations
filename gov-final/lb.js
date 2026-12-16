// Leaderboard for the Government Final Review game.
// Each finished session is saved as its own document, so students can play as many times as they like.
// Talks to Firestore only on the Firebase site; anywhere else the game keeps a leaderboard on this device instead.
const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
export const COLLECTION = 'govFinal';

let ready = null;
function connect() {
  if (ready) return ready;
  ready = (async () => {
    const res = await fetch('/__/firebase/init.json');
    if (!res.ok) throw new Error('This copy of the game is not on the Firebase site.');
    const config = await res.json();
    const { initializeApp } = await import(SDK + 'firebase-app.js');
    const fs = await import(SDK + 'firebase-firestore.js');
    return { db: fs.getFirestore(initializeApp(config, 'govFinal')), fs };
  })();
  ready.catch(() => { ready = null; });
  return ready;
}

export async function postRun(run) {
  const { db, fs } = await connect();
  await fs.addDoc(fs.collection(db, COLLECTION), { ...run, createdAt: fs.serverTimestamp() });
}

export async function watchRuns(onChange, onError) {
  const { db, fs } = await connect();
  const q = fs.query(fs.collection(db, COLLECTION), fs.orderBy('createdAt', 'desc'), fs.limit(3000));
  return fs.onSnapshot(q, snap => onChange(snap.docs.map(d => d.data())), onError);
}
