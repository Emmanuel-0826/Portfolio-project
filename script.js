// script.js
// 1) Dark/Light mode toggle
const darkToggle = document.getElementById('darkModeToggle');
const body = document.body;

// Check localStorage
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark');
  darkToggle.innerHTML = '<i class="fas fa-sun"></i>';
} else {
  darkToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

darkToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  if (body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
    darkToggle.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    localStorage.setItem('theme', 'light');
    darkToggle.innerHTML = '<i class="fas fa-moon"></i>';
  }
});

// 2) Responsive Mobile Menu
const mobileBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close menu when clicking a link (optional)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// 3) Projects Data + Dynamic Filter
const projectsData = [
  { id: 1, title: "AI Image Generator", desc: "React app that creates images using OpenAI API.", category: "web", icon: "fas fa-robot" },
  { id: 2, title: "Portfolio 2025", desc: "Minimalistic 3D portfolio with spline & GSAP.", category: "ui", icon: "fas fa-palette" },
  { id: 3, title: "TaskFlow Manager", desc: "Kanban-style task manager with drag & drop.", category: "web", icon: "fas fa-tasks" },
  { id: 4, title: "EcoDash", desc: "Sustainability dashboard UI concept.", category: "ui", icon: "fas fa-leaf" }
];

const projectsGrid = document.getElementById('projectsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderProjects(filter = 'all') {
  const filtered = filter === 'all' ? projectsData : projectsData.filter(p => p.category === filter);
  projectsGrid.innerHTML = filtered.map(proj => `
    <div class="project-card" data-category="${proj.category}">
      <div class="project-img"><i class="${proj.icon}"></i></div>
      <div class="project-info">
        <h3>${proj.title}</h3>
        <p>${proj.desc}</p>
        <span class="project-tag">${proj.category === 'web' ? 'Web App' : 'UI/UX'}</span>
      </div>
    </div>
  `).join('');
}

renderProjects('all');

filterBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filterValue = btn.getAttribute('data-filter');
    renderProjects(filterValue);
  });
});

// 4) Scroll reveal animation: animate skill bars when skills section appears
const skillFillBars = document.querySelectorAll('.skill-fill');
let animatedSkills = false;

function animateSkillBars() {
  if (animatedSkills) return;
  const skillsSection = document.getElementById('skills');
  const rect = skillsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    skillFillBars.forEach(bar => {
      const width = bar.getAttribute('data-width');
      if (width) bar.style.width = width + '%';
    });
    animatedSkills = true;
  }
}

window.addEventListener('scroll', () => {
  animateSkillBars();
  // scroll reveal for extra smoothness: add small effect for project cards (optional)
});
animateSkillBars(); // initial trigger in case already visible

// 5) Form Validation and feedback
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const msgInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const msgError = document.getElementById('msgError');
const formFeedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let isValid = true;

  // Name validation
  if (nameInput.value.trim() === '') {
    nameError.textContent = 'Full name is required';
    isValid = false;
  } else {
    nameError.textContent = '';
  }

  // Email validation
  const emailVal = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
  if (emailVal === '') {
    emailError.textContent = 'Email is required';
    isValid = false;
  } else if (!emailPattern.test(emailVal)) {
    emailError.textContent = 'Enter a valid email address';
    isValid = false;
  } else {
    emailError.textContent = '';
  }

  // Message validation
  if (msgInput.value.trim() === '') {
    msgError.textContent = 'Message cannot be empty';
    isValid = false;
  } else {
    msgError.textContent = '';
  }

  if (isValid) {
    formFeedback.innerHTML = '<span style="color: #10b981;">✅ Message sent successfully! (Demo)</span>';
    contactForm.reset();
    setTimeout(() => { formFeedback.innerHTML = ''; }, 3000);
  } else {
    formFeedback.innerHTML = '<span style="color: #ef4444;">❌ Please fix the errors above.</span>';
    setTimeout(() => { if(formFeedback.innerHTML.includes('fix')) formFeedback.innerHTML = ''; }, 3000);
  }
});

// additional: hover animations on project cards and smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === "#") return;
    const targetElem = document.querySelector(targetId);
    if (targetElem) {
      e.preventDefault();
      targetElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});