// ─── Scroll Progress ───
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = Math.min((window.scrollY / h) * 100, 100) + '%';
});

// ─── Cursor Glow ───
const glow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

// ─── Hero Mouse Parallax ───
document.querySelector('#hero').addEventListener('mousemove', e => {
  const rect = document.querySelector('#hero').getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  document.querySelectorAll('.shape').forEach(s => {
    const d = parseFloat(s.dataset.depth) || 0.1;
    s.style.transform = `translate(${x * 40 * d}px, ${y * 40 * d}px)`;
  });
});

// ─── Hamburger ───
const hamburger = document.createElement('button');
hamburger.className = 'hamburger';
hamburger.innerHTML = '<span></span><span></span><span></span>';
document.querySelector('.nav-content').appendChild(hamburger);

hamburger.addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
  hamburger.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// ─── Smooth Scroll ───
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ─── Active Nav Link ───
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
});

// ─── Cycling Typewriter ───
(function() {
  const el = document.getElementById('typing-role');
  const roles = [
    'Software Engineer | Backend & Distributed Systems',
    'Backend Engineer | Java & Spring Boot',
    'AI & ML Enthusiast | LLMs & RAG',
    'System Designer | Scalable Microservices'
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;

  function tick() {
    const current = roles[roleIndex];
    if (isPaused) {
      setTimeout(() => { isPaused = false; isDeleting = true; tick(); }, 2000);
      return;
    }
    if (!isDeleting) {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isPaused = true;
        setTimeout(() => tick(), 2000);
        return;
      }
      setTimeout(tick, 25);
    } else {
      el.textContent = current.substring(0, charIndex);
      charIndex--;
      if (charIndex < 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tick, 300);
        return;
      }
      setTimeout(tick, 15);
    }
  }
  setTimeout(tick, 800);
})();

// ─── Scroll Reveal ───
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => revealObserver.observe(el));

// ─── Back to Top ───
const backToTop = document.createElement('button');
backToTop.className = 'back-to-top';
backToTop.innerHTML = '&#8593;';
document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 400);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── 3D Tilt on Cards ───
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    const rotateY = ((x - midX) / midX) * 6;
    const rotateX = ((midY - y) / midY) * 6;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.01)`;
    card.style.setProperty('--mouse-x', (x / rect.width) * 100 + '%');
    card.style.setProperty('--mouse-y', (y / rect.height) * 100 + '%');
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
  });
});

// ─── Resume Download ───
document.getElementById('resume-download').addEventListener('click', e => {
  e.preventDefault();
  const resumeData = `Ritik Yadav
Bangalore, India — +91-9773738240 — ritikrao673@gmail.com
LinkedIn — GitHub

Professional Summary
Software Engineer specializing in Backend Systems, Distributed Systems, and AI Applications. Experienced in building scalable microservices, event-driven architectures, high-throughput backend platforms, and AI-powered solutions using LLMs, RAG pipelines, semantic search, NLP, and cloud-native infrastructure. Skilled in Java, Python, Spring Boot, Apache Kafka, Redis, PostgreSQL, AWS, Docker, Kubernetes, and System Design.

Technical Skills
Languages: Java, Python, JavaScript, C++
Backend & Distributed Systems: Spring Boot, REST APIs, Microservices, Apache Kafka, Redis, Distributed Systems, Event-Driven Architecture
AI & Machine Learning: LLMs, RAG, NLP, Semantic Search, Vector Embeddings, Prompt Engineering, FastAPI, Computer Vision
Databases: PostgreSQL, MySQL, MongoDB, Redis
Cloud & DevOps: AWS, Docker, Kubernetes, CI/CD, Jenkins, GitHub Actions
Core CS: Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks, System Design
Tools: Git, GitHub, Linux, Postman

Experience
Software Engineer | Spenza | Nov 2025 - Present
• Designed and developed scalable microservice-based backend services handling high-volume transactional workloads.
• Architected distributed event-driven workflows using Apache Kafka, improving system reliability and fault tolerance.
• Reduced p95 API latency by 35% through query optimization, indexing strategies, and Redis caching.
• Implemented asynchronous processing pipelines improving throughput and scalability.
• Built monitoring, logging, and alerting mechanisms improving observability and incident response.
• Collaborated on AWS deployments and CI/CD pipelines ensuring high availability and reliability.

Software Engineer Intern | Nokia Solutions & Networks | Jul 2025 - Oct 2025
• Developed 20+ production-grade REST APIs deployed on AWS supporting enterprise automation platforms.
• Optimized SQL queries and database schemas reducing response latency by 30%.
• Contributed to scalable backend architecture and distributed service development.
• Developed centralized logging and monitoring solutions improving production observability.
• Worked with Docker, Linux, GitHub Actions, and CI/CD workflows.

Software Developer Intern | ShopClues.com | Aug 2023 - Oct 2023
• Developed backend components handling 10K+ daily requests in a distributed environment.
• Optimized SQL execution paths reducing API response time by 20%.
• Resolved production incidents ensuring service continuity and minimal downtime.

Projects
Flash Sale Order Processing Engine (Java, Spring Boot, Kafka, Redis, PostgreSQL)
• Built a distributed order processing platform capable of handling high-concurrency flash-sale traffic.
• Implemented Kafka-based event streaming, inventory reservation, rate limiting, and fault-tolerant workflows.
• Integrated Redis caching reducing response latency by 40%.
• Designed monitoring and logging pipelines for real-time transaction tracking.

Distributed Inventory Management Platform (Java, Spring Boot, Kafka, Redis, Microservices)
• Designed a distributed inventory platform synchronizing stock across multiple warehouses.
• Implemented Kafka-driven event processing ensuring eventual consistency across services.
• Built resilient microservices with high-availability and fault-tolerance patterns.
• Reduced inventory lookup latency by 60% through Redis caching and optimized database design.

AI-Powered Resume Intelligence Platform (Python, FastAPI, RAG, NLP, AWS)
• Built an AI-powered resume screening and candidate ranking platform using LLMs and Retrieval-Augmented Generation (RAG).
• Implemented semantic search and vector embeddings for intelligent skill matching and candidate evaluation.
• Developed scalable FastAPI services serving AI inference and retrieval workflows.
• Optimized retrieval pipelines reducing execution time by 56%.
• Deployed AI services on AWS with monitoring and scalable backend architecture.

AI Fitness Trainer (Python, OpenCV, MediaPipe, Machine Learning)
• Built a real-time AI fitness coach using computer vision and pose estimation.
• Implemented exercise detection and posture correction using MediaPipe and OpenCV.
• Generated real-time performance feedback and exercise analytics.
• Designed low-latency inference pipelines for real-time processing.

Education
Vellore Institute of Technology, Chennai | 2021 - 2025
Bachelor of Technology in Computer Science Engineering | CGPA: 7.67`;

  const blob = new Blob([resumeData], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Ritik_Yadav_Resume.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});
