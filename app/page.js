import Avatar from "../components/Avatar";
import CopyButton from "../components/CopyButton";
import Effects from "../components/Effects";
import Particles from "../components/Particles";
import Typewriter from "../components/Typewriter";
import { profile, education, about, skills, contact } from "../lib/data";

const nav = [
  ["Home", "#home"],
  ["Education", "#education"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

const roles = ["an IT student", "a web developer in training", "a problem solver", "a curious builder"];
const d = (i, step = 90) => ({ "--d": `${i * step}ms` });

export default function Page() {
  return (
    <>
      <Particles />
      <Effects />

      <header className="topbar">
        <nav className="wrap nav" aria-label="Main">
          <a href="#home" className="brand">Yael Dizon</a>
          <ul>
            {nav.map(([t, h]) => (
              <li key={h}><a href={h}>{t}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section id="home" className="wrap hero">
          <div className="hero-text">
            <p className="hello" style={{ "--i": 0 }}>{profile.welcome}</p>
            <h1 style={{ "--i": 1 }}>{profile.name}</h1>
            <p className="role" style={{ "--i": 2 }}>
              I'm <Typewriter words={roles} />
            </p>
            <p className="intro" style={{ "--i": 3 }}>{profile.intro}</p>
            <div className="actions" style={{ "--i": 4 }}>
              <a className="btn primary" href="#contact">Get in touch</a>
              <a className="btn" href="https://github.com/dizonyael13-source" target="_blank" rel="noopener noreferrer">View GitHub</a>
            </div>
          </div>
          <Avatar initials="AYD" />
        </section>

        <section id="education" className="wrap section">
          <h2 data-reveal>Educational background</h2>
          <ol className="timeline">
            {education.map((e, i) => (
              <li key={e.school} className={e.current ? "current" : ""} data-reveal style={d(i, 110)}>
                <span className="period">{e.period}</span>
                <h3>{e.school}</h3>
                <p className="level">{e.level}</p>
                <p>{e.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="wrap section">
          <h2 data-reveal>About me</h2>
          <div className="about">
            <div data-reveal>
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div data-reveal style={d(2)}>
              <h3>Interests and hobbies</h3>
              <ul className="chips">
                {about.interests.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="wrap section">
          <h2 data-reveal>Skills</h2>
          <div className="skills">
            {skills.map((g, i) => (
              <div key={g.group} className="tilt" data-tilt data-reveal style={d(i, 120)}>
                <h3>{g.group}</h3>
                <ul className="chips solid">
                  {g.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="wrap section">
          <h2 data-reveal>Contact</h2>
          <p className="lead" data-reveal>The quickest way to reach me is by email. Use my school email for anything professional.</p>
          <ul className="contacts">
            {contact.map((c, i) => (
              <li key={c.label} className="tilt" data-tilt data-reveal style={d(i, 90)}>
                <div>
                  <span className="clabel">{c.label}</span>
                  <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{c.value}</a>
                  <span className="note">{c.note}</span>
                </div>
                {c.copy && <CopyButton text={c.raw || c.value} label={c.label} />}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="wrap footer">
        <p>© {new Date().getFullYear()} Andrie Yael Dizon. Built with Next.js.</p>
      </footer>
    </>
  );
}
