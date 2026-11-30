import Avatar from "../components/Avatar";
import CopyButton from "../components/CopyButton";
import { profile, education, about, skills, contact } from "../lib/data";

const nav = [
  ["Home", "#home"],
  ["Education", "#education"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Page() {
  return (
    <>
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
            <p className="hello">{profile.welcome}</p>
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}, {profile.school}</p>
            <p className="intro">{profile.intro}</p>
            <div className="actions">
              <a className="btn primary" href="#contact">Get in touch</a>
              <a className="btn" href="https://github.com/dizonyael13-source" target="_blank" rel="noopener noreferrer">View GitHub</a>
            </div>
          </div>
          <Avatar initials="AYD" />
        </section>

        <section id="education" className="wrap section">
          <h2>Educational background</h2>
          <ol className="timeline">
            {education.map((e) => (
              <li key={e.school} className={e.current ? "current" : ""}>
                <span className="period">{e.period}</span>
                <h3>{e.school}</h3>
                <p className="level">{e.level}</p>
                <p>{e.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="wrap section">
          <h2>About me</h2>
          <div className="about">
            <div>
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div>
              <h3>Interests and hobbies</h3>
              <ul className="chips">
                {about.interests.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="wrap section">
          <h2>Skills</h2>
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group}>
                <h3>{g.group}</h3>
                <ul className="chips solid">
                  {g.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="wrap section">
          <h2>Contact</h2>
          <p className="lead">The quickest way to reach me is by email. Use my school email for anything professional.</p>
          <ul className="contacts">
            {contact.map((c) => (
              <li key={c.label}>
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
