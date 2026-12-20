import { useState } from "react";

const WHATSAPP_NUMBER = "918220933622"; // Replace with your WhatsApp number
const LINKEDIN_URL = "https://www.linkedin.com/in/michael-brain-chopra-1819892a3/"; // Replace with your LinkedIn URL

const features = [
  {
    number: "01",
    title: "Learning Experience",
    description:
      "A considered learning space for courses, learning paths and meaningful student engagement.",
  },
  {
    number: "02",
    title: "Institution Operations",
    description:
      "Tools to bring students, educators, batches and everyday academic operations together.",
  },
  {
    number: "03",
    title: "Exams & Assessments",
    description:
      "A structured approach to online examinations, assessments and learner feedback.",
  },
  {
    number: "04",
    title: "Progress & Insights",
    description:
      "Clear visibility into learning progress, performance and areas that need attention.",
  },
  {
    number: "05",
    title: "AI-assisted Learning",
    description:
      "Exploring practical AI capabilities that can support learners and simplify workflows.",
  },
];

const technologies = [
  {
    name: "Java",
    detail: "Backend language",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  {
    name: "Spring Boot",
    detail: "Backend framework",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
  },
  {
    name: "React",
    detail: "Web application",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "React Native",
    detail: "Mobile application",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "PostgreSQL",
    detail: "Database",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  { name: "AI Integration", detail: "Intelligent capabilities", icon: "ai" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi, I came across your EdTech SaaS project and would like to connect.",
  )}`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap');

        :root {
  /* Primary text */
  --ink: #142B4A;
  --muted: #718096;

  /* Background */
  --paper: #F5F8FD;
  --white: #FFFFFF;

  /* Primary blue */
  --green: #2563EB;
  --gold: #60A5FA;
  --gold-light: #BFDBFE;

  /* Deep navy */
  --green-dark: #102747;
  --green-pale: #EAF2FF;

  /* Borders */
  --line: #E1E9F4;

  /* Typography */
  --serif: 'DM Serif Display', Georgia, serif;
  --sans: 'DM Sans', Arial, sans-serif;

  /* WhatsApp brand */
  --whatsapp: #25D366;
  --whatsapp-dark: #128C7E;
  --whatsapp-hover: #20BA5A;
  --whatsapp-light: #E8F9EF;
}
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; scroll-padding-top: 82px; }
        body {
          background: var(--paper);
          background-image: radial-gradient(ellipse at 82% 2%, rgba(139,92,246,.075), transparent 34%), radial-gradient(ellipse at 8% 24%, rgba(85,88,232,.045), transparent 30%);
          color: var(--ink);
          font-family: var(--sans);
          -webkit-font-smoothing: antialiased;
        }
        a { color: inherit; text-decoration: none; }
        button { font: inherit; }
        .site { overflow: hidden; }
        .container { width: min(1160px, calc(100% - 56px)); margin: 0 auto; }

        /* Header */
        .header {
          height: 78px;
          background: rgba(247,249,252,.96);
          border-bottom: 1px solid var(--line);
          position: sticky;
          top: 0;
          z-index: 20;
        }
        .header-inner {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .brand {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          font-size: 17px;
          font-weight: 700;
          letter-spacing: -.5px;
        }
        .brand-mark {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          color: #fff;
          background: linear-gradient(135deg, #087F72 0%, #01AA97 52%, #D9AD0B 100%);
          font-family: var(--serif);
          font-size: 20px;
          border-radius: 50%;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 30px;
          color: #647087;
          font-size: 12px;
          font-weight: 600;
        }
        .nav-links a:not(.nav-contact):hover { color: var(--green); }
        .nav-contact {
          padding: 11px 16px;
          color: #fff;
          background: linear-gradient(135deg, #087F72 0%, #01AA97 52%, #D9AD0B 100%);
          border: 1px solid #087F72;
          border-radius: 3px;
          transition: background .2s ease;
        }
        .nav-contact:hover { background: linear-gradient(135deg, #063F3A 0%, #087F72 100%); }
        .menu-toggle {
          display: none;
          border: 1px solid var(--line);
          background: transparent;
          color: var(--ink);
          border-radius: 3px;
          padding: 7px 10px;
          font-size: 20px;
        }

        /* Hero */
        .hero {
          background: linear-gradient(125deg, #F5FAF9 0%, #EDF8F5 58%, #E7F5F1 100%);
          padding: 92px 0 82px;
          border-bottom: 1px solid var(--line);
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1.02fr .98fr;
          align-items: center;
          gap: 72px;
        }
        .eyebrow {
          display: flex;
          align-items: center;
          gap: 11px;
          color: var(--green);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 25px;
        }
        .eyebrow::before {
          content: "";
          width: 28px;
          height: 1px;
          background: linear-gradient(135deg, #087F72 0%, #01AA97 52%, #D9AD0B 100%);
        }
        h1 {
          max-width: 650px;
          font: 400 clamp(48px, 5.5vw, 76px)/1.04 var(--serif);
          letter-spacing: -1.4px;
        }
        h1 em {
          color: var(--green);
          font-style: normal;
        }
        .hero-copy {
          max-width: 510px;
          margin: 25px 0 29px;
          color: var(--muted);
          font-size: 15px;
          line-height: 1.9;
        }
        .hero-actions { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
        .button-primary, .button-secondary {
          min-height: 46px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0 18px;
          border-radius: 3px;
          font-size: 12px;
          font-weight: 700;
          transition: background .2s ease, border-color .2s ease, color .2s ease;
        }
        .button-primary {
          background: linear-gradient(135deg, #087F72 0%, #01AA97 52%, #D9AD0B 100%);
          color: #fff;
          border: 1px solid #087F72;
        }
        .button-primary:hover { background: linear-gradient(135deg, #063F3A 0%, #087F72 100%); border-color: var(--green-dark); }
        .button-secondary {
          border: 1px solid #D5DAE5;
          color: var(--ink);
          background: transparent;
        }
        .button-secondary:hover { border-color: #D9AD0B; color: #087F72; }
        .hero-notes {
          display: flex;
          flex-wrap: wrap;
          gap: 22px;
          margin-top: 42px;
          padding-top: 22px;
          border-top: 1px solid var(--line);
        }
        .hero-note { color: #687386; font-size: 10px; line-height: 1.6; }
        .hero-note strong {
          display: block;
          color: var(--ink);
          font-size: 12px;
          font-weight: 700;
        }

        /* Static product concept visual */
        .concept {
          background: #fff;
          border: 1px solid #E5E9F1;
          padding: 12px;
        }
        .concept-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 11px 12px 15px;
          border-bottom: 1px solid #E8ECF3;
        }
        .concept-brand {
          color: var(--green-dark);
          font: 400 19px var(--serif);
        }
        .concept-label {
          color: #7B8497;
          font-size: 9px;
          letter-spacing: 1.1px;
          text-transform: uppercase;
        }
        .concept-body { display: grid; grid-template-columns: 116px 1fr; min-height: 285px; padding-top: 12px; }
        .concept-side {
          padding: 13px 9px;
          color: #D4DCEE;
          background: linear-gradient(135deg, #063F3A 0%, #087F72 100%);
          font-size: 9px;
        }
        .concept-side-title {
          color: #fff;
          font-size: 10px;
          font-weight: 700;
          margin: 0 0 19px 4px;
        }
        .concept-nav-item { padding: 9px 7px; margin: 2px 0; }
        .concept-nav-item.selected { color: #fff; background: rgba(255,255,255,.13); }
        .concept-main { padding: 16px 16px 12px; }
        .concept-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
        }
        .concept-heading h2 { font: 400 22px var(--serif); }
        .concept-heading p { color: #7B8497; font-size: 9px; margin-top: 4px; }
        .concept-tag {
          padding: 6px 8px;
          color: var(--green);
          background: #DDF5F0;
          font-size: 8px;
          white-space: nowrap;
        }
        .concept-summary {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          margin: 20px 0 14px;
        }
        .summary-cell {
          padding: 12px 10px;
          border: 1px solid #E8ECF3;
          background: #FAFCFB;
        }
        .summary-cell span { display: block; color: #7B8497; font-size: 8px; }
        .summary-cell strong {
          display: block;
          margin-top: 8px;
          color: var(--green-dark);
          font: 400 16px var(--serif);
        }
        .concept-list {
          border: 1px solid #E8ECF3;
          padding: 13px;
        }
        .concept-list-title {
          margin-bottom: 12px;
          color: #087F72;
          font-size: 9px;
          font-weight: 700;
        }
        .concept-list-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 9px 0;
          border-top: 1px solid #E8ECF3;
          color: #647087;
          font-size: 8px;
        }
        .concept-status { color: #087F72; font-weight: 700; }
        .concept-caption {
          margin-top: 12px;
          color: #7B8497;
          text-align: right;
          font-size: 8px;
          letter-spacing: .3px;
        }

        /* Sections */
        .section { padding: 88px 0; }
        .section-heading { max-width: 670px; margin-bottom: 40px; }
        .section-kicker {
          color: var(--green);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          margin-bottom: 14px;
        }
        .section-title {
          font: 400 clamp(34px, 4vw, 48px)/1.12 var(--serif);
          letter-spacing: -.7px;
        }
        .section-description {
          max-width: 590px;
          margin-top: 15px;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.85;
        }

        /* Product areas */
        .vision { background: #fff; }
        .feature-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid var(--line);
          border-left: 1px solid var(--line);
        }
        .feature-card {
          min-height: 190px;
          padding: 25px 25px 27px;
          border-right: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
          background: #fff;
          transition: background .2s ease;
        }
        .feature-card:hover { background: #F0F8F6; }
        .feature-number {
          display: block;
          color: #929DB3;
          font: 400 13px var(--serif);
          margin-bottom: 24px;
        }
        .feature-card h3 {
          margin-bottom: 10px;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: -.2px;
        }
        .feature-card p { color: var(--muted); font-size: 12px; line-height: 1.8; }

        /* Technology */
        .technology { background: var(--paper); }
        .technology-layout {
          display: grid;
          grid-template-columns: .8fr 1.2fr;
          align-items: start;
          gap: 75px;
        }
        .technology-layout .section-heading { margin: 0; }
        .technology-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          border-top: 1px solid #E5E9F1;
        }
        .technology-item {
          min-height: 82px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 14px 17px;
          border-bottom: 1px solid #E5E9F1;
        }
        .technology-item:nth-child(odd) { border-right: 1px solid #E5E9F1; }
        .technology-item strong { color: #087F72; font-size: 13px; }
        .technology-item span { color: #7B8497; font-size: 10px; margin-top: 5px; }

        /* Contact */
        .contact-section { padding: 0 0 86px; background: var(--paper); }
        .contact-panel {
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: 35px;
          padding: 42px 45px;
          color: #fff;
          background: linear-gradient(135deg, #063F3A 0%, #087F72 100%);
        }
        .contact-panel .section-kicker { color: #D6D1FF; }
        .contact-panel h2 { max-width: 600px; font: 400 clamp(30px, 3.5vw, 42px)/1.13 var(--serif); }
        .contact-panel p { max-width: 610px; margin-top: 12px; color: #D5DDEC; font-size: 12px; line-height: 1.8; }
        .contact-actions { display: flex; flex-direction: column; gap: 10px; min-width: 190px; }
        .contact-actions .button-primary { background: #fff; color: var(--green-dark); border-color: #fff; }
        .contact-actions .button-primary:hover { background: #DDF5F0; }
        .contact-actions .button-secondary { color: #fff; border-color: rgba(255,255,255,.4); }
        .contact-actions .button-secondary:hover { border-color: #fff; color: #fff; }

        /* Footer */
        footer { background: linear-gradient(135deg, #063F3A 0%, #087F72 100%); color: #C5CDDA; padding: 22px 0; font-size: 10px; }
        .footer-inner { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
        .footer-inner a { color: #fff; }
        .footer-inner a:hover { text-decoration: underline; }
        .whatsapp-float {
          position: fixed;
          right: 22px;
          bottom: 22px;
          z-index: 15;
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          color: #fff;
          background: linear-gradient(135deg, #087F72 0%, #01AA97 52%, #D9AD0B 100%);
          border: 1px solid rgba(255,255,255,.25);
          border-radius: 50%;
          font-size: 19px;
          box-shadow: 0 3px 12px rgba(24,44,35,.18);
        }
        .whatsapp-float:hover { background: #063F3A; }
        .whatsapp-float .whatsapp-icon { width: 24px; height: 24px; }

        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr; gap: 48px; }
          .hero-content { max-width: 700px; }
          .concept { max-width: 680px; width: 100%; margin: 0 auto; }
          .technology-layout { grid-template-columns: 1fr; gap: 35px; }
        }
        @media (max-width: 650px) {
          .container { width: calc(100% - 34px); }
          .header { height: 66px; }
          .brand { font-size: 16px; }
          .menu-toggle { display: block; }
          .nav-links {
            display: none;
            position: absolute;
            top: 65px;
            left: 0;
            right: 0;
            padding: 20px 22px 23px;
            background: var(--paper);
            border-bottom: 1px solid var(--line);
            flex-direction: column;
            align-items: stretch;
            gap: 16px;
          }
          .nav-links.open { display: flex; }
          .nav-contact { text-align: center; }
          .hero { padding: 67px 0 58px; }
          h1 { font-size: clamp(46px, 13vw, 62px); }
          .hero-copy { font-size: 14px; }
          .hero-notes { gap: 15px 22px; }
          .concept-body { grid-template-columns: 82px 1fr; min-height: 250px; }
          .concept-side { padding: 11px 5px; font-size: 8px; }
          .concept-side-title { font-size: 9px; margin-left: 3px; }
          .concept-nav-item { padding: 8px 4px; }
          .concept-main { padding: 12px 7px 8px; }
          .concept-heading h2 { font-size: 18px; }
          .concept-tag { font-size: 7px; padding: 5px; }
          .concept-summary { gap: 4px; margin: 13px 0 9px; }
          .summary-cell { padding: 8px 5px; }
          .summary-cell strong { font-size: 13px; }
          .concept-list { padding: 9px; }
          .concept-list-row { font-size: 7px; }
          .section { padding: 65px 0; }
          .feature-grid { grid-template-columns: 1fr; }
          .feature-card { min-height: 0; padding: 21px; }
          .feature-number { margin-bottom: 14px; }
          .technology-list { grid-template-columns: 1fr 1fr; }
          .technology-item { padding: 13px 10px; }
          .contact-section { padding-bottom: 60px; }
          .contact-panel { grid-template-columns: 1fr; padding: 31px 23px; gap: 25px; }
          .contact-actions { flex-direction: row; flex-wrap: wrap; }
          .contact-actions .button-primary, .contact-actions .button-secondary { flex: 1 1 auto; }
          .footer-inner { flex-direction: column; text-align: center; }
          .whatsapp-float { right: 14px; bottom: 14px; width: 45px; height: 45px; }
        }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          *, *::before, *::after { transition-duration: .01ms !important; }
        }

        /* Modern Grit Studies-inspired visual refinement */
        :root {
          --ink: #183B38;
          --muted: #71817E;
          --paper: #F5FAF9;
          --white: #FFFFFF;
          --green: #01AA97;
          --gold: #D9AD0B;
          --gold-light: #F3E7B5;
          --green-dark: #063F3A;
          --green-pale: #DDF5F0;
          --line: #DCEAE6;
        }

        body {
          background: #F5FAF9;
          background-image:
            radial-gradient(ellipse at 85% 4%, rgba(1,170,151,.09), transparent 32%),
            radial-gradient(ellipse at 5% 35%, rgba(217,173,11,.055), transparent 28%);
        }

        .container { width: min(1200px, calc(100% - 64px)); }

        .header {
          background: rgba(250,253,252,.92);
          border-bottom: 1px solid rgba(220,234,230,.85);
          backdrop-filter: blur(14px);
        }

        .brand { letter-spacing: -.7px; }
        .brand-mark {
          border-radius: 11px;
          background: linear-gradient(145deg, #063F3A, #01AA97);
          box-shadow: 0 5px 14px rgba(1,120,105,.18);
        }

        .nav-links { color: #627672; gap: 32px; }
        .nav-contact {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border-radius: 9px;
          padding: 12px 18px;
          background: #087F72;
          border-color: #087F72;
          box-shadow: 0 5px 14px rgba(8,127,114,.14);
        }
        .nav-contact:hover { background: #063F3A; }

        .hero {
          position: relative;
          background: linear-gradient(120deg, #F8FCFA 0%, #EDF8F5 62%, #F7F8EF 100%);
          padding: 104px 0 92px;
        }
        .hero-grid { gap: 64px; }
        .eyebrow, .section-kicker {
          color: #087F72;
          letter-spacing: 1.65px;
        }
        .eyebrow::before { background: #D9AD0B; }
        h1 {
          font-family: var(--sans);
          font-weight: 700;
          font-size: clamp(46px, 5.1vw, 70px);
          line-height: 1.07;
          letter-spacing: -3.2px;
        }
        h1 em { color: #01AA97; }
        .hero-copy { color: #647874; line-height: 1.85; }

        .whatsapp-icon {
          width: 18px;
          height: 18px;
          flex: 0 0 18px;
        }
        .button-primary, .button-secondary {
          min-height: 49px;
          padding: 0 21px;
          border-radius: 9px;
          font-size: 12px;
          letter-spacing: .05px;
        }
        .button-primary {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          background: #087F72;
          border-color: #087F72;
          box-shadow: 0 7px 18px rgba(8,127,114,.16);
        }
        .button-primary:hover { background: #063F3A; border-color: #063F3A; }
        .button-secondary {
          border-color: #C8DAD5;
          background: rgba(255,255,255,.58);
        }
        .button-secondary:hover { border-color: #01AA97; color: #087F72; }
        .hero-notes { border-color: #DCEAE6; }
        .hero-note { color: #71817E; }
        .hero-note strong { color: #183B38; }

        .concept {
          padding: 13px;
          border: 1px solid #DCEAE6;
          border-radius: 18px;
          box-shadow: 0 24px 65px rgba(16,68,59,.11), 0 3px 10px rgba(16,68,59,.04);
        }
        .concept-top { padding: 13px 13px 17px; }
        .concept-brand {
          color: #063F3A;
          font-family: var(--sans);
          font-size: 17px;
          font-weight: 700;
          letter-spacing: -.5px;
        }
        .concept-side {
          border-radius: 10px;
          background: linear-gradient(160deg, #063F3A 0%, #087F72 100%);
        }
        .concept-main { padding: 19px 18px 14px; }
        .concept-heading h2 {
          font-family: var(--sans);
          font-weight: 700;
          letter-spacing: -.7px;
        }
        .concept-tag {
          border-radius: 6px;
          color: #087F72;
          background: #DDF5F0;
          font-weight: 700;
        }
        .summary-cell {
          border-radius: 9px;
          background: #FAFCFB;
          border-color: #E3EEEA;
        }
        .summary-cell strong {
          color: #183B38;
          font-family: var(--sans);
          font-weight: 700;
        }
        .concept-list { border-radius: 10px; border-color: #E3EEEA; }
        .concept-list-title { color: #087F72; }
        .concept-status { color: #087F72; }

        .section { padding: 96px 0; }
        .section-title {
          font-family: var(--sans);
          font-weight: 700;
          letter-spacing: -1.8px;
        }
        .section-description { color: #71817E; }
        .vision { background: rgba(255,255,255,.88); }
        .feature-grid {
          overflow: hidden;
          border-radius: 16px;
          border-color: #DCEAE6;
          box-shadow: 0 12px 35px rgba(16,68,59,.045);
        }
        .feature-card {
          min-height: 205px;
          padding: 27px;
          border-color: #DCEAE6;
          transition: background .18s ease;
        }
        .feature-card:hover { background: #F1FAF7; }
        .feature-number { color: #B58E08; }
        .feature-card h3 { color: #183B38; font-size: 15px; }
        .feature-card p { color: #71817E; line-height: 1.85; }

        .technology { background: #F5FAF9; }
        .technology-list {
          overflow: hidden;
          border: 1px solid #DCEAE6;
          border-radius: 14px;
          background: #FFFFFF;
        }
        .technology-item {
          min-height: 94px;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: flex-start;
          gap: 15px;
          padding: 18px 20px;
        }
        .technology-item:nth-child(odd) { border-right-color: #DCEAE6; }
        .technology-icon {
          width: 42px;
          height: 42px;
          flex: 0 0 42px;
          display: grid;
          place-items: center;
          padding: 8px;
          border: 1px solid #E4EFEB;
          border-radius: 12px;
          background: #F7FBF9;
        }
        .technology-icon img { width: 100%; height: 100%; object-fit: contain; }
        .technology-icon svg { width: 23px; height: 23px; color: #087F72; }
        .technology-copy { display: flex; flex-direction: column; gap: 5px; }
        .technology-item strong { color: #087F72; font-size: 13px; }
        .technology-item span { color: #71817E; font-size: 10px; }

        .contact-section { background: #F5FAF9; }
        .contact-panel {
          border-radius: 18px;
          padding: 48px;
          background: linear-gradient(125deg, #063F3A 0%, #087F72 100%);
          box-shadow: 0 18px 45px rgba(6,63,58,.16);
        }
        .contact-panel .section-kicker { color: #D5EEE8; }
        .contact-panel h2 {
          font-family: var(--sans);
          font-weight: 700;
          letter-spacing: -1.5px;
        }
        .contact-panel p { color: rgba(238,250,247,.78); }
        .contact-actions .button-primary {
          color: #063F3A;
          background: #FFFFFF;
          border-color: #FFFFFF;
          box-shadow: none;
        }
        .contact-actions .button-primary:hover { background: #DDF5F0; }
        .contact-actions .button-secondary {
          border-color: rgba(255,255,255,.38);
          background: transparent;
        }

        footer {
          background: #063F3A;
          color: rgba(238,250,247,.72);
        }
        .whatsapp-float {
          background: #087F72;
          border-radius: 14px;
          box-shadow: 0 8px 22px rgba(6,63,58,.22);
        }
        .whatsapp-float:hover { background: #063F3A; }
        .whatsapp-float .whatsapp-icon { width: 24px; height: 24px; }

        @media (max-width: 900px) {
          .hero { padding: 78px 0 72px; }
          .section { padding: 76px 0; }
        }
        @media (max-width: 650px) {
          .container { width: calc(100% - 36px); }
          .hero { padding: 65px 0 58px; }
          h1 { font-size: clamp(42px, 12vw, 58px); letter-spacing: -2.4px; }
          .section { padding: 66px 0; }
          .feature-grid { border-radius: 13px; }
          .feature-card { min-height: 0; padding: 23px; }
          .contact-panel { padding: 32px 24px; border-radius: 14px; }
          .contact-panel h2 { letter-spacing: -1px; }
          .nav-links { background: #F8FCFA; }
        }


        /* Final premium blue theme overrides */
        :root {
          --ink: #142B4A;
          --muted: #718096;
          --paper: #F5F8FD;
          --white: #FFFFFF;

          /* Blue brand palette */
          --green: #2563EB;
          --gold: #60A5FA;
          --gold-light: #BFDBFE;
          --green-dark: #102747;
          --green-pale: #EAF2FF;
          --line: #E1E9F4;

          /* WhatsApp brand palette */
          --whatsapp: #25D366;
          --whatsapp-dark: #128C7E;
          --whatsapp-hover: #20BA5A;
          --whatsapp-light: #E8F9EF;
        }

        body {
          background: var(--paper);
          background-image:
            radial-gradient(ellipse at 84% 0%, rgba(37,99,235,.075), transparent 34%),
            radial-gradient(ellipse at 5% 30%, rgba(96,165,250,.055), transparent 30%);
          color: var(--ink);
        }

        .header {
          background: rgba(248,251,255,.92);
          border-bottom-color: rgba(225,233,244,.9);
          backdrop-filter: blur(14px);
        }

        .brand-mark {
          background: linear-gradient(145deg, #102747 0%, #2563EB 100%);
          box-shadow: 0 5px 14px rgba(37,99,235,.18);
        }

        .nav-links { color: #64748B; }
        .nav-links a:not(.nav-contact):hover { color: #2563EB; }

        .nav-contact {
          color: #FFFFFF;
          background: var(--whatsapp);
          border-color: var(--whatsapp);
          box-shadow: 0 5px 14px rgba(37,211,102,.18);
        }
        .nav-contact:hover {
          color: #FFFFFF;
          background: var(--whatsapp-hover);
          border-color: var(--whatsapp-hover);
        }

        .hero {
          background: linear-gradient(125deg, #F8FAFF 0%, #EEF4FF 56%, #E5EEFF 100%);
          border-bottom-color: var(--line);
        }

        .eyebrow, .section-kicker { color: #2563EB; }
        .eyebrow::before { background: #60A5FA; }
        h1 em { color: #2563EB; }
        .hero-copy { color: #64748B; }

        .button-primary {
          color: #FFFFFF;
          background: #2563EB;
          border-color: #2563EB;
          box-shadow: 0 7px 18px rgba(37,99,235,.16);
        }
        .button-primary:hover {
          color: #FFFFFF;
          background: #102747;
          border-color: #102747;
        }
        .button-secondary {
          color: #142B4A;
          border-color: #D5E0EF;
          background: rgba(255,255,255,.62);
        }
        .button-secondary:hover {
          color: #2563EB;
          border-color: #93B4F5;
        }

        .hero-notes { border-top-color: var(--line); }
        .hero-note { color: #718096; }
        .hero-note strong { color: #142B4A; }

        .concept {
          border-color: #DFE8F4;
          box-shadow: 0 24px 65px rgba(16,39,71,.10), 0 3px 10px rgba(16,39,71,.035);
        }
        .concept-brand, .concept-heading h2 { color: #102747; }
        .concept-side {
          color: #DCE8FA;
          background: linear-gradient(160deg, #102747 0%, #1D4F91 100%);
        }
        .concept-tag {
          color: #2563EB;
          background: #EAF2FF;
        }
        .summary-cell, .concept-list {
          border-color: #E4EBF5;
          background: #FBFCFE;
        }
        .summary-cell strong { color: #142B4A; }
        .concept-list-title, .concept-status { color: #2563EB; }
        .concept-list-row { border-top-color: #E8EEF6; color: #64748B; }

        .vision { background: #FFFFFF; }
        .feature-grid {
          border-color: #E1E9F4;
          box-shadow: 0 12px 35px rgba(16,39,71,.045);
        }
        .feature-card {
          border-color: #E1E9F4;
          background: #FFFFFF;
        }
        .feature-card:hover { background: #F3F7FF; }
        .feature-number { color: #60A5FA; }
        .feature-card h3 { color: #142B4A; }
        .feature-card p, .section-description { color: #718096; }

        .technology { background: #F5F8FD; }
        .technology-list {
          border-color: #E1E9F4;
          background: #FFFFFF;
        }
        .technology-item { border-bottom-color: #E1E9F4; }
        .technology-item:nth-child(odd) { border-right-color: #E1E9F4; }
        .technology-icon {
          border-color: #E1E9F4;
          background: #F4F7FD;
        }
        .technology-icon svg, .technology-item strong { color: #2563EB; }
        .technology-item span { color: #718096; }

        .contact-section { background: #F5F8FD; }
        .contact-panel {
          background: linear-gradient(125deg, #102747 0%, #173F78 58%, #2563EB 100%);
          box-shadow: 0 18px 45px rgba(16,39,71,.17);
        }
        .contact-panel .section-kicker { color: #BFDBFE; }
        .contact-panel p { color: rgba(239,246,255,.78); }
        .contact-actions .button-primary {
          color: #FFFFFF;
          background: var(--whatsapp);
          border-color: var(--whatsapp);
          box-shadow: none;
        }
        .contact-actions .button-primary:hover {
          background: var(--whatsapp-hover);
          border-color: var(--whatsapp-hover);
        }
        .contact-actions .button-secondary {
          color: #FFFFFF;
          border-color: rgba(255,255,255,.42);
          background: transparent;
        }
        .contact-actions .button-secondary:hover {
          color: #FFFFFF;
          border-color: #FFFFFF;
          background: rgba(255,255,255,.08);
        }

        footer {
          background: #0B1D35;
          color: rgba(239,246,255,.72);
        }
        footer a { color: #FFFFFF; }

        .whatsapp-float {
          color: #FFFFFF;
          background: var(--whatsapp);
          border-color: rgba(255,255,255,.55);
          box-shadow: 0 8px 22px rgba(18,140,126,.24);
        }
        .whatsapp-float:hover {
          color: #FFFFFF;
          background: var(--whatsapp-hover);
        }

        @media (max-width: 650px) {
          .nav-links { background: #F8FAFF; }
        }


        /* Premium web + mobile product showcase */
        .product-showcase {
          padding: 100px 0 96px;
          background: #fff;
          border-bottom: 1px solid #e6edf7;
        }
        .showcase-heading { max-width: 690px; margin: 0 auto 48px; text-align: center; }
        .showcase-heading h2 {
          margin-top: 13px; color: #142b4a; font-size: clamp(32px, 4vw, 48px);
          line-height: 1.12; letter-spacing: -1.8px; font-weight: 700;
        }
        .showcase-heading p { margin: 15px auto 0; max-width: 570px; color: #718096; font-size: 14px; line-height: 1.8; }
        .showcase-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
        .showcase-card {
          min-width: 0; overflow: hidden; border: 1px solid #e2eaf5; border-radius: 20px;
          background: linear-gradient(145deg, #f8faff, #eef4ff);
          box-shadow: 0 16px 44px rgba(16,39,71,.06);
        }
        .showcase-mobile { background: linear-gradient(145deg, #f8faff, #f2f0ff); }
        .showcase-copy { padding: 30px 30px 12px; }
        .showcase-label { color: #2563eb; font-size: 10px; font-weight: 800; letter-spacing: 1.45px; }
        .showcase-copy h3 { margin-top: 13px; max-width: 390px; color: #142b4a; font-size: 25px; line-height: 1.2; letter-spacing: -.8px; }
        .showcase-copy p { margin-top: 11px; max-width: 430px; color: #718096; font-size: 13px; line-height: 1.75; }
        .showcase-platform { display: inline-flex; margin-top: 17px; padding: 7px 10px; border: 1px solid #dce7f8; border-radius: 30px; background: rgba(255,255,255,.7); color: #42618e; font-size: 10px; font-weight: 700; }
        .showcase-visual { position: relative; height: 330px; margin: 18px 18px 18px; overflow: hidden; border-radius: 14px; background: #dce7f8; }
        .showcase-visual > img { width: 100%; height: 100%; display: block; object-fit: cover; opacity: .24; filter: saturate(.7); }
        .web-screen {
          position: absolute; left: 7%; right: 7%; top: 12%; bottom: 8%; display: grid; grid-template-columns: 72px 1fr;
          overflow: hidden; border: 5px solid #fff; border-radius: 10px; background: #fff;
          box-shadow: 0 18px 42px rgba(16,39,71,.22);
        }
        .screen-sidebar { padding: 13px 9px; background: #102747; }
        .screen-brand { display: block; margin-bottom: 22px; color: #fff; font-size: 8px; font-weight: 800; }
        .screen-brand span { color: #8db5ff; }
        .screen-sidebar i { display: block; height: 6px; width: 42px; margin: 13px 0; border-radius: 6px; background: rgba(255,255,255,.22); }
        .screen-sidebar i.active { background: #6ea0ff; }
        .screen-content { padding: 13px 14px; min-width: 0; }
        .screen-topline { display: flex; justify-content: space-between; gap: 8px; color: #718096; font-size: 7px; }
        .screen-topline b { color: #142b4a; font-size: 10px; }
        .screen-metrics { display: grid; grid-template-columns: repeat(3,1fr); gap: 6px; margin-top: 14px; }
        .screen-metrics div { padding: 8px 6px; border: 1px solid #e8eef7; border-radius: 5px; }
        .screen-metrics small, .screen-metrics strong, .screen-metrics em { display: block; }
        .screen-metrics small { color: #8390a4; font-size: 6px; }
        .screen-metrics strong { margin-top: 5px; color: #142b4a; font-size: 13px; }
        .screen-metrics em { margin-top: 3px; color: #16a477; font-size: 6px; font-style: normal; }
        .screen-chart { margin-top: 10px; padding: 9px; border: 1px solid #e8eef7; border-radius: 5px; }
        .chart-heading { display: flex; justify-content: space-between; color: #142b4a; font-size: 7px; font-weight: 700; }
        .chart-heading span { color: #8390a4; font-weight: 400; }
        .chart-bars { height: 55px; display: flex; align-items: end; gap: 5px; padding: 8px 5px 0; }
        .chart-bars i { flex: 1; height: 45%; border-radius: 3px 3px 0 0; background: #9dbcf4; }
        .chart-bars i:nth-child(3n) { height: 82%; background: #2563eb; }
        .chart-bars i:nth-child(2n) { height: 62%; }
        .screen-course { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 9px; color: #7b8799; font-size: 6px; }
        .screen-course b { grid-column: 1/-1; color: #142b4a; font-size: 7px; }
        .screen-course span { padding: 7px; background: #f4f7fc; border-radius: 4px; }
        .mobile-visual { background: #dfe4f7; }
        .phone-frame {
          position: absolute; width: 172px; height: 300px; left: 50%; top: 50%; transform: translate(-50%,-50%);
          padding: 8px; border: 4px solid #172b49; border-radius: 27px; background: #172b49;
          box-shadow: 0 20px 44px rgba(16,39,71,.3);
        }
        .phone-notch { position: absolute; z-index: 2; top: 7px; left: 50%; transform: translateX(-50%); width: 58px; height: 12px; border-radius: 0 0 9px 9px; background: #172b49; }
        .phone-ui { position: relative; height: 100%; overflow: hidden; padding: 21px 10px 8px; border-radius: 18px; background: #fff; }
        .phone-greeting { color: #142b4a; font-size: 10px; font-weight: 800; }
        .phone-greeting span { float: right; color: #2563eb; }
        .phone-subtitle { margin-top: 4px; color: #8491a4; font-size: 7px; }
        .phone-banner { margin-top: 12px; padding: 11px; border-radius: 9px; color: #fff; background: linear-gradient(135deg,#102747,#2563eb); }
        .phone-banner small, .phone-banner b, .phone-banner span { display: block; }
        .phone-banner small { color: #c6d9ff; font-size: 6px; letter-spacing: .7px; }
        .phone-banner b { margin-top: 6px; font-size: 12px; line-height: 1.2; }
        .phone-banner span { margin-top: 7px; color: #d9e5fb; font-size: 6px; }
        .phone-progress { height: 3px; margin-top: 7px; border-radius: 4px; background: rgba(255,255,255,.3); }
        .phone-progress i { display: block; width: 62%; height: 100%; border-radius: inherit; background: #fff; }
        .phone-section-title { display: flex; justify-content: space-between; margin: 14px 0 8px; color: #142b4a; font-size: 8px; font-weight: 800; }
        .phone-section-title span { color: #2563eb; font-size: 7px; }
        .phone-course { display: flex; align-items: center; gap: 8px; margin: 7px 0; padding: 7px; border: 1px solid #edf1f7; border-radius: 7px; }
        .course-art { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 7px; font-style: normal; font-size: 14px; }
        .art-blue { color: #2563eb; background: #eaf1ff; }
        .art-violet { color: #7958cf; background: #f0ebff; }
        .phone-course b, .phone-course small { display: block; }
        .phone-course b { color: #263c5b; font-size: 7px; }
        .phone-course small { margin-top: 3px; color: #8a96a8; font-size: 6px; }
        .phone-bottom { display: flex; justify-content: space-around; margin-top: 10px; padding-top: 7px; border-top: 1px solid #edf1f7; color: #7d8ba1; font-size: 11px; }

        .showcase-student-web { background: linear-gradient(145deg, #f9faff, #eef3ff); }
        .student-web-visual { background: #dce6f7; }
        .student-browser {
          position: absolute; left: 5%; right: 5%; top: 12%; bottom: 9%;
          overflow: hidden; border: 4px solid #fff; border-radius: 10px;
          background: #fff; box-shadow: 0 18px 42px rgba(16,39,71,.22);
        }
        .student-browser-top { height: 21px; display: flex; align-items: center; gap: 4px; padding: 0 8px; border-bottom: 1px solid #e9eef6; background: #fbfcfe; }
        .student-browser-top i { width: 5px; height: 5px; border-radius: 50%; background: #d4dce8; }
        .student-browser-top span { margin-left: 8px; color: #8995a8; font-size: 6px; }
        .student-browser-body { padding: 11px 12px; }
        .student-welcome small, .student-welcome b, .student-welcome span { display: block; }
        .student-welcome small { color: #2563eb; font-size: 6px; font-weight: 800; letter-spacing: .8px; }
        .student-welcome b { margin-top: 5px; color: #142b4a; font-size: 12px; }
        .student-welcome span { margin-top: 3px; color: #8390a4; font-size: 7px; }
        .student-web-progress { display: grid; grid-template-columns: repeat(3,1fr); gap: 5px; margin-top: 11px; }
        .student-web-progress div { padding: 7px 6px; border: 1px solid #e8eef7; border-radius: 5px; background: #fbfcff; }
        .student-web-progress small, .student-web-progress b { display: block; }
        .student-web-progress small { color: #8491a4; font-size: 5px; }
        .student-web-progress b { margin-top: 4px; color: #142b4a; font-size: 12px; }
        .student-web-course-title { display: flex; justify-content: space-between; margin: 12px 0 6px; color: #142b4a; font-size: 8px; font-weight: 800; }
        .student-web-course-title span { color: #2563eb; font-size: 6px; }
        .student-web-course { display: flex; align-items: center; gap: 7px; margin-top: 6px; padding: 7px; border: 1px solid #edf1f7; border-radius: 6px; }
        .student-course-art { width: 25px; height: 25px; flex: 0 0 25px; display: grid; place-items: center; border-radius: 6px; color: #2563eb; background: #eaf1ff; font-style: normal; font-size: 12px; }
        .student-course-art.purple { color: #7958cf; background: #f0ebff; }
        .student-web-course > span { min-width: 0; flex: 1; }
        .student-web-course b, .student-web-course small { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .student-web-course b { color: #263c5b; font-size: 6px; }
        .student-web-course small { margin-top: 3px; color: #8a96a8; font-size: 5px; }
        .student-web-course strong { color: #2563eb; font-size: 7px; }
        .student-web-course em { display: block; height: 3px; margin-top: 4px; border-radius: 4px; background: #e9eef7; }
        .student-web-course em i { display: block; width: 68%; height: 100%; border-radius: inherit; background: #2563eb; }
        .student-web-course:nth-last-child(1) em i { width: 42%; background: #8b72df; }
        @media (max-width: 1050px) {
          .showcase-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }

        .showcase-footnote { margin-top: 18px; color: #94a0b2; text-align: center; font-size: 10px; letter-spacing: .2px; }
        @media (max-width: 760px) {
          .product-showcase { padding: 68px 0; }
          .showcase-grid { grid-template-columns: 1fr; gap: 16px; }
          .showcase-heading { margin-bottom: 30px; text-align: left; }
          .showcase-heading p { margin-left: 0; }
          .showcase-copy { padding: 24px 22px 10px; }
          .showcase-copy h3 { font-size: 22px; }
          .showcase-visual { height: 290px; margin: 14px; }
          .web-screen { left: 4%; right: 4%; grid-template-columns: 58px 1fr; }
          .screen-sidebar { padding: 12px 7px; }
          .screen-sidebar i { width: 35px; }
          .screen-content { padding: 11px 9px; }
        }
        @media (max-width: 390px) {
          .showcase-visual { height: 255px; }
          .phone-frame { transform: translate(-50%,-50%) scale(.88); }
          .web-screen { top: 9%; bottom: 7%; }
        }

      `}</style>

      <div className="site">
        <header className="header">
          <div className="container header-inner">
            <a href="#home" className="brand" onClick={closeMenu}>
              EdTech SaaS
            </a>

            <button
              className="menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? "×" : "☰"}
            </button>

            <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
              <a href="#home" onClick={closeMenu}>
                Overview
              </a>
              <a href="#apps" onClick={closeMenu}>Web & mobile</a>
              <a href="#vision" onClick={closeMenu}>Product vision</a>
              <a href="#technology" onClick={closeMenu}>
                Technology
              </a>
              <a href="#contact" onClick={closeMenu}>
                Get in touch
              </a>
              <a
                className="nav-contact"
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.87 11.87 0 0 0 12.08 0C5.48 0 .12 5.36.12 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.2-1.63a11.94 11.94 0 0 0 5.87 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.52-8.42ZM12.08 21.8a9.88 9.88 0 0 1-5.03-1.37l-.36-.21-3.68.97.98-3.59-.24-.37a9.85 9.85 0 1 1 8.33 4.57Zm5.41-7.38c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.13 4.54.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.57-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z" />
                </svg>
                <span>Connect on WhatsApp</span>
              </a>
            </nav>
          </div>
        </header>

        <main>
          <section className="hero" id="home">
            <div className="container hero-grid">
              <div>
                <div className="eyebrow">An independent project · 2027</div>
                <h1>
                  Building a better way to <em>learn.</em>
                </h1>
                <p className="hero-copy">
                  I've been observing the EdTech industry and exploring how
                  modern technology and AI can create better learning
                  experiences and simplify educational management. I'm taking
                  this on as my next challenge: building an EdTech SaaS platform
                  from the ground up.
                </p>
                <div className="hero-actions">
                  <a
                    className="button-primary"
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {
                      <svg
                        className="whatsapp-icon"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          fill="currentColor"
                          d="M20.52 3.48A11.87 11.87 0 0 0 12.08 0C5.48 0 .12 5.36.12 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.2-1.63a11.94 11.94 0 0 0 5.87 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.52-8.42ZM12.08 21.8a9.88 9.88 0 0 1-5.03-1.37l-.36-.21-3.68.97.98-3.59-.24-.37a9.85 9.85 0 1 1 8.33 4.57Zm5.41-7.38c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.13 4.54.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.57-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z"
                        />
                      </svg>
                    }
                    Start a conversation
                  </a>
                  <a className="button-secondary" href="#vision">
                    Explore the concept
                  </a>
                </div>
                <div className="hero-notes">
                  <div className="hero-note">
                    FOCUS<strong>Education technology</strong>
                  </div>
                  <div className="hero-note">
                    PRODUCT<strong>Web + mobile apps</strong>
                  </div>
                  <div className="hero-note">
                    STATUS<strong>Early exploration</strong>
                  </div>
                </div>
              </div>

              <div>
                <div className="concept">
                  <div className="concept-top">
                    <div className="concept-brand">Learning, thoughtfully.</div>
                    <div className="concept-label">Product concept</div>
                  </div>
                  <div className="concept-body">
                    <aside className="concept-side">
                      <div className="concept-side-title">WORKSPACE</div>
                      <div className="concept-nav-item selected">Overview</div>
                      <div className="concept-nav-item">Courses</div>
                      <div className="concept-nav-item">Learners</div>
                      <div className="concept-nav-item">Assessments</div>
                      <div className="concept-nav-item">Insights</div>
                    </aside>
                    <div className="concept-main">
                      <div className="concept-heading">
                        <div>
                          <h2>Learning workspace</h2>
                          <p>A considered space for education teams.</p>
                        </div>
                        <span className="concept-tag">CONCEPT UI</span>
                      </div>
                      <div className="concept-summary">
                        <div className="summary-cell">
                          <span>Learning</span>
                          <strong>Courses</strong>
                        </div>
                        <div className="summary-cell">
                          <span>Community</span>
                          <strong>Learners</strong>
                        </div>
                        <div className="summary-cell">
                          <span>Evaluation</span>
                          <strong>Progress</strong>
                        </div>
                      </div>
                      <div className="concept-list">
                        <div className="concept-list-title">Platform areas</div>
                        <div className="concept-list-row">
                          <span>Course & content management</span>
                          <span className="concept-status">Learning</span>
                        </div>
                        <div className="concept-list-row">
                          <span>Student and educator workspace</span>
                          <span className="concept-status">People</span>
                        </div>
                        <div className="concept-list-row">
                          <span>Assessments and reporting</span>
                          <span className="concept-status">Insights</span>
                        </div>
                        <div className="concept-list-row">
                          <span>AI-assisted learning tools</span>
                          <span className="concept-status">AI</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="concept-caption">
                  EARLY PRODUCT DIRECTION · VISUAL CONCEPT, NOT A LIVE PRODUCT
                </div>
              </div>
            </div>
          </section>


          <section className="product-showcase" id="apps">
            <div className="container">
              <div className="showcase-heading">
                <span className="section-kicker">One platform · Two experiences</span>
                <h2>Designed for every learning moment.</h2>
                <p>A connected experience across the institution’s web workspace and the learner’s mobile app.</p>
              </div>

              <div className="showcase-grid">
                <article className="showcase-card showcase-web">
                  <div className="showcase-copy">
                    <span className="showcase-label">01 / WEB APPLICATION</span>
                    <h3>A complete workspace for institutions.</h3>
               <p>Manage courses, students, educators, assessments and performance from one centralized dashboard for modern educational institutions.</p>
                    <span className="showcase-platform">For administrators & educators</span>
                  </div>
                  <div className="showcase-visual web-visual">
                    <img
                      src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85"
                      alt="Modern laptop workspace representing the education web application"
                      loading="lazy"
                    />
                    <div className="web-screen">
                      <div className="screen-sidebar">
                        <span className="screen-brand">learn<span>space</span></span>
                        <i className="active"></i><i></i><i></i><i></i><i></i>
                      </div>
                      <div className="screen-content">
                        <div className="screen-topline"><b>Overview</b><span>Good morning, Admin</span></div>
                        <div className="screen-metrics">
                          <div><small>Total learners</small><strong>2,480</strong><em>↗ 12.8%</em></div>
                          <div><small>Active courses</small><strong>36</strong><em>↗ 4.2%</em></div>
                          <div><small>Completion</small><strong>84%</strong><em>↗ 8.1%</em></div>
                        </div>
                        <div className="screen-chart">
                          <div className="chart-heading">Learning activity <span>Last 7 days</span></div>
                          <div className="chart-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
                        </div>
                        <div className="screen-course"><b>Recently updated courses</b><span>UI Design Fundamentals</span><span>Introduction to Programming</span></div>
                      </div>
                    </div>
                  </div>
                </article>


                <article className="showcase-card showcase-student-web">
                  <div className="showcase-copy">
                    <span className="showcase-label">02 / STUDENT WEB PORTAL</span>
                    <h3>The complete learning experience, on the web.</h3>
                    <p>Students can access their courses, attend live classes, submit assignments, take exams and follow their progress from any browser.</p>
                    <span className="showcase-platform">For students · Desktop & laptop</span>
                  </div>
                  <div className="showcase-visual student-web-visual">
                    <img
                      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=85"
                      alt="Students learning together with digital resources"
                      loading="lazy"
                    />
                    <div className="student-browser">
                      <div className="student-browser-top"><i></i><i></i><i></i><span>learnspace.app / student</span></div>
                      <div className="student-browser-body">
                        <div className="student-welcome"><small>STUDENT DASHBOARD</small><b>Welcome back, Alex 👋</b><span>Pick up where you left off.</span></div>
                        <div className="student-web-progress"><div><small>COURSES IN PROGRESS</small><b>04</b></div><div><small>COMPLETED</small><b>12</b></div><div><small>LEARNING HOURS</small><b>28h</b></div></div>
                        <div className="student-web-course-title">Continue learning <span>View all →</span></div>
                        <div className="student-web-course"><i className="student-course-art">✳</i><span><b>Full Stack Web Development</b><small>Module 06 · React fundamentals</small><em><i></i></em></span><strong>68%</strong></div>
                        <div className="student-web-course"><i className="student-course-art purple">◈</i><span><b>UI & UX Design Principles</b><small>Module 03 · Design systems</small><em><i></i></em></span><strong>42%</strong></div>
                      </div>
                    </div>
                  </div>
                </article>

                <article className="showcase-card showcase-mobile">
                  <div className="showcase-copy">
                    <span className="showcase-label">02 / MOBILE APPLICATION</span>
                    <h3>Learning that moves with students.</h3>
                    <p>Give learners a simple mobile space to discover courses, watch lessons, take assessments and track progress.</p>
                    <span className="showcase-platform">For students · iOS & Android</span>
                  </div>
                  <div className="showcase-visual mobile-visual">
                    <img
                      src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85"
                      alt="Learner using digital technology for online education"
                      loading="lazy"
                    />
                    <div className="phone-frame">
                      <div className="phone-notch"></div>
                      <div className="phone-ui">
                        <div className="phone-greeting">Good morning, Alex <span>✦</span></div>
                        <div className="phone-subtitle">Ready to continue learning?</div>
                        <div className="phone-banner"><small>CONTINUE LEARNING</small><b>Product Design<br/>Essentials</b><span>Lesson 04 · 18 min left</span><div className="phone-progress"><i></i></div></div>
                        <div className="phone-section-title">Explore courses <span>See all</span></div>
                        <div className="phone-course"><i className="course-art art-blue">✳</i><span><b>Web Development</b><small>12 lessons · Beginner</small></span></div>
                        <div className="phone-course"><i className="course-art art-violet">◈</i><span><b>Creative Thinking</b><small>8 lessons · Intermediate</small></span></div>
                        <div className="phone-bottom"><i>⌂</i><i>▤</i><i>◷</i><i>◎</i></div>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
              <div className="showcase-footnote">Illustrative product direction · Final screens and features will evolve during development.</div>
            </div>
          </section>

          <section className="section vision" id="vision">
            <div className="container">
              <div className="section-heading">
                <div className="section-kicker">The product vision</div>
                <h2 className="section-title">
                  One connected ecosystem for education.
                </h2>
                <p className="section-description">
                  The idea is to bring the essential parts of an education
                  journey into one coherent platform — useful for learners,
                  educators and institutions.
                </p>
              </div>

              <div className="feature-grid">
                {features.map((feature) => (
                  <article className="feature-card" key={feature.number}>
                    <span className="feature-number">{feature.number}</span>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section technology" id="technology">
            <div className="container technology-layout">
              <div className="section-heading">
                <div className="section-kicker">The technology</div>
                <h2 className="section-title">
                  A practical foundation. Built to scale.
                </h2>
                <p className="section-description">
                  The planned stack brings together a robust backend, modern web
                  experience and a dedicated mobile application.
                </p>
              </div>
              <div className="technology-list">
                {technologies.map(({ name, detail, icon }) => (
                  <div className="technology-item" key={name}>
                    <div className="technology-icon" aria-hidden="true">
                      {icon === "ai" ? (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
                          <path d="m19 14 1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1L19 14Z" />
                        </svg>
                      ) : (
                        <img src={icon} alt="" loading="lazy" />
                      )}
                    </div>
                    <div className="technology-copy">
                      <strong>{name}</strong>
                      <span>{detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="contact-section" id="contact">
            <div className="container">
              <div className="contact-panel">
                <div>
                  <div className="section-kicker">Open to conversations</div>
                  <h2>Good ideas get better when they're shared.</h2>
                  <p>
                    If you're an educator, developer, founder or someone
                    interested in EdTech, AI or SaaS, I'd be glad to connect.
                    Suggestions, insights and collaboration opportunities are
                    welcome.
                  </p>
                </div>
                <div className="contact-actions">
                  <a
                    className="button-primary"
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {
                      <svg
                        className="whatsapp-icon"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          fill="currentColor"
                          d="M20.52 3.48A11.87 11.87 0 0 0 12.08 0C5.48 0 .12 5.36.12 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.2-1.63a11.94 11.94 0 0 0 5.87 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.52-8.42ZM12.08 21.8a9.88 9.88 0 0 1-5.03-1.37l-.36-.21-3.68.97.98-3.59-.24-.37a9.85 9.85 0 1 1 8.33 4.57Zm5.41-7.38c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.13 4.54.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.57-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z"
                        />
                      </svg>
                    }
                    WhatsApp me
                  </a>
                  <a
                    className="button-secondary"
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn profile ↗
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer>
          <div className="container footer-inner">
            <span>© 2027 · Independent EdTech SaaS initiative</span>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              Connect on LinkedIn ↗
            </a>
          </div>
        </footer>

        <a
          className="whatsapp-float"
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          aria-label="Connect on WhatsApp"
          title="Connect on WhatsApp"
        >
          {
            <svg
              className="whatsapp-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M20.52 3.48A11.87 11.87 0 0 0 12.08 0C5.48 0 .12 5.36.12 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.2-1.63a11.94 11.94 0 0 0 5.87 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.52-8.42ZM12.08 21.8a9.88 9.88 0 0 1-5.03-1.37l-.36-.21-3.68.97.98-3.59-.24-.37a9.85 9.85 0 1 1 8.33 4.57Zm5.41-7.38c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.13 4.54.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.57-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z"
              />
            </svg>
          }
        </a>
      </div>
    </>
  );
}

export default App;
