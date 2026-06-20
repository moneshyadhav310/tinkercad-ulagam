// TinkerCad Ulagam — Dashboard JS
document.addEventListener('DOMContentLoaded', () => {
  Auth.onStateChange(user => {
    if (!user) { window.location.href = '/login.html'; return; }
    document.querySelector('.user-name')  && (document.querySelector('.user-name').textContent  = user.displayName || 'Student');
    document.querySelector('.user-email') && (document.querySelector('.user-email').textContent = user.email);
    loadStats(user.uid);
  });
});

async function loadStats(uid) {
  const db   = firebase.firestore();
  const snap = await db.collection('users').doc(uid).get();
  const data = snap.data() || {};
  setText('.stat-courses',      data.coursesEnrolled  ?? 0);
  setText('.stat-certificates', data.certificates     ?? 0);
  setText('.stat-points',       data.points           ?? 0);
  setText('.stat-rank',         data.rank             ?? '—');
}
function setText(sel, val) {
  const el = document.querySelector(sel);
  if (el) el.textContent = val;
}
