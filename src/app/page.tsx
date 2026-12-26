import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Linkedin, Mail, Microscope, ShieldCheck, Globe2 } from "lucide-react";
import { profile, publications, manuscripts } from "@/data/profile";

export default function Home() {
  return (
    <main id="top">
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Abduljalal Yusuf Nadabo home">Abduljalal <span>Nadabo</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a><a href="#research">Research</a><a href="#about">About</a>
        </nav>
        <a className="nav-contact" href="#connect">Let’s connect <ArrowUpRight size={15}/></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span/> PHARMACIST <i/> VACCINOLOGIST <i/> GLOBAL HEALTH</p>
          <h1>Advancing vaccine innovation<span>.</span><br/><em>Strengthening health systems.</em></h1>
          <p className="hero-intro">{profile.summary}</p>
          <div className="hero-links">
            <a className="button-primary" href="#work">Explore selected work <ArrowDown size={16}/></a>
            <a className="text-link" href="#connect">Discuss a collaboration <ArrowUpRight size={16}/></a>
          </div>
          <div className="hero-meta"><span>NIGERIA</span><span>RESEARCH / POLICY / IMPLEMENTATION</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract scientific illustration representing vaccine research and global health">
          <div className="art-caption">SCIENCE INTO ACCESS <span>01 — 03</span></div>
          <div className="art-grid"/>
          <div className="art-ring ring-a"/><div className="art-ring ring-b"/>
          <div className="art-core"><div className="core-cross">+</div><div className="core-dot"/></div>
          <div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/>
          <div className="art-node node-a"/><div className="art-node node-b"/><div className="art-node node-c"/>
          <div className="art-label label-a">VACCINE<br/>PLATFORMS</div>
          <div className="art-label label-b">EVIDENCE → POLICY</div>
          <div className="art-coordinate">06° / 12° N · 08° / 04° E</div>
        </div>
        <div className="hero-bottom"><span>INDEPENDENT SCIENTIFIC PRACTICE</span><span>SCROLL TO EXPLORE <ArrowDown size={12}/></span></div>
      </section>

      <section className="evidence" aria-label="Selected evidence">
        <div className="evidence-lead"><span>THE WORK, IN NUMBERS</span><p>Selected evidence from research and health-system practice.</p></div>
        {profile.evidence.map((item) => <article className="evidence-item" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></article>)}
      </section>

      <section className="section work" id="work">
        <div className="section-kicker"><span>01 / SELECTED WORK</span><span>FROM RESEARCH TO DELIVERY</span></div>
        <div className="section-heading"><h2>Evidence, applied<span>.</span></h2><p>Three examples of research, policy and implementation work.</p></div>
        <div className="project-list">
          {profile.projects.map((project) => <article className="project" key={project.index}>
            <span className="project-number">{project.index}</span>
            <div className="project-main"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><div className="project-evidence">{project.evidence.map((item) => <span key={item}>{item}</span>)}</div></div>
            <span className="project-status">{project.status}</span>
          </article>)}
        </div>
      </section>

      <section className="expertise" id="about">
        <div className="expertise-inner">
          <div className="section-kicker"><span>02 / AREAS OF PRACTICE</span><span>CONNECTED DISCIPLINES</span></div>
          <div className="expertise-layout"><h2>Across the<br/><em>vaccine journey.</em></h2><div className="expertise-copy"><p>Connecting discovery, regulation, safety and delivery so promising health technologies can reach the people who need them.</p><div className="expertise-tags">{profile.expertise.map((item) => <span key={item}>{item}<ArrowUpRight size={12}/></span>)}</div></div></div>
        </div>
      </section>

      <section className="section research" id="research">
        <div className="section-kicker"><span>03 / RESEARCH RECORD</span><span>PUBLICATIONS & SCHOLARSHIP</span></div>
        <div className="section-heading"><h2>Research & writing<span>.</span></h2><p>Published work is separated from manuscripts still in review or preparation.</p></div>
        <div className="publication-list">
          {publications.map((item, index) => <article key={item.title}><span className="pub-index">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.venue} · {item.year}</p></div><span className="pub-status">{item.status}</span>{item.doi ? <a href={"https://doi.org/" + item.doi} target="_blank" rel="noreferrer" aria-label={"Open DOI for " + item.title}><ArrowUpRight size={17}/></a> : <span/>}</article>)}
        </div>
        <div className="manuscript-note"><span>IN PROGRESS</span>{manuscripts.map((item) => <p key={item.title}>{item.title} <small>{item.status}</small></p>)}</div>
      </section>

      <section className="profile-note">
        <div className="profile-note-icon"><Microscope size={22}/></div>
        <div><span className="section-label">ACADEMIC FOUNDATION</span><h2>Training grounded in science.</h2><div className="education"><p><strong>University of Siena</strong><span>Master in Vaccinology and Drug Development · 110/110</span></p><p><strong>Stellenbosch University · African STARS Fellow</strong><span>Advanced and Translational Training · 2026</span></p><p><strong>Ahmadu Bello University</strong><span>Bachelor of Pharmacy</span></p></div></div>
      </section>

      <section className="connect" id="connect">
        <div className="connect-copy"><span className="section-label">OPEN TO COLLABORATION</span><h2>Let’s make the<br/><em>next step matter.</em></h2><p>Research partnerships, academic opportunities, technical advisory, speaking and global-health collaboration.</p><span className="location"><Globe2 size={14}/> Based in Nigeria · Working globally</span></div>
        <div className="contact-list">
          <a href={"mailto:" + profile.email + "?subject=Professional%20collaboration"}><Mail size={18}/><span><small>EMAIL</small>Start a conversation</span><ArrowUpRight size={18}/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/><span><small>LINKEDIN</small>Professional profile</span><ArrowUpRight size={18}/></a>
          <a href={profile.x} target="_blank" rel="noreferrer"><Globe2 size={18}/><span><small>X / TWITTER</small>@ajnadabo</span><ArrowUpRight size={18}/></a>
        </div>
      </section>
      <footer><a className="wordmark" href="#top">Abduljalal <span>Nadabo</span></a><span>Pharmacist · Vaccinologist · Nigeria</span><a href="#top">Back to top ↑</a><small>© {new Date().getFullYear()} Abduljalal Yusuf Nadabo</small></footer>
    </main>
  );
}