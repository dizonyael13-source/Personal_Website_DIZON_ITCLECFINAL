import AboutShowcase from "../components/AboutShowcase";
import Avatar from "../components/Avatar";
import Clock from "../components/Clock";
import ContactPanel from "../components/ContactPanel";
import EducationAccordion from "../components/EducationAccordion";
import Effects from "../components/Effects";
import Navbar from "../components/Navbar";
import Particles from "../components/Particles";
import QuickModal from "../components/QuickModal";
import SkillsExplorer from "../components/SkillsExplorer";
import { ToastProvider } from "../components/ToastContext";
import Typewriter from "../components/Typewriter";
import { profile, floatCards, marquee, education, aboutTabs, hobbies, skills, contact } from "../lib/data";

const nav = [
  ["Home", "#home"],
  ["Education", "#education"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

const roles = ["an IT student", "a web developer in training", "a problem solver", "a curious builder"];

export default function Page() {
  const band = [...marquee, ...marquee];
  return (
    <ToastProvider>
      <Particles />
      <Effects />

      <nav className="dots" aria-label="Sections">
        {nav.map(([t, h]) => (
          <a key={h} href={h} data-label={t} aria-label={t}><span /></a>
        ))}
      </nav>

      <Navbar links={nav} />

      <main>
        <section id="home" className="wrap hero">
          <div className="hero-text">
            <div style={{ "--i": 0 }}><Clock /></div>
            <h1 style={{ "--i": 1 }}>{profile.name}</h1>
            <p className="role" style={{ "--i": 2 }}>
              I&apos;m <Typewriter words={roles} />
            </p>
            <p className="intro" style={{ "--i": 3 }}>
              <strong>{profile.welcome}</strong> {profile.intro}
            </p>
            <div className="actions" style={{ "--i": 4 }}>
              <a className="btn primary" href="#skills">Explore skills</a>
              <QuickModal profile={profile} />
              <a className="btn" href="#contact">Get in touch</a>
            </div>
            <div className="socials" style={{ "--i": 5 }}>
              <a href="https://github.com/dizonyael13-source" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
                <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>
              </a>
              <a href="mailto:dizonyael13@gmail.com" aria-label="Email" title="Email">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <Avatar initials="AYD" />
            {floatCards.map((c, i) => (
              <div key={c.text} className={`fc fc${i + 1}`}>
                <span className="fc-tag">{c.tag}</span>
                {c.text}
              </div>
            ))}
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="track">
            {band.map((w, i) => (
              <span key={i}>{w}<i /></span>
            ))}
          </div>
        </div>

        <section id="education" className="wrap section">
          <h2 data-reveal>Educational background</h2>
          <p className="lead" data-reveal>Click any milestone to expand coursework and highlights.</p>
          <EducationAccordion items={education} />
        </section>

        <section id="about" className="wrap section">
          <h2 data-reveal>About &amp; hobbies</h2>
          <AboutShowcase tabs={aboutTabs} hobbies={hobbies} />
        </section>

        <section id="skills" className="wrap section">
          <h2 data-reveal>Skills</h2>
          <p className="lead" data-reveal>Filter by category, search, or hover/tap any card for details.</p>
          <SkillsExplorer items={skills} />
        </section>

        <section id="contact" className="wrap section">
          <h2 data-reveal>Contact</h2>
          <p className="lead" data-reveal>Copy an address directly or send a quick message below.</p>
          <ContactPanel links={contact} />
        </section>
      </main>

      <footer className="wrap footer">
        <p>© {new Date().getFullYear()} Andrie Yael Dizon. Built with Next.js.</p>
      </footer>
    </ToastProvider>
  );
}
