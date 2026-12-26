"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import "./portfolio.css";

// ─────────────────────────── DATA ───────────────────────────
const PROFILE = {
  name: "Akhil Vinnakota",
  title: "Product Manager at Paytm · MBA Candidate · Solo Founder",
  location: "Bengaluru, India",
  email: "akhilvinnakota123@gmail.com",
  phone: "+91-8143363736",
  linkedin: "https://www.linkedin.com/in/akhilvinnakota60/",
  github: "https://github.com/akhilvinnakota123-sketch",
  bio: "Product Manager at Paytm driving flight booking, supplier onboarding, and post-booking experiences. MBA candidate, AI Product Developer, and Solo Founder who built and shipped Promptune, a Google-approved Chrome extension used by AI power users across India. Experienced in defining KPIs, tracking 40+ metrics, and building with a deep user-centric mindset.",
  avatar: "AV",
  photo: "/profile.jpeg",
};

const ACHIEVEMENTS = [
  {
    icon: "✈️",
    metric: "Paytm",
    label: "Product Manager",
    description:
      "Driving flight post-booking (cancellations, refunds, rescheduling), supply onboarding, and payment services across airline bookings at Paytm.",
    color: "#3b82f6",
  },
  {
    icon: "📊",
    metric: "40+",
    label: "KPIs Tracked",
    description:
      "Partnered with BI to standardize data pipelines tracking 40+ KPIs across cancellations, refunds, booking funnel, and post-booking processes.",
    color: "#60a5fa",
  },
  {
    icon: "🚀",
    metric: "40%+",
    label: "Engagement Boost",
    description:
      "Increased travel agent engagement at Amadeus by launching an AI productivity copilot, resulting in rapid user adoption.",
    color: "#93c5fd",
  },
  {
    icon: "🏆",
    metric: "Innovation Award",
    label: "Industry Recognition",
    description:
      "Won the Innovation Award at Amadeus for building a self-service XML validation platform for nested XSDs.",
    color: "#bfdbfe",
  },
];

const EXPERIENCE = [
  {
    role: "Product Manager",
    company: "Paytm",
    location: "Bengaluru, India",
    period: "Sep 2025 – Present",
    type: "Full-time",
    isCurrent: true,
    color: "#3b82f6",
    points: [
      "Driving product development for flight post-booking processes including cancellations, refunds, rescheduling, ancillaries, and customer support workflows to improve customer experience and operational efficiency.",
      "Driving supply-side initiatives, integrating multiple suppliers into the flight booking funnel and enabling seamless supply onboarding.",
      "Standardizing data pipelines, partnering with the BI team to track 40+ KPIs across cancellations, refunds, and post-booking processes.",
      "Working on domestic premium cabin offers and payment services across airline flight bookings to report conversions, transaction success, booking funnel, and revenue growth.",
    ],
  },
  {
    role: "AI Product Developer",
    company: "Amadeus",
    location: "Bengaluru, India",
    period: "Jul 2024 – Sep 2025",
    type: "Full-time",
    isCurrent: false,
    color: "#60a5fa",
    points: [
      "Led development of an AI copilot for travel agents, reducing resolution effort and increasing engagement by 40%.",
      "Defined product metrics and reliability guidelines for airline travel operations.",
      "Led end-to-end feature delivery from problem identification and requirements to rollout, adoption tracking, and impact assessment.",
      "Collaborated with engineering, product, and analytics teams to define performance metrics and track impact.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Amadeus",
    location: "Bengaluru, India",
    period: "Jan 2024 – Jul 2024",
    type: "Internship",
    isCurrent: false,
    color: "#93c5fd",
    points: [
      "Built a self-service XML validation platform for nested XSDs, improving team efficiency and winning the Innovation Award.",
      "Developed internal tooling using Java, Quarkus, Python, and MongoDB, optimizing QA reliability.",
      "Defined success metrics, functional requirements, and delivery plans with product teams.",
    ],
  },
];

const EDUCATION = [
  {
    degree: "MBA",
    institution: "Manipal Academy of Higher Education (MAHE)",
    period: "Feb 2025 – Apr 2027",
    gpa: "9.6 / 10",
    icon: "🎓",
    color: "#3b82f6",
  },
  {
    degree: "B.Tech (Honours)",
    institution: "Raghu Engineering College",
    period: "Jan 2020 – Apr 2024",
    gpa: "8.6 / 10",
    icon: "⚙️",
    color: "#60a5fa",
  },
];

const SKILLS = {
  "Product & Entrepreneurship": ["Chrome Extension Dev", "Solo Founding", "User Research", "PRD Writing", "Roadmapping", "A/B Thinking", "Go-to-Market", "Chrome Web Store", "Compliance & Policy"],
  "Programming Languages": ["Java", "Python", "C", "JavaScript", "SQL", "HTML"],
  "Frameworks": ["Spring Boot", "Quarkus", "Angular", "Next.js"],
  "Cloud & DevOps": ["Azure", "Docker", "Kubernetes", "Jenkins (CI/CD)"],
  "Databases & Integration": ["MongoDB", "SQL", "REST APIs", "JSON / XML / XSD", "Kafka"],
  "AI & Automation": ["GenAI", "NLP Chatbots", "RAG Pipelines", "Productivity Copilots", "Prompt Engineering"],
  "Tools": ["Git", "Postman", "JIRA", "Figma", "Excel Analytics"],
};

const SOFT_SKILLS = [
  "Product Thinking", "Analytical Reasoning", "Problem Solving",
  "Strategic Planning", "Leadership", "Collaboration",
  "Stakeholder Management", "Communication", "Data-Driven Decision Making",
];

const CERTIFICATIONS = [
  {
    name: "AWS Cloud Virtual Internship",
    issuer: "AICTE",
    icon: "☁️",
    logoUrl: "/logo-aicte.jpeg",
    logoBg: "#ffffff",
  },
  {
    name: "Introduction to Applied Business Analytics",
    issuer: "University of Illinois Urbana-Champaign",
    icon: "📈",
    logoUrl: "/logo-uiuc.svg",
    logoBg: "transparent",
  },
  {
    name: "Responsive Website Development",
    issuer: "University of London",
    icon: "🌐",
    logoUrl: "/logo-ulon.jpeg",
    logoBg: "#ffffff",
  },
  {
    name: "Java FullStack",
    issuer: "Wipro",
    icon: "💼",
    logoUrl: "/logo-wipro.png",
    logoBg: "#ffffff",
  },
  {
    name: "Python Programming",
    issuer: "University of Michigan",
    icon: "🐍",
    logoUrl: "/logo-umich.png",
    logoBg: "#00274c",
  },
  {
    // Kubernetes: SimpleIcons blue helm wheel
    name: "Kubernetes",
    issuer: "CNCF / Coursera",
    icon: "⚙️",
    logoUrl: "https://cdn.simpleicons.org/kubernetes/ffffff",
    logoBg: "#326ce5",
  },
  {
    // Coursera: SimpleIcons white C-mark on Coursera blue
    name: "Product Management Fundamentals",
    issuer: "Coursera",
    icon: "📋",
    logoUrl: "https://cdn.simpleicons.org/coursera/ffffff",
    logoBg: "#0056d2",
  },
  {
    name: "Advanced Computer Networks",
    issuer: "NPTEL",
    icon: "🔗",
    logoUrl: "/logo-nptel.png",
    logoBg: "#ffffff",
  },
  {
    // Coursera: same white C-mark on Coursera blue (different cert)
    name: "Business Analytics with Excel",
    issuer: "Coursera",
    icon: "📊",
    logoUrl: "https://cdn.simpleicons.org/coursera/ffffff",
    logoBg: "#0056d2",
  },
  {
    name: "Developer Virtual Experience",
    issuer: "Accenture",
    icon: "💡",
    logoUrl: "/logo-accenture.png",
    logoBg: "#ffffff",
  },
  {
    name: "Tools for Exploratory Data Analysis in Business",
    issuer: "University of Illinois Urbana-Champaign",
    icon: "🔍",
    logoUrl: "/logo-uiuc.svg",
    logoBg: "transparent",
  },
];

const LANGUAGES = [
  { name: "English", level: 100 },
  { name: "Telugu", level: 95 },
  { name: "Hindi", level: 90 },
  { name: "Spanish", level: 60 },
];

const CASE_STUDIES = [
  {
    id: "rapido-food-delivery",
    title: "Rapido Isn't Just Entering Food Delivery. It's Monetizing Idle Rider Capacity.",
    subtitle: "Product Strategy & Supply Economics Analysis",
    category: "Strategy & Supply",
    date: "Sep 2026",
    readTime: "5 min read",
    link: "https://www.linkedin.com/pulse/rapido-isnt-just-entering-food-delivery-its-idle-rider-vinnakota-u8ngc/",
    image: "/case-studies/rapido.jpg",
    icon: "🛵",
    coverGlow: "rgba(234, 179, 8, 0.15)",
    badgeColor: "#eab308",
    problem: "Rapido launched 'Ownly' food delivery to compete with Swiggy & Zomato.",
    pmInsight: "The core strategic asset isn't just food delivery—it's monetizing idle bike-taxi riders during off-peak commute hours (1–4 PM, 8–11 PM) to maximize rider hourly yield.",
    competencies: ["Supply Economics", "Platform Strategy", "Fleet Utilization", "Competitive Analysis"],
    keyMetrics: ["Rider Hourly Yield", "% Idle Fleet Capacity", "Order Fulfillment Cost"],
  },
  {
    id: "quick-commerce-replenishment",
    title: "The Feature Quick-Commerce Apps Don't Know They Need.",
    subtitle: "User Psychology & Retention UX Teardown",
    category: "Retention & UX",
    date: "Jun 2026",
    readTime: "4 min read",
    link: "https://www.linkedin.com/pulse/feature-quick-commerce-apps-dont-know-need-akhil-vinnakota-get1f/",
    image: "/case-studies/quickcommerce.png",
    icon: "🛒",
    coverGlow: "rgba(16, 185, 129, 0.15)",
    badgeColor: "#10b981",
    problem: "Users run out of recurring household staples (e.g., hand wash) but delay reordering, placing fragmented orders over weeks.",
    pmInsight: "Proposing a smart replenishment queue & predictive low-stock reminder loop for quick-commerce apps (Zepto, Blinkit) to lock in repeat purchase habits.",
    competencies: ["Habit Loop Design", "Retention UX", "Teardown Analysis", "LTV Expansion"],
    keyMetrics: ["Repeat Order Rate", "Order Frequency", "Customer LTV"],
  },
  {
    id: "microsoft-meeting-ai",
    title: "I Used Microsoft's Meeting AI, Then I Got Curious About How It Works. Here's Both.",
    subtitle: "AI Product Architecture & Technical Teardown",
    category: "GenAI Architecture",
    date: "Mar 2026",
    readTime: "3 min read",
    link: "https://www.linkedin.com/pulse/i-used-microsofts-meeting-ai-got-curious-how-works-heres-vinnakota-4ez9c/",
    image: "/case-studies/meeting-ai.png",
    icon: "🤖",
    coverGlow: "rgba(99, 102, 241, 0.15)",
    badgeColor: "#6366f1",
    problem: "Productivity loss in long, wandering corporate meetings where key decisions & action items get lost.",
    pmInsight: "Technical breakdown of Microsoft Copilot / Teams Meeting AI: STT audio pipeline, transcript processing, RAG summarization, action item extraction, and UX delivery.",
    competencies: ["AI Product Specs", "RAG & NLP Architecture", "Technical PM", "Productivity UX"],
    keyMetrics: ["Action Item Extraction Accuracy", "Meeting Catch-Up Time", "Feature Adoption"],
  },
  {
    id: "linkedin-webview-ux",
    title: "The Opportunity That Disappears With One Swipe",
    subtitle: "Mobile WebView Funnel & Conversion Teardown",
    category: "Friction & Conversion",
    date: "Feb 2026",
    readTime: "3 min read",
    link: "https://www.linkedin.com/pulse/opportunity-disappears-one-swipe-akhil-vinnakota-50l3c/",
    image: "/case-studies/linkedin-ux.jpg",
    icon: "📱",
    coverGlow: "rgba(236, 72, 153, 0.15)",
    badgeColor: "#ec4899",
    problem: "When users open external job/event Google Forms in LinkedIn mobile WebView and switch apps to copy info, the form resets and feed refreshes.",
    pmInsight: "Torn-down user journey friction and proposed 5 product solutions: WebView session persistence, default browser preference, resume prompts, and profile auto-fill.",
    competencies: ["Conversion Rate Optimization", "Funnel Drop-off Analysis", "Mobile Interaction UX", "Friction Elimination"],
    keyMetrics: ["Form Completion Rate", "Session Reset Drop-off", "User Task Success"],
  },
];

// ─────────────────────────── NAVBAR ───────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Impact", href: "#achievements" },
    { label: "Promptune", href: "#promptune" },
    { label: "Case Studies", href: "#case-studies" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Certifications", href: "#certifications" },
  ];

  const handleNavClick = () => setMenuOpen(false);

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
      <div className="nav-logo">
        <span className="nav-logo-av">AV</span>
      </div>

      {/* Desktop links */}
      <ul className="nav-links desktop-only">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="nav-link">{l.label}</a>
          </li>
        ))}
      </ul>

      <div className="nav-right">
        <a href={`mailto:${PROFILE.email}`} className="nav-cta desktop-only">
          Hire Me
        </a>
        {/* Hamburger for mobile */}
        <button
          className="hamburger"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={`ham-line${menuOpen ? " open" : ""}`} />
          <span className={`ham-line${menuOpen ? " open" : ""}`} />
          <span className={`ham-line${menuOpen ? " open" : ""}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="mobile-menu">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="mobile-nav-link" onClick={handleNavClick}>
              {l.label}
            </a>
          ))}
          <a href={`mailto:${PROFILE.email}`} className="mobile-nav-cta" onClick={handleNavClick}>
            Hire Me ✉️
          </a>
        </div>
      )}
    </nav>
  );
}

// ─────────────────────────── HERO ───────────────────────────
function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="hero" id="top">
      <div className="hero-bg">
        <div className="hero-grid" />
        <div className="hero-glow-1" />
        <div className="hero-glow-2" />
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot" />
          Product Manager at Paytm &middot; Open to PM Opportunities
        </div>

        {/* Profile photo */}
        <div className="hero-avatar">
          <div className="avatar-ring">
            {!imgError ? (
              <img
                src={PROFILE.photo}
                alt="Akhil Vinnakota"
                className="avatar-photo"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="avatar-fallback">{PROFILE.avatar}</div>
            )}
          </div>
        </div>

        <h1 className="hero-name">{PROFILE.name}</h1>
        <p className="hero-title">{PROFILE.title}</p>
        <p className="hero-location">📍 {PROFILE.location}</p>
        <p className="hero-bio">{PROFILE.bio}</p>

        <div className="hero-cta">
          <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
            ✉️ Get In Touch
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">
            🔗 LinkedIn
          </a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn btn-outline">
            💻 GitHub
          </a>
        </div>

        <div className="hero-contact-chips">
          <span className="chip">📧 {PROFILE.email}</span>
          <span className="chip">📞 {PROFILE.phone}</span>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <div className="scroll-arrow" />
      </div>
    </section>
  );
}

// ─────────────────────────── PROMPTUNE FEATURED PRODUCT ───────────────────────────
function PromptuneSection() {
  const [logoError, setLogoError] = useState(false);
  const [mockupError, setMockupError] = useState(false);

  const features = [
    { icon: "✨", label: "Inline Enhancement", desc: "One-click prompt rewrite right inside ChatGPT, Claude & Gemini" },
    { icon: "🇮🇳", label: "Indian Language AI", desc: "Auto-detects Hindi, Telugu, Tamil, Kannad, Hinglish — zero clicks" },
    { icon: "🔁", label: "Rewrite Anywhere", desc: "Select any text on any page, right-click → Promptune Rewrite" },
  ];

  const stats = [
    { value: "9+", label: "Tones" },
    { value: "4", label: "AI Platforms" },
    { value: "10+", label: "Languages" },
    { value: "Live", label: "Google Approved" },
  ];

  const testimonials = [
    { quote: "Saves me an hour a day — I just type 'reply yes' and click Professional.", tag: "Product Builder" },
    { quote: "I write in Telugu-English and Promptune converts it into perfect system prompts for Claude.", tag: "Developer" },
    { quote: "It hovers right inside the chat box. Totally frictionless.", tag: "Power User" },
  ];

  return (
    <section className="section promptune-section" id="promptune">
      {/* Header */}
      <div className="section-header">
        <span className="section-label">Solo Founder · Live Product</span>
        <h2 className="section-title">Featured Project</h2>
      </div>

      {/* Hero card */}
      <div className="pt-hero-card">
        {/* Ambient glow orbs */}
        <div className="pt-glow-1" />
        <div className="pt-glow-2" />

        {/* Top row: branding + live badges */}
        <div className="pt-brand-row">
          <div className="pt-logo-wrap">
            {!logoError ? (
              <img
                src="/promptune-logo.png"
                alt="Promptune Logo"
                className="pt-logo-img"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="pt-logo-fallback">P</div>
            )}
          </div>
          <div className="pt-brand-info">
            <h3 className="pt-product-name">Promptune</h3>
            <p className="pt-product-tagline">Type Naturally, Prompt Perfectly</p>
          </div>
          <div className="pt-badges">
            <span className="pt-badge pt-badge-live">🟢 Live on Chrome Web Store</span>
            <span className="pt-badge pt-badge-founder">Solo Founder</span>
          </div>
        </div>

        {/* Description */}
        <p className="pt-description">
          Promptune is a <strong>Google-approved Chrome extension</strong> that lives natively inside ChatGPT, Claude, Gemini & Perplexity.
          It transforms raw, messy thoughts into expert-level prompts in 1 second — with unique support for 10+ Indian languages.
          Built, shipped, and grown entirely as a solo founder.
        </p>

        {/* Stats strip */}
        <div className="pt-stats-strip">
          {stats.map((s, i) => (
            <div key={i} className="pt-stat">
              <div className="pt-stat-value">{s.value}</div>
              <div className="pt-stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Two-col: features + mockup */}
        <div className="pt-main-cols">
          {/* Features */}
          <div className="pt-features-col">
            <div className="pt-features-title">Core Differentiators</div>
            {features.map((f, i) => (
              <div key={i} className="pt-feature-item">
                <div className="pt-feature-icon">{f.icon}</div>
                <div>
                  <div className="pt-feature-label">{f.label}</div>
                  <div className="pt-feature-desc">{f.desc}</div>
                </div>
              </div>
            ))}

            {/* PM context */}
            <div className="pt-pm-box">
              <div className="pt-pm-box-title">Product Manager Lens</div>
              <ul className="pt-pm-list">
                <li>Identified prompt-quality as the #1 friction in AI adoption</li>
                <li>Shipped v1 solo in 4 weeks; iterated from real user feedback</li>
                <li>Prioritised Indian language support as a zero-competition moat</li>
                <li>Navigated Chrome Web Store policy & compliance end-to-end</li>
              </ul>
            </div>
          </div>

          {/* Mockup */}
          <div className="pt-mockup-col">
            <div className="pt-mockup-frame">
              <div className="pt-mockup-bar">
                <span className="pt-dot red" />
                <span className="pt-dot yellow" />
                <span className="pt-dot green" />
                <span className="pt-url-pill">promptune.in</span>
              </div>
              {!mockupError ? (
                <img
                  src="/promptune-mockup.png"
                  alt="Promptune Extension UI"
                  className="pt-mockup-img"
                  onError={() => setMockupError(true)}
                />
              ) : (
                <div className="pt-mockup-placeholder">
                  <div style={{ fontSize: "3rem" }}>✨</div>
                  <div style={{ color: "var(--blue-300)", fontWeight: 700, marginTop: "0.5rem" }}>Promptune</div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>Chrome Extension</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="pt-testimonials">
          {testimonials.map((t, i) => (
            <div key={i} className="pt-testimonial">
              <p className="pt-testimonial-quote">"{t.quote}"</p>
              <span className="pt-testimonial-tag">{t.tag}</span>
            </div>
          ))}
        </div>

        {/* CTA row */}
        <div className="pt-cta-row">
          <a
            href="https://chromewebstore.google.com/detail/kkganmnbkpcdkgkkgpobdlnlkanbldld"
            target="_blank"
            rel="noreferrer"
            className="pt-cta-primary"
          >
            <img src="https://cdn.simpleicons.org/googlechrome/ffffff" alt="Chrome" className="pt-cta-chrome-icon" />
            Add to Chrome
          </a>
          <a
            href="https://app.promptune.in"
            target="_blank"
            rel="noreferrer"
            className="pt-cta-secondary"
            style={{ borderColor: "rgba(59, 130, 246, 0.5)", color: "#fff", background: "rgba(59, 130, 246, 0.15)" }}
          >
            ✨ Try Web App
          </a>
          <a
            href="https://www.promptune.in"
            target="_blank"
            rel="noreferrer"
            className="pt-cta-secondary"
          >
            🌐 Website
          </a>
        </div>
      </div>

      {/* Interactive Prototype card */}
      <a href="/netflix" className="proto-card">
        <div className="proto-card-glow" />
        <div className="proto-card-content">
          <div className="proto-card-meta">
            <span className="cs-badge proto-badge">Interactive Prototype</span>
            <span className="cs-meta">Concept</span>
          </div>
          <h3 className="proto-card-title">Request to Watch</h3>
          <p className="proto-card-desc">
            A clickable prototype that turns Netflix&apos;s stream-limit screen into a request between two viewers.
          </p>
        </div>
        <span className="proto-card-cta">Try prototype &rarr;</span>
      </a>
    </section>
  );
}

// ─────────────────────────── ACHIEVEMENTS ───────────────────────────
function AchievementsRow() {
  return (
    <section className="section" id="achievements">
      <div className="section-header">
        <span className="section-label">Product Impact</span>
        <h2 className="section-title">Key Achievements</h2>
      </div>
      <div className="achievements-grid">
        {ACHIEVEMENTS.map((a, i) => (
          <div key={i} className="achievement-card" style={{ "--card-color": a.color }}>
            <div className="achievement-icon">{a.icon}</div>
            <div className="achievement-metric">{a.metric}</div>
            <div className="achievement-label">{a.label}</div>
            <p className="achievement-desc">{a.description}</p>
            <div className="achievement-bg-glow" />
          </div>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────── EXPERIENCE (Timeline) ───────────────────────────
function ExperienceRow() {
  return (
    <section className="section" id="experience">
      <div className="section-header">
        <span className="section-label">Career</span>
        <h2 className="section-title">Work Experience</h2>
      </div>

      <div className="timeline">
        {EXPERIENCE.map((e, i) => (
          <div key={i} className="timeline-item">
            {/* Left: dot + line */}
            <div className="timeline-aside">
              <div className="timeline-dot" style={{ "--dot-color": e.color }}>
                {e.isCurrent && <div className="dot-pulse" style={{ "--dot-color": e.color }} />}
              </div>
              {i < EXPERIENCE.length - 1 && <div className="timeline-line" />}
            </div>

            {/* Right: card */}
            <div className="timeline-card" style={{ "--card-color": e.color }}>
              {e.isCurrent && <div className="current-label">Current Role</div>}

              <div className="exp-card-header">
                <div className="exp-header-left">
                  <h3 className="exp-role">{e.role}</h3>
                  <p className="exp-company-line">
                    <span className="exp-company-name">{e.company}</span>
                    <span className="exp-type-pill">{e.type}</span>
                  </p>
                </div>
                <div className="exp-header-right">
                  <span className="exp-period">{e.period}</span>
                  <span className="exp-location">📍 {e.location}</span>
                </div>
              </div>

              <ul className="exp-points">
                {e.points.map((pt, j) => (
                  <li key={j} className="exp-point">
                    <span className="point-dot" style={{ background: e.color }} />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────── SKILLS ───────────────────────────
function SkillsRow() {
  const [activeCategory, setActiveCategory] = useState(Object.keys(SKILLS)[0]);

  return (
    <section className="section" id="skills">
      <div className="section-header">
        <span className="section-label">Technical Arsenal</span>
        <h2 className="section-title">Skills & Expertise</h2>
      </div>

      <div className="skills-layout">
        <div className="skills-categories">
          {Object.keys(SKILLS).map((cat) => (
            <button
              key={cat}
              className={`skill-category-btn${activeCategory === cat ? " active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="skills-tags-container">
          <h4 className="skills-category-title">{activeCategory}</h4>
          <div className="skills-tags">
            {SKILLS[activeCategory].map((s, i) => (
              <span key={i} className="skill-tag" style={{ animationDelay: `${i * 0.05}s` }}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="soft-skills-section">
        <h4 className="soft-skills-title">Soft Skills</h4>
        <div className="soft-skills-tags">
          {SOFT_SKILLS.map((s, i) => (
            <span key={i} className="soft-skill-tag">{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────── EDUCATION ───────────────────────────
function EducationRow() {
  return (
    <section className="section" id="education">
      <div className="section-header">
        <span className="section-label">Academic Background</span>
        <h2 className="section-title">Education</h2>
      </div>
      <div className="education-grid">
        {EDUCATION.map((e, i) => (
          <div key={i} className="edu-card" style={{ "--card-color": e.color }}>
            <div className="edu-icon">{e.icon}</div>
            <div>
              <h3 className="edu-degree">{e.degree}</h3>
              <p className="edu-institution">{e.institution}</p>
              <div className="edu-meta">
                <span className="edu-period">🗓 {e.period}</span>
                <span className="edu-gpa">⭐ GPA: {e.gpa}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────── CERTIFICATIONS ───────────────────────────
function CertLogo({ cert }) {
  const [errored, setErrored] = useState(false);
  if (errored) {
    return <span className="cert-icon-fallback">{cert.icon}</span>;
  }
  return (
    <div
      className="cert-logo-wrap"
      style={{ background: cert.logoBg }}
    >
      <img
        src={cert.logoUrl}
        alt={cert.issuer}
        className="cert-logo-img"
        onError={() => setErrored(true)}
      />
    </div>
  );
}

function CertificationsRow() {
  return (
    <section className="section" id="certifications">
      <div className="section-header">
        <span className="section-label">Continuous Learning</span>
        <h2 className="section-title">Certifications</h2>
      </div>
      <div className="certs-grid">
        {CERTIFICATIONS.map((c, i) => (
          <div key={i} className="cert-card">
            <CertLogo cert={c} />
            <div className="cert-text">
              <p className="cert-name">{c.name}</p>
              <p className="cert-issuer">{c.issuer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────── LANGUAGES ───────────────────────────
function LanguagesRow() {
  return (
    <section className="section" id="languages">
      <div className="section-header">
        <span className="section-label">Communication</span>
        <h2 className="section-title">Languages</h2>
      </div>
      <div className="languages-grid">
        {LANGUAGES.map((l, i) => (
          <div key={i} className="lang-card">
            <div className="lang-name">{l.name}</div>
            <div className="lang-bar-track">
              <div
                className="lang-bar-fill"
                style={{ "--bar-width": `${l.level}%`, animationDelay: `${i * 0.15}s` }}
              />
            </div>
            <span className="lang-pct">{l.level}%</span>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────── FOOTER ───────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-avatar">
          <img src={PROFILE.photo} alt="Akhil" className="footer-photo" onError={(e) => { e.target.style.display = "none"; }} />
        </div>
        <p className="footer-name">{PROFILE.name}</p>
        <p className="footer-tagline">
          Building intelligent products at the intersection of AI &amp; engineering.
        </p>
        <div className="footer-links">
          <a href={`mailto:${PROFILE.email}`} className="footer-link">✉️ Email</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="footer-link">🔗 LinkedIn</a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="footer-link">💻 GitHub</a>
          <a href={`tel:${PROFILE.phone}`} className="footer-link">📞 Call</a>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} {PROFILE.name} · Bengaluru, India
        </p>
      </div>
    </footer>
  );
}

// ─────────────────────────── CASE STUDIES & BLOGS ───────────────────────────
function CaseStudiesSection() {
  const [activeTab, setActiveTab] = useState("All");

  const categories = ["All", "Strategy & Supply", "Retention & UX", "GenAI Architecture", "Friction & Conversion"];

  const filteredStudies = activeTab === "All"
    ? CASE_STUDIES
    : CASE_STUDIES.filter((cs) => cs.category === activeTab);

  return (
    <section className="section case-studies-section" id="case-studies">
      <div className="section-header">
        <span className="section-label">Product Thinking &amp; Writing</span>
        <h2 className="section-title">PM Case Studies &amp; Articles</h2>
        <p className="section-subtitle">
          Published analyses on market strategy, user psychology, conversion funnels, and AI product architecture.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="cs-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`cs-tab-btn${activeTab === cat ? " active" : ""}`}
            onClick={() => setActiveTab(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Case Studies Grid */}
      <div className="cs-grid">
        {filteredStudies.map((cs) => (
          <div key={cs.id} className="cs-card">
            <div className="cs-card-glow" style={{ background: cs.coverGlow }} />

            {/* Cover Graphic */}
            {cs.image && (
              <a href={cs.link} target="_blank" rel="noreferrer" className="cs-image-frame">
                <img src={cs.image} alt={cs.title} className="cs-card-img" />
                <div className="cs-image-overlay" />
              </a>
            )}

            <div className="cs-card-body">
              <div className="cs-card-header">
                <span className="cs-badge" style={{ color: cs.badgeColor, borderColor: `${cs.badgeColor}45`, background: `${cs.badgeColor}15` }}>
                  {cs.icon} {cs.category}
                </span>
                <span className="cs-meta">{cs.readTime} · {cs.date}</span>
              </div>

              <h3 className="cs-title">
                <a href={cs.link} target="_blank" rel="noreferrer" className="cs-title-link">
                  {cs.title}
                </a>
              </h3>
              <p className="cs-subtitle">{cs.subtitle}</p>

              <div className="cs-problem-box">
                <span className="cs-box-label">🎯 Problem Statement</span>
                <p className="cs-box-text">{cs.problem}</p>
              </div>

              <div className="cs-insight-box">
                <span className="cs-box-label">💡 Key PM Takeaway &amp; Strategy</span>
                <p className="cs-box-text">{cs.pmInsight}</p>
              </div>

              <div className="cs-competencies">
                <div className="cs-comp-tags">
                  {cs.competencies.map((comp, idx) => (
                    <span key={idx} className="cs-comp-tag">{comp}</span>
                  ))}
                </div>
              </div>

              <div className="cs-card-footer">
                <a
                  href={cs.link}
                  target="_blank"
                  rel="noreferrer"
                  className="cs-read-btn"
                >
                  Read Article on LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────── PAGE ───────────────────────────
export default function Portfolio() {
  return (
    <main className="portfolio-main">
      <Navbar />
      <HeroSection />
      <AchievementsRow />
      <PromptuneSection />
      <CaseStudiesSection />
      <ExperienceRow />
      <SkillsRow />
      <EducationRow />
      <CertificationsRow />
      <LanguagesRow />
      <Footer />
    </main>
  );
}
