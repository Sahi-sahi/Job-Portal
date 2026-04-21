/* ============================================================
   ProLinks – app.js  (FIXED: photo/video/event modals,
   feed tabs, settings nav, post composer actions)
   ============================================================ */

// ======================== STATE ========================
const state = {
  currentRole: 'user',
  currentPage: 'feed',
  applyStep: 0,
  currentJob: null,
  appliedJobs: new Set(),
  savedJobs: new Set(),
  profile: {
    name: 'Sahithya Thota',
    title: 'Senior UX Designer',
    location: 'Hyderabad, Telangana',
    phone: '+91 98765 43210',
    email: 'sahithya@prolinks.io',
    website: 'sahithya.design',
    linkedin: 'linkedin.com/in/sahithyathota',
    about: 'Passionate UX Designer with 6+ years of experience crafting intuitive digital products. I specialize in user research, interaction design, and building design systems that scale. Currently exploring the intersection of AI and UX.',
    skills: ['Figma', 'Adobe XD', 'Sketch', 'UX Research', 'Prototyping', 'Design Systems', 'React', 'HTML/CSS', 'Wireframing', 'User Testing', 'Agile/Scrum', 'Motion Design'],
    headline: 'Senior UX Designer | Product Thinker | Design Systems'
  }
};

// ======================== DATA ========================
const jobs = [
  { id: 1, title: 'Senior UX Designer', company: 'Google', location: 'Hyderabad · Remote', type: 'Full-time', level: 'Senior', salary: '₹28–40 LPA', logo: '🎨', desc: 'Join our design team to craft world-class user experiences for Google Maps & Search products. You will work closely with PMs, engineers, and researchers.', tags: ['Figma', 'Design Systems', 'User Research'], posted: '2 days ago', applicants: 142 },
  { id: 2, title: 'Product Designer', company: 'Swiggy', location: 'Bangalore', type: 'Full-time', level: 'Mid Level', salary: '₹18–26 LPA', logo: '🍕', desc: 'Shape the future of food delivery UX. Lead end-to-end design for our consumer-facing app used by millions daily across India.', tags: ['Figma', 'Mobile', 'iOS/Android'], posted: '1 day ago', applicants: 89 },
  { id: 3, title: 'Frontend Engineer', company: 'Zepto', location: 'Mumbai · Hybrid', type: 'Full-time', level: 'Senior', salary: '₹22–35 LPA', logo: '⚡', desc: 'Build blazing-fast React applications for our quick commerce platform. Work with a passionate team shipping 10-minute delivery experiences.', tags: ['React', 'TypeScript', 'Next.js'], posted: '3 hours ago', applicants: 56 },
  { id: 4, title: 'AI/ML Engineer', company: 'Anthropic', location: 'Remote · India', type: 'Full-time', level: 'Senior', salary: '₹40–60 LPA', logo: '🤖', desc: 'Work on frontier AI models and help make AI safe and beneficial. Research and implement novel machine learning techniques.', tags: ['Python', 'PyTorch', 'LLMs'], posted: '5 days ago', applicants: 312 },
  { id: 5, title: 'Design Lead', company: 'Meesho', location: 'Bangalore', type: 'Full-time', level: 'Lead', salary: '₹30–45 LPA', logo: '🛍️', desc: 'Lead a team of 8 designers to build the next generation of social commerce experiences for 150M+ users in Tier 2 and 3 cities.', tags: ['Leadership', 'Strategy', 'Figma'], posted: '1 week ago', applicants: 78 },
  { id: 6, title: 'UX Researcher', company: 'PhonePe', location: 'Pune · Remote', type: 'Full-time', level: 'Mid Level', salary: '₹15–22 LPA', logo: '📱', desc: "Conduct qualitative and quantitative research to influence product decisions for India's leading payments platform.", tags: ['User Research', 'Analytics', 'Statistics'], posted: '4 days ago', applicants: 63 },
];

const people = [
  { name: 'Arjun Mehta',   role: 'Product Manager · Microsoft', avatar: 'https://i.pravatar.cc/150?img=12', mutual: 5  },
  { name: 'Priya Sharma',  role: 'UX Designer · Flipkart',      avatar: 'https://i.pravatar.cc/150?img=25', mutual: 12 },
  { name: 'Ravi Kumar',    role: 'Engineering Lead · CRED',      avatar: 'https://i.pravatar.cc/150?img=33', mutual: 3  },
  { name: 'Ananya Reddy',  role: 'Product Designer · Razorpay',  avatar: 'https://i.pravatar.cc/150?img=44', mutual: 8  },
  { name: 'Vikram Singh',  role: 'CTO · Startup',                avatar: 'https://i.pravatar.cc/150?img=55', mutual: 2  },
  { name: 'Deepa Nair',    role: 'Senior Engineer · Amazon',     avatar: 'https://i.pravatar.cc/150?img=9',  mutual: 6  },
];

const feedPosts = [
  { id: 'p1', author: 'Priya Sharma',  role: 'UX Designer · Flipkart',      avatar: 'https://i.pravatar.cc/150?img=25', time: '2h ago',  content: 'Just wrapped up a massive design system overhaul at Flipkart! 🎨 We reduced our component count by 40% while improving consistency across all platforms. The key? Ruthless consolidation and a shared token library. Happy to share our process if interested!', likes: 142, comments: 28, type: 'connections' },
  { id: 'p2', author: 'Arjun Mehta',   role: 'Product Manager · Microsoft',  avatar: 'https://i.pravatar.cc/150?img=12', time: '4h ago',  content: 'Excited to announce that Microsoft is hiring Senior PMs for our India office! 🚀 We are looking for passionate product thinkers who love working at scale. DM me or apply via the link below. Remote-friendly options available.', likes: 89,  comments: 17, type: 'jobs' },
  { id: 'p3', author: 'Ravi Kumar',    role: 'Engineering Lead · CRED',      avatar: 'https://i.pravatar.cc/150?img=33', time: '6h ago',  content: 'Hot take: The best engineers I have worked with all have one thing in common — they treat code reviews as teaching moments, not gatekeeping sessions. Culture eats process for breakfast. What is your experience?', likes: 256, comments: 54, type: 'connections' },
  { id: 'p4', author: 'Ananya Reddy',  role: 'Product Designer · Razorpay',  avatar: 'https://i.pravatar.cc/150?img=44', time: '1d ago',  content: 'We are hosting a FREE virtual UX workshop next Saturday! 🎓 Topics: user research methods, rapid prototyping, and presenting design decisions to stakeholders. Limited spots — register now!', likes: 312, comments: 76, type: 'connections' },
  { id: 'p5', author: 'Deepa Nair',    role: 'Senior Engineer · Amazon',     avatar: 'https://i.pravatar.cc/150?img=9',  time: '1d ago',  content: 'Amazon Hyderabad is actively hiring for Senior SDE II & III roles! 💻 Strong focus on distributed systems and ML infra. Referral bonus available. Drop your resume in my DMs.', likes: 198, comments: 43, type: 'jobs' },
];

const notifications = [
  { icon: 'fa-user-plus',    color: 'var(--accent)',  bg: 'rgba(0,85,204,0.10)',   title: 'Priya Sharma accepted your connection',   desc: 'You are now connected with Priya Sharma',         time: '2 min ago',   unread: true  },
  { icon: 'fa-briefcase',    color: 'var(--green)',   bg: 'rgba(5,150,105,0.10)',  title: 'New job match: Design Lead at Swiggy',    desc: 'Based on your profile and preferences',           time: '1 hour ago',  unread: true  },
  { icon: 'fa-eye',          color: '#b45309',        bg: 'rgba(217,119,6,0.10)',  title: 'Your profile was viewed 14 times today',  desc: 'Recruiters from Google, Amazon, and 3 others',    time: '3 hours ago', unread: true  },
  { icon: 'fa-thumbs-up',    color: 'var(--accent2)', bg: 'rgba(0,114,255,0.10)', title: 'Arjun Mehta liked your post',             desc: '"Excited to share my latest design system…"',     time: '5 hours ago', unread: false },
  { icon: 'fa-comment',      color: 'var(--accent3)', bg: 'rgba(108,63,197,0.10)',title: 'New comment on your post',                desc: 'Ravi Kumar: "Great work! Would love to collab"',  time: 'Yesterday',   unread: false },
  { icon: 'fa-check-circle', color: 'var(--green)',   bg: 'rgba(5,150,105,0.10)', title: 'Application submitted to Google',         desc: 'Senior UX Designer · Application under review',   time: '2 days ago',  unread: false },
  { icon: 'fa-star',         color: '#b45309',        bg: 'rgba(217,119,6,0.10)', title: 'You have a new skill endorsement',        desc: 'Priya endorsed your Figma skill',                 time: '3 days ago',  unread: false },
];

// ======================== PARTICLES ========================
(function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let particles = [];
  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize);
  resize();
  for (let i = 0; i < 60; i++) {
    particles.push({ x: Math.random()*canvas.width, y: Math.random()*canvas.height, r: Math.random()*1.5+0.3, vx: (Math.random()-0.5)*0.3, vy: (Math.random()-0.5)*0.3, o: Math.random()*0.4+0.1 });
  }
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(0,85,204,${p.o})`; ctx.fill();
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });
    for (let i = 0; i < particles.length; i++) {
      for (let j = i+1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 120) {
          ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,85,204,${0.06*(1-dist/120)})`; ctx.lineWidth = 0.5; ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ======================== LOGIN ========================
function selectRole(el, role) {
  document.querySelectorAll('.role-pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  state.currentRole = role;
}

function doLogin() {
  const email = document.getElementById('loginEmail').value;
  const pass  = document.getElementById('loginPass').value;
  if (!email || !pass) { showToast('Please enter email and password', 'error'); return; }
  const loginPage = document.getElementById('loginPage');
  loginPage.style.animation = 'fadeOut 0.4s ease forwards';
  setTimeout(() => {
    loginPage.style.display = 'none';
    document.getElementById('app').style.display = 'block';
    initApp();
  }, 400);
}

function doLogout() {
  document.getElementById('app').style.display = 'none';
  const lp = document.getElementById('loginPage');
  lp.style.display = 'flex'; lp.style.animation = 'slideUp 0.4s ease';
}

// ======================== APP INIT ========================
function initApp() {
  updateRoleUI();
  renderFeed();
  renderJobs();
  renderNetwork();
  renderSidebar();
  renderNotifications();
  renderProfile();
  renderSettings();
  renderAdmin();
  injectExtraModals();
}

function updateRoleUI() {
  const rb = document.getElementById('roleBadge');
  const adminNav = document.getElementById('nav-admin');
  rb.className = 'profile-role-badge role-' + state.currentRole;
  if (state.currentRole === 'admin') {
    adminNav.style.display = 'flex';
    rb.innerHTML = '<i class="fa-solid fa-shield"></i> <span id="roleText">Admin</span>';
  } else if (state.currentRole === 'recruiter') {
    adminNav.style.display = 'none';
    rb.innerHTML = '<i class="fa-solid fa-briefcase"></i> <span id="roleText">Recruiter</span>';
  } else {
    adminNav.style.display = 'none';
    rb.innerHTML = '<i class="fa-solid fa-circle-user"></i> <span id="roleText">User</span>';
  }
}

// ======================== INJECT EXTRA MODALS ========================
// Photo, Video, Event modals injected dynamically so they work from day 1
function injectExtraModals() {
  if (document.getElementById('photoModal')) return; // already injected
  const html = `
  <!-- PHOTO MODAL -->
  <div class="modal-overlay" id="photoModal">
    <div class="modal" style="max-width:520px;">
      <div class="modal-header">
        <div class="modal-title">📷 Share a Photo</div>
        <button class="modal-close" onclick="closeModal('photoModal')"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="modal-body">
        <div style="display:flex;gap:12px;align-items:flex-start;margin-bottom:16px;">
          <img src="https://i.pravatar.cc/150?img=47" style="width:44px;height:44px;border-radius:50%;" alt="">
          <div>
            <div style="font-weight:700;color:var(--text);">Sahithya Thota</div>
            <div style="font-size:0.78rem;color:var(--text2);">Sharing with Everyone</div>
          </div>
        </div>
        <textarea id="photoCaption" style="width:100%;min-height:100px;background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius3);color:var(--text);font-family:var(--font-body);font-size:0.95rem;outline:none;resize:none;padding:12px;" placeholder="Write a caption…"></textarea>
        <div class="upload-zone" style="margin-top:12px;padding:28px;" id="photoUploadZone">
          <input type="file" accept="image/*" onchange="previewPhoto(this)">
          <div class="upload-icon"><i class="fa-solid fa-images"></i></div>
          <div class="upload-text">Click or drag to upload a photo</div>
          <div class="upload-sub">JPG, PNG, GIF, WEBP</div>
        </div>
        <div id="photoPreview" style="display:none;margin-top:12px;border-radius:var(--radius3);overflow:hidden;">
          <img id="photoPreviewImg" style="width:100%;max-height:280px;object-fit:cover;" alt="Preview">
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-save" onclick="closeModal('photoModal')">Cancel</button>
        <button class="btn btn-apply" onclick="submitPhotoPost()"><i class="fa-solid fa-paper-plane"></i> Post Photo</button>
      </div>
    </div>
  </div>

  <!-- VIDEO MODAL -->
  <div class="modal-overlay" id="videoModal">
    <div class="modal" style="max-width:520px;">
      <div class="modal-header">
        <div class="modal-title">🎬 Share a Video</div>
        <button class="modal-close" onclick="closeModal('videoModal')"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="modal-body">
        <div style="display:flex;gap:12px;align-items:flex-start;margin-bottom:16px;">
          <img src="https://i.pravatar.cc/150?img=47" style="width:44px;height:44px;border-radius:50%;" alt="">
          <div>
            <div style="font-weight:700;color:var(--text);">Sahithya Thota</div>
            <div style="font-size:0.78rem;color:var(--text2);">Sharing with Everyone</div>
          </div>
        </div>
        <textarea style="width:100%;min-height:80px;background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius3);color:var(--text);font-family:var(--font-body);font-size:0.95rem;outline:none;resize:none;padding:12px;" placeholder="Describe your video…"></textarea>
        <div class="upload-zone" style="margin-top:12px;padding:28px;">
          <input type="file" accept="video/*" onchange="showToast('Video selected!','success')">
          <div class="upload-icon"><i class="fa-solid fa-film"></i></div>
          <div class="upload-text">Click or drag to upload a video</div>
          <div class="upload-sub">MP4, MOV, AVI (max 500MB)</div>
        </div>
        <div style="margin-top:14px;">
          <div style="font-size:0.82rem;font-weight:600;color:var(--text2);margin-bottom:8px;">OR paste a YouTube / Vimeo link</div>
          <input type="url" style="width:100%;padding:10px 14px;background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius3);color:var(--text);font-family:var(--font-body);font-size:0.9rem;outline:none;" placeholder="https://youtube.com/watch?v=...">
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-save" onclick="closeModal('videoModal')">Cancel</button>
        <button class="btn btn-apply" onclick="submitVideoPost()"><i class="fa-solid fa-paper-plane"></i> Post Video</button>
      </div>
    </div>
  </div>

  <!-- EVENT MODAL -->
  <div class="modal-overlay" id="eventModal">
    <div class="modal" style="max-width:580px;">
      <div class="modal-header">
        <div class="modal-title">📅 Create an Event</div>
        <button class="modal-close" onclick="closeModal('eventModal')"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-group"><label>Event Name</label><input type="text" placeholder="e.g. UX Design Workshop 2025"></div>
        <div class="form-row">
          <div class="form-group"><label>Date</label><input type="date"></div>
          <div class="form-group"><label>Time</label><input type="time"></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Event Type</label>
            <select style="background:var(--bg2);border:1px solid var(--border);color:var(--text);">
              <option>Online / Virtual</option>
              <option>In-Person</option>
              <option>Hybrid</option>
            </select>
          </div>
          <div class="form-group"><label>Max Attendees</label><input type="number" placeholder="e.g. 100"></div>
        </div>
        <div class="form-group"><label>Location / Meeting Link</label><input type="text" placeholder="Zoom link or venue address"></div>
        <div class="form-group"><label>Event Description</label><textarea placeholder="What will attendees learn or experience?" style="min-height:120px;"></textarea></div>
        <div class="form-group"><label>Cover Image (Optional)</label>
          <div class="upload-zone" style="padding:20px;">
            <input type="file" accept="image/*">
            <div style="text-align:center;color:var(--text2);font-size:0.88rem;"><i class="fa-solid fa-image" style="font-size:1.5rem;color:var(--accent);display:block;margin-bottom:6px;"></i>Upload event banner</div>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-save" onclick="closeModal('eventModal')">Cancel</button>
        <button class="btn btn-apply" onclick="submitEvent()"><i class="fa-solid fa-calendar-plus"></i> Create Event</button>
      </div>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('beforeend', html);

  // Bind click-outside to close for new modals
  ['photoModal','videoModal','eventModal'].forEach(id => {
    document.getElementById(id).addEventListener('click', e => {
      if (e.target === document.getElementById(id)) closeModal(id);
    });
  });
}

// Photo preview
function previewPhoto(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    document.getElementById('photoPreviewImg').src = e.target.result;
    document.getElementById('photoPreview').style.display = 'block';
    document.getElementById('photoUploadZone').style.display = 'none';
    showToast('Photo selected!', 'success');
  };
  reader.readAsDataURL(file);
}
function submitPhotoPost()  { closeModal('photoModal');  showToast('Photo post published! 🎉', 'success'); }
function submitVideoPost()  { closeModal('videoModal');  showToast('Video post published! 🎬', 'success'); }
function submitEvent()      { closeModal('eventModal');  showToast('Event created and shared! 📅', 'success'); }

// ======================== RENDER FEED ========================
function renderFeed() {
  const container = document.getElementById('feedCards');
  container.innerHTML = '';
  // Mix: first 2 job cards + all posts
  jobs.slice(0,2).forEach((job, i) => {
    const div = document.createElement('div');
    div.style.animationDelay = (i * 0.1) + 's';
    div.innerHTML = renderJobCard(job);
    container.appendChild(div);
  });
  feedPosts.forEach((post, i) => {
    const div = document.createElement('div');
    div.style.animationDelay = (i * 0.08) + 's';
    div.innerHTML = renderPostCard(post);
    container.appendChild(div);
  });
}

function renderPostCard(post) {
  return `
  <div class="job-card" style="animation:fadeInUp 0.4s ease both;">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
      <img src="${post.avatar}" style="width:46px;height:46px;border-radius:50%;border:2px solid var(--border2);object-fit:cover;" alt="${post.author}">
      <div style="flex:1;">
        <div style="font-weight:700;font-size:0.92rem;color:var(--text);">${post.author}</div>
        <div style="font-size:0.75rem;color:var(--text2);">${post.role}</div>
        <div style="font-size:0.7rem;color:var(--text3);margin-top:1px;"><i class="fa-regular fa-clock"></i> ${post.time}</div>
      </div>
      <button class="btn btn-outline btn-sm" onclick="showToast('Following!','success');this.innerHTML='<i class=\\'fa-solid fa-check\\'></i> Following';this.style.color='var(--green)';this.style.borderColor='var(--green)'"><i class="fa-solid fa-plus"></i> Follow</button>
    </div>
    <p style="font-size:0.9rem;color:var(--text2);line-height:1.65;margin-bottom:16px;">${post.content}</p>
    <div style="display:flex;gap:4px;padding-top:12px;border-top:1px solid var(--border);">
      <button class="post-action-btn" onclick="likePost(this,'${post.id}')">
        <i class="fa-regular fa-thumbs-up" style="color:var(--accent2);"></i>
        <span class="like-count">${post.likes}</span>
      </button>
      <button class="post-action-btn" onclick="showToast('Comments coming soon!','info')">
        <i class="fa-regular fa-comment" style="color:var(--accent3);"></i> ${post.comments}
      </button>
      <button class="post-action-btn" onclick="showToast('Post shared!','success')">
        <i class="fa-solid fa-share-nodes" style="color:var(--green);"></i> Share
      </button>
      <button class="post-action-btn" style="margin-left:auto;" onclick="showToast('Saved!','info');this.querySelector('i').className='fa-solid fa-bookmark'">
        <i class="fa-regular fa-bookmark"></i>
      </button>
    </div>
  </div>`;
}

const likedPosts = new Set();
function likePost(btn, postId) {
  const countEl = btn.querySelector('.like-count');
  const icon    = btn.querySelector('i');
  if (likedPosts.has(postId)) {
    likedPosts.delete(postId);
    countEl.textContent = parseInt(countEl.textContent) - 1;
    icon.className = 'fa-regular fa-thumbs-up'; icon.style.color = 'var(--accent2)';
  } else {
    likedPosts.add(postId);
    countEl.textContent = parseInt(countEl.textContent) + 1;
    icon.className = 'fa-solid fa-thumbs-up'; icon.style.color = 'var(--accent)';
    showToast('Post liked!', 'success');
  }
}

function renderJobCard(job) {
  const isApplied = state.appliedJobs.has(job.id);
  const isSaved   = state.savedJobs.has(job.id);
  return `
  <div class="job-card">
    <div class="job-header">
      <div class="company-logo">${job.logo}</div>
      <div class="job-meta">
        <div class="job-title">${job.title}</div>
        <div class="job-company">${job.company}</div>
        <div class="job-location"><i class="fa-solid fa-location-dot"></i>${job.location}</div>
      </div>
    </div>
    <div class="job-tags">
      <span class="tag tag-type">${job.type}</span>
      <span class="tag tag-level">${job.level}</span>
      <span class="tag tag-salary">${job.salary}</span>
      <span class="tag tag-remote">${job.applicants} applicants</span>
    </div>
    <div class="job-desc">${job.desc.substring(0, 180)}...</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">
      ${job.tags.map(t => `<span style="font-size:0.75rem;color:var(--text3);background:var(--bg2);padding:3px 8px;border-radius:4px;border:1px solid var(--border);">${t}</span>`).join('')}
    </div>
    <div class="job-footer">
      <div class="job-posted"><i class="fa-regular fa-clock"></i> ${job.posted}</div>
      <div class="job-actions">
        <button class="btn btn-save btn-sm" onclick="toggleSave(${job.id},this)">
          <i class="fa-${isSaved ? 'solid' : 'regular'} fa-bookmark" style="color:${isSaved ? 'var(--accent)' : 'inherit'}"></i>
        </button>
        ${isApplied
          ? `<span class="applied-badge"><i class="fa-solid fa-check"></i> Applied</span>`
          : `<button class="btn btn-apply btn-sm" onclick="openApply(${job.id})"><i class="fa-solid fa-paper-plane"></i> Apply Now</button>`
        }
      </div>
    </div>
  </div>`;
}

function renderJobs() {
  const container = document.getElementById('jobsList');
  container.innerHTML = jobs.map(job => `<div>${renderJobCard(job)}</div>`).join('');
}

// ======================== FEED TABS (FIXED) ========================
function setFeedTab(el, type) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  const container = document.getElementById('feedCards');
  container.innerHTML = '';

  if (type === 'all') {
    renderFeed(); // re-render full mixed feed
    return;
  }

  if (type === 'jobs') {
    const jobPosts = feedPosts.filter(p => p.type === 'jobs');
    if (!jobPosts.length) {
      container.innerHTML = renderEmptyState('fa-briefcase', 'No Job Updates', 'No job-related posts in your feed right now. Check back soon!');
      return;
    }
    jobPosts.forEach(post => {
      const div = document.createElement('div');
      div.innerHTML = renderPostCard(post);
      container.appendChild(div);
    });
    // Also show actual job cards
    jobs.slice(0,3).forEach(job => {
      const div = document.createElement('div');
      div.innerHTML = renderJobCard(job);
      container.appendChild(div);
    });
    return;
  }

  if (type === 'connections') {
    const connPosts = feedPosts.filter(p => p.type === 'connections');
    if (!connPosts.length) {
      container.innerHTML = renderEmptyState('fa-people-group', 'Nothing from Connections', 'Your connections have not posted recently.');
      return;
    }
    connPosts.forEach(post => {
      const div = document.createElement('div');
      div.innerHTML = renderPostCard(post);
      container.appendChild(div);
    });
  }
}

function renderEmptyState(icon, title, desc) {
  return `
  <div style="background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:52px;text-align:center;box-shadow:var(--shadow);">
    <i class="fa-solid ${icon}" style="font-size:2.8rem;color:var(--text3);margin-bottom:16px;display:block;"></i>
    <div style="font-family:var(--font-display);font-size:1.1rem;font-weight:700;color:var(--text);margin-bottom:8px;">${title}</div>
    <div style="font-size:0.88rem;color:var(--text2);">${desc}</div>
  </div>`;
}

// ======================== NETWORK ========================
function renderNetwork() {
  const grid = document.getElementById('networkGrid');
  grid.innerHTML = people.map(p => `
  <div style="background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:24px;text-align:center;transition:var(--transition);cursor:pointer;box-shadow:var(--shadow);"
       onmouseenter="this.style.borderColor='var(--border2)';this.style.transform='translateY(-4px)';this.style.boxShadow='var(--glow)'"
       onmouseleave="this.style.borderColor='var(--border)';this.style.transform='translateY(0)';this.style.boxShadow='var(--shadow)'">
    <img src="${p.avatar}" style="width:72px;height:72px;border-radius:50%;border:3px solid var(--accent);margin-bottom:12px;object-fit:cover;" alt="${p.name}">
    <div style="font-weight:700;font-size:0.95rem;margin-bottom:4px;color:var(--text);">${p.name}</div>
    <div style="font-size:0.78rem;color:var(--text2);margin-bottom:8px;">${p.role}</div>
    <div style="font-size:0.72rem;color:var(--text3);margin-bottom:16px;"><i class="fa-solid fa-people-group"></i> ${p.mutual} mutual connections</div>
    <button class="btn btn-outline btn-sm" style="width:100%;" onclick="connect(this)"><i class="fa-solid fa-user-plus"></i> Connect</button>
  </div>`).join('');
  renderSidebar();
}

function connect(btn) {
  btn.innerHTML = '<i class="fa-solid fa-check"></i> Pending';
  btn.style.color = 'var(--green)'; btn.style.borderColor = 'var(--green)';
  showToast('Connection request sent!', 'success');
}

// ======================== SIDEBAR ========================
function renderSidebar() {
  const sugg = document.getElementById('suggestionsList');
  sugg.innerHTML = people.slice(0,4).map(p => `
  <div class="person-item">
    <div class="person-avatar"><img src="${p.avatar}" alt="${p.name}"></div>
    <div class="person-info"><div class="person-name">${p.name}</div><div class="person-role">${p.role}</div></div>
    <button class="btn-connect" onclick="showToast('Request sent!','success');this.textContent='Sent'">+</button>
  </div>`).join('');

  const companies = document.getElementById('companiesList');
  companies.innerHTML = [
    { name: 'Google',    roles: '14 open roles', logo: '🎨' },
    { name: 'Microsoft', roles: '22 open roles', logo: '🖥️' },
    { name: 'Swiggy',    roles: '8 open roles',  logo: '🍕' },
    { name: 'Razorpay',  roles: '11 open roles', logo: '💳' },
  ].map(c => `
  <div class="person-item" style="cursor:pointer;" onclick="showPage('jobs')">
    <div class="person-avatar" style="border-radius:10px;font-size:1.2rem;">${c.logo}</div>
    <div class="person-info"><div class="person-name">${c.name}</div><div class="person-role" style="color:var(--green);">${c.roles}</div></div>
    <i class="fa-solid fa-chevron-right" style="color:var(--text3);font-size:0.8rem;"></i>
  </div>`).join('');
}

// ======================== NOTIFICATIONS ========================
function renderNotifications() {
  const list = document.getElementById('notifList');
  list.innerHTML = notifications.map(n => `
  <div class="notification-item">
    <div class="notif-icon" style="background:${n.bg};color:${n.color};"><i class="fa-solid ${n.icon}"></i></div>
    <div class="notif-content">
      <div class="title">${n.title}</div>
      <div class="desc">${n.desc}</div>
      <div class="time"><i class="fa-regular fa-clock"></i> ${n.time}</div>
    </div>
    ${n.unread ? '<div class="notif-dot"></div>' : ''}
  </div>`).join('');
}

// ======================== PROFILE PAGE ========================
function renderProfile() {
  const p = state.profile;
  const container = document.getElementById('profilePage');
  container.innerHTML = `
  <div class="profile-hero">
    <div class="profile-hero-cover"><div class="cover-overlay"></div></div>
    <div class="profile-hero-body">
      <div style="display:flex;align-items:flex-end;gap:16px;">
        <div class="profile-hero-avatar">
          <img src="https://i.pravatar.cc/150?img=47" alt="Sahithya" id="profileImg">
        </div>
        <div style="margin-bottom:8px;">
          <input type="file" accept="image/*" id="profilePicInput" style="display:none;" onchange="updateProfilePic(this)">
          <button class="btn btn-save btn-sm" onclick="document.getElementById('profilePicInput').click()"><i class="fa-solid fa-camera"></i> Change Photo</button>
        </div>
      </div>
      <div class="profile-hero-info">
        <div>
          <div class="profile-hero-name">${p.name}</div>
          <div class="profile-hero-title">${p.headline}</div>
          <div class="profile-hero-location"><i class="fa-solid fa-location-dot"></i>${p.location}</div>
          <div style="margin-top:10px;font-size:0.85rem;color:var(--text2);">
            <span style="color:var(--accent);font-weight:600;">842 connections</span> &nbsp;·&nbsp; Open to work
          </div>
        </div>
        <div class="profile-role-badge role-${state.currentRole}" style="margin-top:16px;">
          <i class="fa-solid fa-shield"></i> ${state.currentRole.charAt(0).toUpperCase()+state.currentRole.slice(1)}
        </div>
      </div>
      <div class="profile-hero-actions">
        <button class="btn btn-apply"><i class="fa-solid fa-user-plus"></i> Connect</button>
        <button class="btn btn-save" onclick="openModal('postModal')"><i class="fa-solid fa-comment"></i> Message</button>
        <button class="btn btn-outline" onclick="openModal('resumeModal')"><i class="fa-solid fa-file-arrow-up"></i> Resume</button>
        <button class="btn btn-save"><i class="fa-solid fa-ellipsis"></i></button>
      </div>
    </div>
  </div>

  <div class="profile-section">
    <h3>About <button class="edit-btn" onclick="openEditAbout()"><i class="fa-solid fa-pen"></i></button></h3>
    <p style="font-size:0.9rem;color:var(--text2);line-height:1.7;">${p.about}</p>
  </div>

  <div class="profile-section">
    <h3>Skills <button class="edit-btn" onclick="openEditAbout()"><i class="fa-solid fa-pen"></i></button></h3>
    <div class="skills-grid">
      ${p.skills.map(s => `<span class="skill-tag"><i class="fa-solid fa-check" style="color:var(--accent);font-size:0.7rem;"></i>${s}</span>`).join('')}
    </div>
  </div>

  <div class="profile-section">
    <h3>Contact Information <button class="edit-btn" onclick="openEditContact()"><i class="fa-solid fa-pen"></i></button></h3>
    <div class="contact-grid">
      <div class="contact-item"><div class="contact-icon"><i class="fa-solid fa-phone"></i></div><div class="contact-detail"><div class="label">Phone</div><div class="value">${p.phone}</div></div></div>
      <div class="contact-item"><div class="contact-icon"><i class="fa-solid fa-envelope"></i></div><div class="contact-detail"><div class="label">Email</div><div class="value">${p.email}</div></div></div>
      <div class="contact-item"><div class="contact-icon"><i class="fa-solid fa-globe"></i></div><div class="contact-detail"><div class="label">Website</div><div class="value">${p.website}</div></div></div>
      <div class="contact-item"><div class="contact-icon"><i class="fa-brands fa-linkedin"></i></div><div class="contact-detail"><div class="label">LinkedIn</div><div class="value">${p.linkedin}</div></div></div>
      <div class="contact-item" style="grid-column:1/-1;"><div class="contact-icon"><i class="fa-solid fa-location-dot"></i></div><div class="contact-detail"><div class="label">Location</div><div class="value">${p.location}</div></div></div>
    </div>
  </div>

  <div class="profile-section">
    <h3>Experience <button class="edit-btn"><i class="fa-solid fa-plus"></i></button></h3>
    <div class="exp-item"><div class="exp-logo">🎨</div><div><div class="exp-role">Senior UX Designer</div><div class="exp-company">Google · Full-time</div><div class="exp-duration">Jan 2022 – Present · 3 yrs 4 mos · Hyderabad</div><div class="exp-desc">Leading design for Google Maps India, overseeing a team of 4 designers. Launched the multilingual navigation feature used by 40M+ users.</div></div></div>
    <div class="exp-item"><div class="exp-logo">🛍️</div><div><div class="exp-role">Product Designer</div><div class="exp-company">Flipkart · Full-time</div><div class="exp-duration">Jun 2019 – Dec 2021 · 2 yrs 7 mos · Bangalore</div><div class="exp-desc">Redesigned the checkout flow resulting in 18% increase in conversion. Built and maintained the Flipkart Design System.</div></div></div>
    <div class="exp-item"><div class="exp-logo">💡</div><div><div class="exp-role">UI/UX Designer</div><div class="exp-company">StartupXYZ · Full-time</div><div class="exp-duration">Mar 2018 – May 2019 · 1 yr 3 mos · Hyderabad</div><div class="exp-desc">Designed mobile app from scratch; launched on iOS and Android with 50K+ downloads in first month.</div></div></div>
  </div>

  <div class="profile-section">
    <h3>Education <button class="edit-btn"><i class="fa-solid fa-plus"></i></button></h3>
    <div class="exp-item"><div class="exp-logo">🎓</div><div><div class="exp-role">B.Tech in Computer Science</div><div class="exp-company">JNTU Hyderabad</div><div class="exp-duration">2014 – 2018 · Grade: 8.7 CGPA</div><div class="exp-desc">Specialized in Human-Computer Interaction. Final year project: AI-powered accessibility tool.</div></div></div>
  </div>`;
}

// ======================== SETTINGS PAGE (FIXED – working tabs) ========================
const settingsPanels = {
  Account: () => `
    <h2>Account Settings</h2>
    <p>Manage your account information and preferences.</p>
    <div class="form-row">
      <div class="form-group"><label>First Name</label><input type="text" value="Sahithya"></div>
      <div class="form-group"><label>Last Name</label><input type="text" value="Thota"></div>
    </div>
    <div class="form-group"><label>Email Address</label><input type="email" value="sahithya@prolinks.io"></div>
    <div class="form-group"><label>Username</label><input type="text" value="sahithyathota"></div>
    <div class="form-group"><label>Professional Headline</label><input type="text" value="Senior UX Designer | Product Thinker | Design Systems"></div>
    <div class="form-group"><label>Current Role</label>
      <select onchange="changeRole(this.value)">
        <option value="user" ${state.currentRole==='user'?'selected':''}>User (Job Seeker)</option>
        <option value="recruiter" ${state.currentRole==='recruiter'?'selected':''}>Recruiter</option>
        <option value="admin" ${state.currentRole==='admin'?'selected':''}>Admin</option>
      </select>
    </div>
    <hr class="settings-divider">
    <div style="display:flex;gap:12px;">
      <button class="btn btn-apply" onclick="showToast('Settings saved!','success')"><i class="fa-solid fa-floppy-disk"></i> Save Changes</button>
      <button class="btn btn-save">Reset</button>
    </div>`,

  Notifications: () => `
    <h2>Notification Preferences</h2>
    <p>Control what alerts you receive from ProLinks.</p>
    ${[
      { label:'Job Recommendations', desc:'Get notified about matching job openings', on:true },
      { label:'Connection Requests',  desc:'When someone sends you a connection request', on:true },
      { label:'Profile Views',        desc:'Know when recruiters view your profile', on:true },
      { label:'Message Alerts',       desc:'New messages from your connections', on:false },
      { label:'Weekly Digest',        desc:'Summary of your network activity every Monday', on:true },
      { label:'Event Reminders',      desc:'Reminders for upcoming events you RSVP\'d to', on:true },
      { label:'Post Engagement',      desc:'Likes and comments on your posts', on:false },
    ].map(t => `
    <div class="toggle-item">
      <div><div class="toggle-label">${t.label}</div><div class="toggle-desc">${t.desc}</div></div>
      <div class="toggle ${t.on?'on':''}" onclick="this.classList.toggle('on');showToast('Preference updated','info')"></div>
    </div>`).join('')}`,

  Privacy: () => `
    <h2>Privacy Settings</h2>
    <p>Control who can see your profile and activity.</p>
    <div class="form-group"><label>Profile Visibility</label>
      <select style="background:var(--bg2);border:1px solid var(--border);color:var(--text);">
        <option>Public – Anyone on ProLinks</option>
        <option>Connections Only</option>
        <option>Private</option>
      </select>
    </div>
    <div class="form-group"><label>Who can send you connection requests?</label>
      <select style="background:var(--bg2);border:1px solid var(--border);color:var(--text);">
        <option>Everyone</option>
        <option>Connections of Connections</option>
        <option>Nobody</option>
      </select>
    </div>
    ${[
      { label:'Show online status',        desc:'Let connections see when you are active', on:true },
      { label:'Show profile views',        desc:'Allow others to see you viewed their profile', on:false },
      { label:'Appear in search results',  desc:'Let recruiters find you via search', on:true },
      { label:'Share activity with network', desc:'Show your likes and comments to connections', on:true },
    ].map(t => `
    <div class="toggle-item">
      <div><div class="toggle-label">${t.label}</div><div class="toggle-desc">${t.desc}</div></div>
      <div class="toggle ${t.on?'on':''}" onclick="this.classList.toggle('on');showToast('Privacy setting updated','info')"></div>
    </div>`).join('')}
    <hr class="settings-divider">
    <button class="btn btn-apply" onclick="showToast('Privacy settings saved!','success')"><i class="fa-solid fa-floppy-disk"></i> Save Changes</button>`,

  Visibility: () => `
    <h2>Profile Visibility</h2>
    <p>Manage how your profile appears to others.</p>
    ${[
      { label:'Open to Work',          desc:'Show recruiters you are actively looking', on:true },
      { label:'Hiring Badge',          desc:'Display that your company is hiring', on:false },
      { label:'Show Education',        desc:'Display your education on your profile', on:true },
      { label:'Show Experience',       desc:'Display your work experience publicly', on:true },
      { label:'Show Skills',           desc:'Let others see your skill endorsements', on:true },
      { label:'Show Certifications',   desc:'Display your certifications and courses', on:false },
    ].map(t => `
    <div class="toggle-item">
      <div><div class="toggle-label">${t.label}</div><div class="toggle-desc">${t.desc}</div></div>
      <div class="toggle ${t.on?'on':''}" onclick="this.classList.toggle('on');showToast('Visibility updated','info')"></div>
    </div>`).join('')}
    <hr class="settings-divider">
    <button class="btn btn-apply" onclick="showToast('Visibility saved!','success')"><i class="fa-solid fa-floppy-disk"></i> Save Changes</button>`,

  Security: () => `
    <h2>Security Settings</h2>
    <p>Keep your account safe and secure.</p>
    <div class="form-group"><label>Current Password</label><input type="password" placeholder="••••••••"></div>
    <div class="form-row">
      <div class="form-group"><label>New Password</label><input type="password" placeholder="••••••••"></div>
      <div class="form-group"><label>Confirm Password</label><input type="password" placeholder="••••••••"></div>
    </div>
    <hr class="settings-divider">
    <h2 style="font-size:1rem;margin-bottom:6px;">Two-Factor Authentication</h2>
    <p style="margin-bottom:14px;">Add an extra layer of security to your account.</p>
    ${[
      { label:'SMS Authentication',   desc:'Receive a code via text message', on:false },
      { label:'Authenticator App',    desc:'Use Google Authenticator or Authy', on:true },
      { label:'Login Alerts',         desc:'Get notified of new sign-ins', on:true },
    ].map(t => `
    <div class="toggle-item">
      <div><div class="toggle-label">${t.label}</div><div class="toggle-desc">${t.desc}</div></div>
      <div class="toggle ${t.on?'on':''}" onclick="this.classList.toggle('on');showToast('Security setting updated','info')"></div>
    </div>`).join('')}
    <hr class="settings-divider">
    <button class="btn btn-apply" onclick="showToast('Password updated!','success')"><i class="fa-solid fa-lock"></i> Update Password</button>`,

  Appearance: () => `
    <h2>Appearance</h2>
    <p>Customise how ProLinks looks for you.</p>
    <div class="form-group"><label>Theme</label>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:4px;">
        <div onclick="showToast('Light theme active!','info')" style="padding:16px;border:2px solid var(--accent);border-radius:var(--radius3);cursor:pointer;background:#fff;text-align:center;">
          <i class="fa-solid fa-sun" style="font-size:1.4rem;color:#f59e0b;"></i>
          <div style="margin-top:6px;font-weight:600;font-size:0.85rem;color:#0f172a;">Light</div>
          <div style="font-size:0.7rem;color:#64748b;">Currently active</div>
        </div>
        <div onclick="showToast('Dark theme coming soon!','info')" style="padding:16px;border:1px solid var(--border);border-radius:var(--radius3);cursor:pointer;background:#1e293b;text-align:center;">
          <i class="fa-solid fa-moon" style="font-size:1.4rem;color:#a78bfa;"></i>
          <div style="margin-top:6px;font-weight:600;font-size:0.85rem;color:#e2e8f0;">Dark</div>
          <div style="font-size:0.7rem;color:#94a3b8;">Coming soon</div>
        </div>
      </div>
    </div>
    <div class="form-group"><label>Font Size</label>
      <select style="background:var(--bg2);border:1px solid var(--border);color:var(--text);">
        <option>Small</option><option selected>Medium (default)</option><option>Large</option>
      </select>
    </div>
    <div class="form-group"><label>Language</label>
      <select style="background:var(--bg2);border:1px solid var(--border);color:var(--text);">
        <option>English</option><option>Hindi</option><option>Telugu</option><option>Tamil</option>
      </select>
    </div>
    <hr class="settings-divider">
    <button class="btn btn-apply" onclick="showToast('Appearance saved!','success')"><i class="fa-solid fa-floppy-disk"></i> Save Changes</button>`,

  Billing: () => `
    <h2>Billing & Subscription</h2>
    <p>Manage your plan and payment methods.</p>
    <div style="background:linear-gradient(135deg,rgba(0,85,204,0.07),rgba(108,63,197,0.07));border:1px solid rgba(0,85,204,0.2);border-radius:var(--radius2);padding:20px;margin-bottom:20px;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div style="font-family:var(--font-display);font-size:1.1rem;font-weight:700;color:var(--text);">Free Plan</div>
          <div style="font-size:0.85rem;color:var(--text2);margin-top:4px;">Basic features · 10 applications/month</div>
        </div>
        <button class="btn btn-apply" onclick="showToast('Upgrade coming soon!','info')">Upgrade to Pro</button>
      </div>
    </div>
    <div style="background:var(--card);border:1px solid var(--border);border-radius:var(--radius2);padding:20px;margin-bottom:16px;">
      <div style="font-weight:700;margin-bottom:12px;color:var(--text);">Pro Plan – ₹499/month</div>
      ${['Unlimited job applications','AI-powered job matching','See who viewed your profile','Priority support','Advanced analytics'].map(f=>`
      <div style="display:flex;align-items:center;gap:8px;padding:6px 0;font-size:0.88rem;color:var(--text2);">
        <i class="fa-solid fa-check" style="color:var(--green);"></i> ${f}
      </div>`).join('')}
      <button class="btn btn-apply" style="margin-top:14px;width:100%;" onclick="showToast('Redirecting to payment…','info')">Start 7-Day Free Trial</button>
    </div>`,

  'Delete Account': () => `
    <h2 style="color:var(--red);">Delete Account</h2>
    <p>Permanently delete your ProLinks account and all associated data.</p>
    <div style="background:rgba(220,38,38,0.06);border:1px solid rgba(220,38,38,0.2);border-radius:var(--radius2);padding:20px;margin-bottom:20px;">
      <div style="font-weight:700;color:var(--red);margin-bottom:8px;"><i class="fa-solid fa-triangle-exclamation"></i> Warning</div>
      <div style="font-size:0.88rem;color:var(--text2);line-height:1.6;">This action is <strong>permanent and irreversible</strong>. All your profile data, job applications, messages, and connections will be deleted immediately.</div>
    </div>
    <div class="form-group"><label>Type "DELETE" to confirm</label><input type="text" placeholder='Type DELETE here'></div>
    <div class="form-group"><label>Reason for leaving</label>
      <select style="background:var(--bg2);border:1px solid var(--border);color:var(--text);">
        <option>Found a job!</option><option>Too many emails</option><option>Privacy concerns</option><option>Switching platforms</option><option>Other</option>
      </select>
    </div>
    <button class="btn btn-danger" style="padding:10px 24px;" onclick="showToast('Account deletion requires email confirmation.','error')"><i class="fa-solid fa-trash"></i> Delete My Account</button>`
};

function renderSettings() {
  const container = document.getElementById('settingsPage');
  container.innerHTML = `
  <h2 style="font-family:var(--font-display);font-size:1.4rem;font-weight:700;margin-bottom:20px;"><span class="gradient-text">Settings</span></h2>
  <div class="settings-layout">
    <nav class="settings-nav" id="settingsNavEl">
      ${Object.keys(settingsPanels).map((label, i) => {
        const icons = ['fa-user','fa-bell','fa-lock','fa-eye','fa-shield','fa-palette','fa-credit-card','fa-trash'];
        return `<div class="settings-nav-item ${i===0?'active':''}" onclick="switchSettingsPanel(this,'${label}')">
          <i class="fa-solid ${icons[i]}"></i> ${label}
        </div>`;
      }).join('')}
    </nav>
    <div class="settings-panel" id="settingsPanelContent">
      ${settingsPanels['Account']()}
    </div>
  </div>`;
}

function switchSettingsPanel(el, label) {
  document.querySelectorAll('.settings-nav-item').forEach(i => i.classList.remove('active'));
  el.classList.add('active');
  const panel = document.getElementById('settingsPanelContent');
  panel.style.opacity = '0';
  panel.style.transform = 'translateY(8px)';
  setTimeout(() => {
    panel.innerHTML = settingsPanels[label]();
    panel.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    panel.style.opacity = '1';
    panel.style.transform = 'translateY(0)';
  }, 150);
}

function setSettingsTab(el) {
  document.querySelectorAll('.settings-nav-item').forEach(i => i.classList.remove('active'));
  el.classList.add('active');
}

function changeRole(role) {
  state.currentRole = role;
  updateRoleUI();
  showToast(`Role changed to ${role}`, 'success');
  renderProfile();
}

// ======================== ADMIN PAGE ========================
function renderAdmin() {
  const container = document.getElementById('adminPage');
  container.innerHTML = `
  <h2 style="font-family:var(--font-display);font-size:1.4rem;font-weight:700;margin-bottom:20px;"><span class="gradient-text">Admin Dashboard</span></h2>
  <div class="stats-grid">
    <div class="stat-card"><div class="stat-icon">👥</div><div class="stat-value">12,482</div><div class="stat-label">Total Users</div><div class="stat-change">↑ 8.2% this week</div></div>
    <div class="stat-card"><div class="stat-icon">💼</div><div class="stat-value">3,891</div><div class="stat-label">Active Jobs</div><div class="stat-change">↑ 12.4% this week</div></div>
    <div class="stat-card"><div class="stat-icon">📋</div><div class="stat-value">28,450</div><div class="stat-label">Applications</div><div class="stat-change">↑ 5.1% this week</div></div>
    <div class="stat-card"><div class="stat-icon">🏢</div><div class="stat-value">847</div><div class="stat-label">Companies</div><div class="stat-change">↑ 3.8% this week</div></div>
  </div>
  <div class="profile-section">
    <h3>Job Management</h3>
    <div style="overflow-x:auto;">
    <table class="manage-table">
      <thead><tr><th>Job Title</th><th>Company</th><th>Location</th><th>Applicants</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${jobs.map(j=>`<tr>
          <td><strong style="color:var(--text);">${j.title}</strong></td>
          <td>${j.company}</td><td>${j.location}</td>
          <td><span style="color:var(--accent);font-weight:600;">${j.applicants}</span></td>
          <td><span style="background:rgba(5,150,105,0.10);color:var(--green);padding:3px 10px;border-radius:20px;font-size:0.75rem;font-weight:700;border:1px solid rgba(5,150,105,0.2);">Active</span></td>
          <td style="display:flex;gap:6px;">
            <button class="btn btn-outline btn-sm" onclick="showToast('Job edited','info')"><i class="fa-solid fa-pen"></i></button>
            <button class="btn btn-danger btn-sm" onclick="showToast('Job removed','error')"><i class="fa-solid fa-trash"></i></button>
          </td>
        </tr>`).join('')}
      </tbody>
    </table>
    </div>
  </div>
  <div class="profile-section">
    <h3>User Management</h3>
    <div style="overflow-x:auto;">
    <table class="manage-table">
      <thead><tr><th>User</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr></thead>
      <tbody>
        ${people.map(p=>`<tr>
          <td style="display:flex;align-items:center;gap:8px;"><img src="${p.avatar}" style="width:32px;height:32px;border-radius:50%;object-fit:cover;" alt=""> <span style="color:var(--text);font-weight:600;">${p.name}</span></td>
          <td>${p.name.toLowerCase().replace(' ','.')}@email.com</td>
          <td><span style="background:rgba(0,85,204,0.08);color:var(--accent);padding:2px 8px;border-radius:10px;font-size:0.75rem;border:1px solid rgba(0,85,204,0.18);">User</span></td>
          <td>2024</td>
          <td><button class="btn btn-danger btn-sm" onclick="showToast('User suspended','error')"><i class="fa-solid fa-ban"></i></button></td>
        </tr>`).join('')}
      </tbody>
    </table>
    </div>
  </div>`;
}

// ======================== PAGE NAVIGATION ========================
const pages = ['feed','jobs','network','messages','notifications','profile','settings','admin'];

function showPage(page) {
  pages.forEach(p => {
    const el  = document.getElementById(p+'Page');
    const nav = document.getElementById('nav-'+p);
    if (el)  el.style.display = 'none';
    if (nav) nav.classList.remove('active');
  });
  const target = document.getElementById(page+'Page');
  if (target) {
    target.style.display = page === 'messages' ? 'flex' : 'block';
    target.style.animation = 'fadeInUp 0.35s ease';
  }
  const navEl = document.getElementById('nav-'+page);
  if (navEl) navEl.classList.add('active');
  state.currentPage = page;
  closeDropdown();
  if (page === 'profile') renderProfile();
}

// ======================== DROPDOWN ========================
function toggleDropdown() { document.getElementById('profileDropdown').classList.toggle('show'); }
function closeDropdown()  { document.getElementById('profileDropdown').classList.remove('show'); }
document.addEventListener('click', e => {
  if (!document.getElementById('profileWrap').contains(e.target)) closeDropdown();
});

// ======================== MODALS ========================
function openModal(id)  { document.getElementById(id).classList.add('active'); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }

document.querySelectorAll('.modal-overlay').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m) m.classList.remove('active'); });
});

// ======================== APPLY JOB ========================
function openApply(jobId) {
  state.currentJob = jobId; state.applyStep = 0;
  const job = jobs.find(j => j.id === jobId);
  document.getElementById('applyJobTitle').textContent = job.title + ' at ' + job.company;
  updateApplyStep();
  openModal('applyModal');
}

function updateApplyStep() {
  const steps = document.querySelectorAll('#applySteps .step-dot');
  steps.forEach((s,i) => s.classList.toggle('active', i <= state.applyStep));
  document.getElementById('applyStep1').style.display = state.applyStep===0?'block':'none';
  document.getElementById('applyStep2').style.display = state.applyStep===1?'block':'none';
  document.getElementById('applyStep3').style.display = state.applyStep===2?'block':'none';
  document.getElementById('applyBackBtn').style.display = state.applyStep>0?'block':'none';
  document.getElementById('applyNextBtn').textContent = state.applyStep===2?'🚀 Submit Application':'Next Step →';
}

function applyStep(dir) {
  if (state.applyStep + dir > 2) {
    closeModal('applyModal');
    state.appliedJobs.add(state.currentJob);
    showToast('Application submitted! 🎉', 'success');
    renderFeed(); renderJobs();
    return;
  }
  state.applyStep = Math.max(0, state.applyStep + dir);
  updateApplyStep();
}

// ======================== SAVE ========================
function toggleSave(jobId, btn) {
  if (state.savedJobs.has(jobId)) {
    state.savedJobs.delete(jobId);
    btn.innerHTML = '<i class="fa-regular fa-bookmark"></i>';
    showToast('Job removed from saved', 'info');
  } else {
    state.savedJobs.add(jobId);
    btn.innerHTML = '<i class="fa-solid fa-bookmark" style="color:var(--accent);"></i>';
    showToast('Job saved!', 'success');
  }
}

function submitJob()  { closeModal('postJobModal'); showToast('Job posted successfully!', 'success'); }
function submitPost() { closeModal('postModal');    showToast('Post published!', 'success'); }

// ======================== PROFILE EDITING ========================
function openEditContact() {
  const p = state.profile;
  document.getElementById('editPhone').value    = p.phone;
  document.getElementById('editEmail').value    = p.email;
  document.getElementById('editWebsite').value  = p.website;
  document.getElementById('editLinkedin').value = p.linkedin;
  document.getElementById('editLocation').value = p.location;
  openModal('editContactModal');
}

function saveContact() {
  state.profile.phone    = document.getElementById('editPhone').value;
  state.profile.email    = document.getElementById('editEmail').value;
  state.profile.website  = document.getElementById('editWebsite').value;
  state.profile.linkedin = document.getElementById('editLinkedin').value;
  state.profile.location = document.getElementById('editLocation').value;
  closeModal('editContactModal');
  renderProfile();
  showToast('Contact info updated!', 'success');
}

function openEditAbout() {
  document.getElementById('editAbout').value    = state.profile.about;
  document.getElementById('editHeadline').value = state.profile.headline;
  document.getElementById('editSkills').value   = state.profile.skills.join(', ');
  openModal('editAboutModal');
}

function saveAbout() {
  state.profile.about    = document.getElementById('editAbout').value;
  state.profile.headline = document.getElementById('editHeadline').value;
  state.profile.skills   = document.getElementById('editSkills').value.split(',').map(s=>s.trim()).filter(Boolean);
  closeModal('editAboutModal');
  renderProfile();
  showToast('Profile updated!', 'success');
}

function updateProfilePic(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    document.getElementById('profileImg').src = e.target.result;
    document.querySelector('.profile-avatar-wrap img').src = e.target.result;
    document.querySelector('.avatar-btn img').src = e.target.result;
    showToast('Profile photo updated!', 'success');
  };
  reader.readAsDataURL(file);
}

// ======================== RESUME UPLOAD ========================
function handleFileUpload(input) {
  const file = input.files[0]; if (!file) return;
  const el = document.getElementById('uploadedFile');
  document.getElementById('uploadedFileName').textContent = file.name;
  document.getElementById('uploadedFileSize').textContent = (file.size/1024/1024).toFixed(1) + ' MB';
  el.style.display = 'flex';
}
function saveResume() { closeModal('resumeModal'); showToast('Resume uploaded!', 'success'); }

// ======================== FILTER / SEARCH ========================
function filterJobs()    { showToast('Filters applied', 'info'); }
function handleSearch(q) { if (q.length > 2) showToast(`Searching for "${q}"…`, 'info'); }

// ======================== TOAST ========================
function showToast(msg, type = 'info') {
  const container = document.getElementById('toast');
  const icons  = { success:'fa-circle-check', info:'fa-circle-info', error:'fa-circle-exclamation' };
  const colors = { success:'var(--green)',    info:'var(--accent)',   error:'var(--red)' };
  const div = document.createElement('div');
  div.className = `toast-item ${type}`;
  div.innerHTML = `<i class="fa-solid ${icons[type]}" style="color:${colors[type]};font-size:1rem;"></i> ${msg}`;
  container.appendChild(div);
  setTimeout(() => div.classList.add('show'), 10);
  setTimeout(() => { div.classList.remove('show'); setTimeout(() => div.remove(), 400); }, 3200);
}
