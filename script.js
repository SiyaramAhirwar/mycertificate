/* =====================================================
   YAHAN APNE CERTIFICATES ADD KAREIN
   ===================================================== */
const certificates = [
  {
    title: "Sustainability and Corporate ESG (Certificate of Completion)",
    category: "Skills",
    issuer: "Reliance Foundation Skilling Academy",
    date: "7 October 2026",
    image: "images/jio2.png"
  },
  {
    title: "Certificate Course in Sustainability and Corporate ESG (60 Hours)",
    category: "Skills",
    issuer: "Reliance Foundation Skilling Academy, Skill India Digital Hub & NSDC",
    date: "7 October 2026",
    image: "images/jio1.png"
  },
  {
    title: "Workshop on AI for Everyday Work (Certificate of Participation)",
    category: "Skills",
    issuer: "Young Thinkers' Forum (YTF) & Novatey Labs Pvt. Ltd.",
    date: "1 March 2026",
    image: "images/ai.jpg"
  },
  {
    title: "Workshop on Decision Making & Masterclass on Leadership (Certificate of Participation)",
    category: "Skills",
    issuer: "Sant Shiromani Ravidas Global Skills Park (SSRGSP), Bhopal",
    date: "22 January 2026 & 19 February 2026",
    image: "images/workshop.jpg"
  },
  {
    title: "Workshop on Generative AI (Certificate of Completion)",
    category: "Skills",
    issuer: "MPOnline Limited & Sant Shiromani Ravidas Global Skills Park (SSRGSP), Bhopal",
    date: "21 April 2026 – 24 April 2026",
    image: "images/mponline.jpg"
  },
  {
    title: "Student Training Programme on Python 3.4.3 (Certificate of Participation)",
    category: "Skills",
    issuer: "Spoken Tutorial Project, IIT Bombay (Directorate of Technical Education, Madhya Pradesh)",
    date: "15 October 2020 – 17 October 2020",
    image: "images/python.jpg"
  },
  {
    title: "Student Training Programme on C & Cpp (Certificate of Participation)",
    category: "Skills",
    issuer: "Spoken Tutorial Project, IIT Bombay (Directorate of Technical Education, Madhya Pradesh)",
    date: "9 November 2020",
    image: "images/c++c.jpg"
  },
  {
    title: "Vidhansabha Pratibha Parv – Medhavi Chhatra Abhinandan (Class 9th, 2nd Position)",
    category: "Awards",
    issuer: "Vidhayak, Bijawar Vidhansabha Kshetra (Gram Uday Se Bharat Uday Abhiyan)",
    date: "2016",
    image: "images/medhavi.jpg"
  },
  {
    title: "Anubhuti 2017-18 Pratiyogita Praman-Patra",
    category: "Others",
    issuer: "Madhya Pradesh Ecotourism Development Board (MPEDB) / Samanya Van Mandal, Chhatarpur",
    date: "5 January 2018",
    image: "images/aakrati2.jpg"
  },
  {
    title: "Anubhuti 2016-2017 Pratibhagita Praman Patra",
    category: "Others",
    issuer: "Madhya Pradesh Ecotourism Development Board (MPEDB), Van Mandal Chhatarpur (M.P.)",
    date: "11 January 2017",
    image: "images/aakrati.jpg"
  },
  {
    title: "Prashasti-Patra – Gantantra Diwas (Republic Day) 2017 Karyakram",
    category: "Awards",
    issuer: "Nagar Parishad Bijawar, Jila Chhatarpur (M.P.)",
    date: "26 January 2017",
    image: "images/26jan.jpg"
  },
  {
    title: "Basic Cyber Security & Hygiene Online Course – CYBER SMART",
    category: "Skills",
    issuer: "Indian Cyber Crime Coordination Centre (I4C), Ministry of Home Affairs",
    date: "1 June 2026",
    image: "images/cybersmart.png"
  },
  {
    title: "Computer Hardware Basics (Certificate of Course Completion)",
    category: "Skills",
    issuer: "Cisco Networking Academy",
    date: "22 April 2026",
    image: "images/hardware.jpg"
  },
  {
    title: "Exploring Networking with Cisco Packet Tracer",
    category: "Skills",
    issuer: "Cisco Networking Academy",
    date: "26 April 2026",
    image: "images/networking.jpg"
  },
  {
    title: "CORSIS Certified Fibre Network Specialist (CCFNS)",
    category: "Skills",
    issuer: "Corsis Technologies & Sant Shiromani Ravidas Global Skills Park (SSRGSP), Bhopal",
    date: "5 June 2026 (Training: 1 June 2026 – 5 June 2026)",
    image: "images/corsis.jpg"
  }
];

// ---------- DOM Elements ----------
const grid = document.getElementById('grid');
const filtersEl = document.getElementById('filters');
const searchInput = document.getElementById('search');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxMeta = document.getElementById('lightbox-meta');
const closeBtn = document.getElementById('close-btn');
const themeToggle = document.getElementById('theme-toggle');
const downloadBtn = document.getElementById('download-btn');

let activeCategory = 'All';
let searchQuery = '';
let currentImage = '';   // lightbox mein jo image khuli hai

// =====================================================
// THEME TOGGLE LOGIC
// =====================================================

// Page load par saved theme apply karo
(function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    document.documentElement.classList.add('dark');
  }
})();

// Button click par toggle
themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// =====================================================
// CATEGORY FILTER BUTTONS
// =====================================================
const categories = ['All', ...new Set(certificates.map(c => c.category))];
categories.forEach(cat => {
  const btn = document.createElement('button');
  btn.className = 'filter-btn' + (cat === 'All' ? ' active' : '');
  btn.textContent = cat;
  btn.addEventListener('click', () => {
    activeCategory = cat;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
  filtersEl.appendChild(btn);
});

// =====================================================
// RENDER CARDS
// =====================================================
function render() {
  const filtered = certificates.filter(c => {
    const matchCat = activeCategory === 'All' || c.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q ||
      c.title.toLowerCase().includes(q) ||
      c.issuer.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty"><h3>No certificates found</h3><p>Try a different search or category.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(c => `
    <div class="card" data-img="${c.image}" data-title="${c.title}" data-meta="${c.issuer} • ${c.date}">
      <div class="card-img">
        <img src="${c.image}" alt="${c.title}" loading="lazy"
             onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Crect fill=%22%23e2e8f0%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 fill=%22%2364748b%22 font-family=%22sans-serif%22 font-size=%2216%22 text-anchor=%22middle%22%3EImage not found%3C/text%3E%3C/svg%3E'">
        <span class="card-badge">${c.category}</span>
      </div>
      <div class="card-body">
        <h3>${c.title}</h3>
        <div class="meta">
          <span>${c.issuer}</span>
          <span>${c.date}</span>
        </div>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
      currentImage = card.dataset.img;
      lightboxImg.src = currentImage;
      lightboxTitle.textContent = card.dataset.title;
      lightboxMeta.textContent = card.dataset.meta;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
}

// =====================================================
// DOWNLOAD IMAGE
// =====================================================
downloadBtn.addEventListener('click', async () => {
  if (!currentImage) return;

  // File ka naam nikaalo (path se)
  const fileName = currentImage.split('/').pop();

  try {
    // Image ko fetch karke blob banayo (cross-origin ke liye bhi kaam karta hai)
    const response = await fetch(currentImage);
    if (!response.ok) throw new Error('Network error');
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(blobUrl);
  } catch (err) {
    // Fallback: agar fetch fail ho (jaise file:// se khola ho)
    const a = document.createElement('a');
    a.href = currentImage;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
});

// =====================================================
// SEARCH
// =====================================================
searchInput.addEventListener('input', e => {
  searchQuery = e.target.value;
  render();
});

// =====================================================
// CLOSE LIGHTBOX
// =====================================================
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
closeBtn.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// =====================================================
// FOOTER YEAR
// =====================================================
document.getElementById('year').textContent = new Date().getFullYear();

// =====================================================
// INITIAL RENDER
// =====================================================
render();