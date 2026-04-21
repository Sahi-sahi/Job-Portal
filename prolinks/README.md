# 💼 ProLinks – Job Portal

A responsive, feature-rich **Job Portal Web Application** built with pure **HTML, CSS, and JavaScript**. ProLinks simulates a professional networking and job hunting platform — inspired by LinkedIn — with role-based access, animated UI, and full CRUD interactions.

---

## 📁 Project Structure

```
prolinks/
├── index.html      ← Main app (all pages in one file)
├── style.css       ← All styles, themes, animations
└── app.js          ← All logic, state, data, rendering
```

> ⚡ No frameworks. No build tools. No backend. Just open `index.html` in a browser!

---

## 🛠️ Tech Stack

| Technology    | Usage                                      |
|---------------|--------------------------------------------|
| HTML5         | Page structure, modals, multi-page layout  |
| CSS3          | Animations, glassmorphism, responsive grid |
| JavaScript    | State management, DOM rendering, logic     |
| Font Awesome  | Icons throughout the UI (via CDN)          |
| Pravatar API  | Placeholder avatar images                  |

---

## ✨ Features

### 🔐 Authentication
- Login page with animated particle canvas background
- Role selector — **User**, **Recruiter**, **Admin**
- Smooth fade-in/out transitions on login and logout

### 🏠 Feed Page
- Mixed feed of **job cards** and **social posts**
- **Feed tabs** — All, Jobs, Connections
- Like / Unlike posts with live counter toggle
- Follow, Share, Save, and Comment actions
- Post composer with **Photo**, **Video**, and **Event** modals

### 💼 Jobs Page
- 6 real-world style job listings with company, salary, tags, and applicants
- **Apply Now** — 3-step application wizard (Resume → Details → Review)
- **Save Job** — bookmark toggle with visual feedback
- Filter and search bar with toast notifications

### 🌐 Network Page
- People you may know grid with mutual connections count
- One-click **Connect** with pending state feedback
- Company suggestions panel in sidebar

### 🔔 Notifications Page
- Colour-coded notification list with unread dot indicators
- Categories: connection, job match, profile view, like, comment, application

### 👤 Profile Page
- Hero banner with avatar, name, headline, and location
- Inline edit for **About**, **Skills**, **Contact Info**
- **Change Profile Photo** — live preview via FileReader API
- Experience and Education timeline
- Resume upload modal

### ⚙️ Settings Page
- 8 fully functional settings panels with smooth tab transitions:
  `Account` · `Notifications` · `Privacy` · `Visibility` · `Security` · `Appearance` · `Billing` · `Delete Account`
- Toggle switches for all preferences
- **Change Role** live-updates the entire app UI

### 🛡️ Admin Dashboard
- Stats cards: Total Users, Active Jobs, Applications, Companies
- **Job Management** table — edit and delete jobs
- **User Management** table — suspend users

---

## 🚀 How to Run

### Option 1 — Direct Open (Easiest)
1. Download or clone the project
2. Double-click `index.html`

```bash
git clone https://github.com/your-username/prolinks.git
cd prolinks
```

### Option 2 — VS Code Live Server (Recommended)
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**
3. Opens at: `http://127.0.0.1:5500`

---

## 🔑 Login & Roles

Use any email and password to log in (no real auth — frontend only).

| Role      | Access                                                          |
|-----------|-----------------------------------------------------------------|
| User      | Feed, Jobs, Network, Messages, Notifications, Profile, Settings |
| Recruiter | Same as User + Job Posting modal                                |
| Admin     | All pages + Admin Dashboard with user & job management          |

> 💡 Switch roles anytime inside **Settings → Account → Current Role**

---

## 📄 Pages Overview

| Page          | Description                                         |
|---------------|-----------------------------------------------------|
| Feed          | Social posts + job cards with like/share/save       |
| Jobs          | Browse & apply to job listings                      |
| Network       | Discover people and companies to connect with       |
| Messages      | Chat interface (UI only)                            |
| Notifications | Activity alerts with unread indicators              |
| Profile       | Editable personal profile with experience & skills  |
| Settings      | Full preferences panel with 8 sections              |
| Admin         | Dashboard with stats, job & user management tables  |

---

## 🗂️ App.js Highlights

| Module                  | Description                                      |
|-------------------------|--------------------------------------------------|
| `state`                 | Global state — role, page, applied/saved jobs    |
| `jobs[]`                | 6 job listings with full metadata                |
| `people[]`              | 6 suggested connections                          |
| `feedPosts[]`           | 5 social posts with type tags                    |
| `notifications[]`       | 7 notification objects                           |
| `initParticles()`       | Canvas particle animation on login screen        |
| `renderFeed()`          | Renders mixed job + post feed                    |
| `setFeedTab()`          | Filters feed by All / Jobs / Connections         |
| `openApply()`           | 3-step job application wizard                    |
| `renderSettings()`      | Dynamically renders all 8 settings panels        |
| `switchSettingsPanel()` | Smooth animated panel switching                  |
| `injectExtraModals()`   | Dynamically injects Photo, Video, Event modals   |
| `showToast()`           | Stacked toast notification system                |
| `changeRole()`          | Live role switch with full UI re-render          |

---

## 🎨 UI & Design

- **Glassmorphism** cards with backdrop blur
- **Gradient text** and accent colors throughout
- **Animated particles** on the login background canvas
- **Smooth page transitions** with `fadeInUp` keyframe animation
- **Hover effects** on all interactive elements
- **Responsive layout** — works on desktop and tablet

---

## 🐛 Common Issues

| Problem | Solution |
|---|---|
| Styles not loading | Make sure `style.css` is in the same folder as `index.html` |
| JS not working | Open browser console (F12 → Console) and check for errors |
| Icons not showing | Check your internet — Font Awesome loads via CDN |
| Avatars missing | Pravatar images require internet — check your connection |
| Blank page on open | Use VS Code Live Server instead of double-clicking the file |

---

## 🔮 Future Improvements

- [ ] Add Node.js / Flask backend for real authentication
- [ ] Connect to a database for persistent job and user data
- [ ] Real-time messaging with WebSockets
- [ ] Dark mode theme toggle
- [ ] Mobile responsive navigation drawer
- [ ] Job application email notifications

---

## 👤 Author

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)

---

## 📄 License

This project is open-source and free to use for educational purposes.
