// TinkerCad Ulagam — Projects JS
async function loadProjects(category = 'all') {
  const db  = firebase.firestore();
  let query = db.collection('projects').orderBy('createdAt', 'desc');
  if (category !== 'all') query = query.where('category', '==', category);
  const snap = await query.limit(20).get();
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

function renderProjectCard(p) {
  return `<div class="project-card">
    <img src="${p.image || '/assets/images/projects.jpg'}" alt="${p.title}" loading="lazy">
    <div class="project-card-body">
      <span class="difficulty ${p.level?.toLowerCase()}">${p.level || 'Beginner'}</span>
      <h3>${p.title}</h3>
      <p>${p.shortDesc || ''}</p>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;">
        <span class="project-price">₹${p.price || 0}</span>
        <a href="/projects-store/project-details.html?id=${p.id}" class="btn btn-accent">View</a>
      </div>
    </div>
  </div>`;
}
