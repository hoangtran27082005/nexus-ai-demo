const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');
const pageTitle = document.getElementById('pageTitle');
const roleCards = document.querySelectorAll('.role-card');
const roleLabel = document.getElementById('roleLabel');
const roleBadge = document.getElementById('roleBadge');
const toast = document.getElementById('toast');
const sidebar = document.getElementById('sidebar');

let currentRole = 'Student';
let activeMentorFilter = 'All';
let activeMentor = null;

const titles = {
  home: 'AI-Powered Career & Study Orientation',
  dashboard: 'Personalized Career Dashboard',
  assessment: 'Career Assessment & User Profiling',
  chatbot: 'AI Chatbot Demo',
  teacher: 'AI Virtual Teacher Demo',
  mentors: 'Verified Mentor Network',
  prediction: 'Career Prediction Engine',
  roadmap: 'Personalized Career Roadmap',
  insights: 'Expert Insight Library',
  business: 'Business Model Snapshot'
};

const mentorData = [
  {
    id: 1,
    name: 'Linh Tran',
    title: 'Senior UX Designer',
    field: 'Design',
    avatar: 'UX',
    rating: 4.9,
    reviews: 128,
    sessions: 320,
    price: 'Free intro / $12 session',
    availability: 'Today 19:30',
    expertise: ['UX Research', 'Portfolio', 'Product Design'],
    quote: 'Students should test design through real user problems, not only visual taste.'
  },
  {
    id: 2,
    name: 'Minh Pham',
    title: 'Business Analyst Mentor',
    field: 'Business',
    avatar: 'BA',
    rating: 4.8,
    reviews: 96,
    sessions: 210,
    price: '$10 session',
    availability: 'Tomorrow 09:00',
    expertise: ['Business Analysis', 'IT Bridge', 'Communication'],
    quote: 'BA is a strong bridge for students who enjoy both business and technology.'
  },
  {
    id: 3,
    name: 'Dr. An Nguyen',
    title: 'AI Lecturer',
    field: 'AI/Data',
    avatar: 'AI',
    rating: 4.9,
    reviews: 143,
    sessions: 270,
    price: '$15 session',
    availability: 'Saturday 14:00',
    expertise: ['AI Literacy', 'Data Skills', 'Research'],
    quote: 'AI will not replace all jobs, but students must learn how to work with AI tools.'
  },
  {
    id: 4,
    name: 'Nara Wong',
    title: 'Digital Marketing Lead',
    field: 'Marketing',
    avatar: 'MK',
    rating: 4.7,
    reviews: 82,
    sessions: 180,
    price: '$9 session',
    availability: 'Today 20:30',
    expertise: ['Digital Marketing', 'Content Strategy', 'Growth'],
    quote: 'Modern marketers need creativity, analytics, and customer insight at the same time.'
  },
  {
    id: 5,
    name: 'Hana Le',
    title: 'Career Counselor',
    field: 'Education',
    avatar: 'ED',
    rating: 4.8,
    reviews: 111,
    sessions: 245,
    price: '$11 session',
    availability: 'Tomorrow 18:00',
    expertise: ['Parent Guidance', 'Major Choice', 'Student Psychology'],
    quote: 'Parents should support exploration with data and conversation instead of pressure.'
  },
  {
    id: 6,
    name: 'Krit S.',
    title: 'Product Manager',
    field: 'Business',
    avatar: 'PM',
    rating: 4.9,
    reviews: 104,
    sessions: 198,
    price: '$14 session',
    availability: 'Friday 16:00',
    expertise: ['Product Strategy', 'User Research', 'Roadmap'],
    quote: 'Product careers fit students who like users, business, technology, and decision-making.'
  }
];

function showPage(pageId) {
  pages.forEach(page => page.classList.remove('active-page'));
  const page = document.getElementById(pageId);
  if (page) page.classList.add('active-page');
  navLinks.forEach(link => link.classList.toggle('active', link.dataset.page === pageId));
  if (pageTitle) pageTitle.textContent = titles[pageId] || titles.home;
  window.location.hash = pageId;
  if (sidebar) sidebar.classList.remove('open');
}
window.showPage = showPage;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
}
window.showToast = showToast;

navLinks.forEach(link => link.addEventListener('click', e => {
  e.preventDefault();
  showPage(link.dataset.page);
}));

function setRole(role) {
  currentRole = role;
  if (roleLabel) roleLabel.textContent = role;
  if (roleBadge) roleBadge.textContent = role;
  roleCards.forEach(card => card.classList.toggle('selected', card.dataset.role === role));
  showToast(`Role updated: ${role}`);
}
roleCards.forEach(card => card.addEventListener('click', () => setRole(card.dataset.role)));
const roleBtn = document.getElementById('roleBtn');
if (roleBtn) roleBtn.addEventListener('click', () => setRole(currentRole === 'Student' ? 'Parent' : 'Student'));
const menuBtn = document.getElementById('menuBtn');
if (menuBtn) menuBtn.addEventListener('click', () => sidebar.classList.toggle('open'));

const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');
const quickPrompts = document.querySelectorAll('[data-prompt]');

function addMessage(type, text) {
  const msg = document.createElement('div');
  msg.className = `msg ${type}`;
  msg.innerHTML = type === 'bot'
    ? `<strong>Nexus AI</strong><p>${text}</p>`
    : `<strong>You</strong><p>${text}</p>`;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateBotResponse(question) {
  const q = question.toLowerCase();
  if (q.includes('mentor') || q.includes('recommend a mentor')) {
    return 'I recommend connecting with Linh Tran, Senior UX Designer, rating 4.9 with 128 reviews. Based on your creative + technology profile, she can help review portfolio direction and explain real UX work. You can book her directly in the Mentor Network page.';
  }
  if (q.includes('parent')) {
    return 'For parents, Nexus AI suggests comparing your child’s interests, academic strengths, career-market data, and mentor advice. The goal is to support exploration with evidence instead of forcing one fixed path.';
  }
  if (q.includes('data')) {
    return 'To become a Data Analyst, focus on statistics, Excel/SQL, data visualization, Python basics, and business thinking. Nexus AI would recommend a 6-month roadmap plus a mentor session with an AI/Data lecturer.';
  }
  if (q.includes('marketing') || q.includes('it')) {
    return 'If you are choosing between IT and Marketing, consider bridge careers such as Business Analyst, Product Manager, UX Researcher, or Digital Product Marketing. These combine technology, users, and business.';
  }
  if (q.includes('ux') || q.includes('design') || q.includes('creative')) {
    return 'A creative student who also likes technology may fit UX/UI Design, Game Design, Product Design, or Digital Marketing. Start with a small portfolio and book a mentor review to validate your direction.';
  }
  return 'Based on your question, Nexus AI would analyze your interests, strengths, academic profile, market signals, and mentor knowledge, then generate a personalized roadmap with suitable majors, skills, risks, and expert connections.';
}

function sendChat(text) {
  if (!text.trim() || !chatMessages) return;
  addMessage('user', text);
  chatInput.value = '';
  setTimeout(() => addMessage('bot', generateBotResponse(text)), 450);
}
if (chatForm) chatForm.addEventListener('submit', e => { e.preventDefault(); sendChat(chatInput.value); });
quickPrompts.forEach(button => button.addEventListener('click', () => sendChat(button.dataset.prompt)));

const teacherText = document.getElementById('teacherText');
document.querySelectorAll('[data-advice]').forEach(button => {
  button.addEventListener('click', () => { teacherText.textContent = button.dataset.advice; });
});

const generateReport = document.getElementById('generateReport');
const reportBox = document.getElementById('reportBox');
if (generateReport) generateReport.addEventListener('click', () => {
  reportBox.classList.remove('hidden');
  showToast('AI career report generated');
});

function renderMentors() {
  const grid = document.getElementById('mentorGrid');
  const searchInput = document.getElementById('mentorSearch');
  if (!grid) return;
  const keyword = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const filtered = mentorData.filter(m => {
    const matchesFilter = activeMentorFilter === 'All' || m.field === activeMentorFilter;
    const haystack = `${m.name} ${m.title} ${m.field} ${m.expertise.join(' ')}`.toLowerCase();
    return matchesFilter && (!keyword || haystack.includes(keyword));
  });
  grid.innerHTML = filtered.map(m => `
    <article class="mentor-card">
      <div class="mentor-top">
        <div class="avatar avatar-blue">${m.avatar}</div>
        <div>
          <h3>${m.name}</h3>
          <span class="mentor-field">${m.title} · ${m.field}</span>
        </div>
      </div>
      <p>“${m.quote}”</p>
      <div class="mentor-meta">
        <span>★ ${m.rating} · ${m.reviews} reviews</span>
        <span>${m.sessions}+ sessions</span>
        <span>${m.availability}</span>
      </div>
      <div class="mentor-meta">${m.expertise.map(tag => `<span>${tag}</span>`).join('')}</div>
      <div class="mentor-actions">
        <button class="secondary-btn" onclick="openBooking(${m.id})">View profile</button>
        <button class="primary-btn" onclick="openBooking(${m.id})">Connect</button>
      </div>
    </article>
  `).join('') || `<div class="panel"><h3>No mentor found</h3><p class="soft-text">Try another field or keyword.</p></div>`;
}

function openBooking(id) {
  activeMentor = mentorData.find(m => m.id === id) || mentorData[0];
  const modal = document.getElementById('bookingModal');
  document.getElementById('modalAvatar').textContent = activeMentor.avatar;
  document.getElementById('bookingTitle').textContent = `Book ${activeMentor.name}`;
  document.getElementById('modalMeta').textContent = `${activeMentor.title} · ${activeMentor.field} · ★ ${activeMentor.rating} · ${activeMentor.price}`;
  modal.classList.remove('hidden');
}
window.openBooking = openBooking;

function openBookingByTopMentor() { openBooking(1); }
window.openBookingByTopMentor = openBookingByTopMentor;

const mentorSearch = document.getElementById('mentorSearch');
if (mentorSearch) mentorSearch.addEventListener('input', renderMentors);
document.querySelectorAll('#mentorFilters button').forEach(btn => {
  btn.addEventListener('click', () => {
    activeMentorFilter = btn.dataset.filter;
    document.querySelectorAll('#mentorFilters button').forEach(b => b.classList.toggle('active', b === btn));
    renderMentors();
  });
});

function closeModal() {
  const modal = document.getElementById('bookingModal');
  if (modal) modal.classList.add('hidden');
}
const modalClose = document.getElementById('modalClose');
const modalBackdrop = document.getElementById('modalBackdrop');
if (modalClose) modalClose.addEventListener('click', closeModal);
if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
const confirmBookingBtn = document.getElementById('confirmBookingBtn');
if (confirmBookingBtn) confirmBookingBtn.addEventListener('click', () => {
  const topic = document.getElementById('bookingTopic').value;
  const time = document.getElementById('bookingTime').value;
  closeModal();
  showToast(`Booked ${activeMentor ? activeMentor.name : 'mentor'} · ${topic} · ${time}`);
});
const startCallBtn = document.getElementById('startCallBtn');
if (startCallBtn) startCallBtn.addEventListener('click', () => {
  closeModal();
  showPage('teacher');
  setTimeout(() => showToast('Demo consultation room opened'), 200);
});

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

const initialPage = window.location.hash.replace('#', '') || 'home';
if (document.getElementById(initialPage)) showPage(initialPage);
renderMentors();
