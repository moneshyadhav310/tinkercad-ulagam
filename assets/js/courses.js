// TinkerCad Ulagam — Courses JS
const COURSES = [
  { id: 'electronics',       title: 'Electronics Fundamentals',    duration: '12h', level: 'Beginner',     thumb: '/assets/images/electronics.jpg' },
  { id: 'arduino',           title: 'Arduino Programming',          duration: '16h', level: 'Beginner',     thumb: '/assets/images/arduino.jpg' },
  { id: 'esp32',             title: 'ESP32 & Wi-Fi Projects',       duration: '14h', level: 'Intermediate', thumb: '/assets/images/projects.jpg' },
  { id: 'iot',               title: 'Internet of Things (IoT)',     duration: '18h', level: 'Intermediate', thumb: '/assets/images/workshop.jpg' },
  { id: 'pcb-design',        title: 'PCB Design with EasyEDA',      duration: '10h', level: 'Advanced',     thumb: '/assets/images/electronics.jpg' },
  { id: 'embedded-systems',  title: 'Embedded Systems Design',      duration: '20h', level: 'Advanced',     thumb: '/assets/images/arduino.jpg' },
];

function renderCourses(container, filter = 'all') {
  const list = filter === 'all' ? COURSES : COURSES.filter(c => c.level.toLowerCase() === filter);
  container.innerHTML = list.map(c => `
    <div class="course-card">
      <img src="${c.thumb}" alt="${c.title}" loading="lazy">
      <div class="course-card-body">
        <h3>${c.title}</h3>
        <div class="course-meta">
          <span>⏱ ${c.duration}</span>
          <span class="difficulty ${c.level.toLowerCase()}">${c.level}</span>
        </div>
        <a href="/courses/${c.id}/course.html" class="btn btn-primary" style="margin-top:16px;display:block;text-align:center;">View Course</a>
      </div>
    </div>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('.courses-grid');
  if (grid) renderCourses(grid);
});
