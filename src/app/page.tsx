import { profile, publications } from "@/data/profile";

export default function Home() {
  return (
    <main id="top">
      <header className="topbar">
        <a className="wordmark" href="#top">Abduljalal <span>Nadabo</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a><a href="#research">Research</a><a href="#about">About</a>
        </nav>
        <a className="nav-contact" href="#connect">Let’s connect <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span/> PHARMACIST <i/> VACCINOLOGIST <i/> GLOBAL HEALTH</p>
          <h1>Advancing vaccine innovation<span>.</span><br/><em>Strengthening health systems.</em></h1>
          <p className="hero-intro">{profile.summary}</p>
          <div className="hero-links">
            <a className="button-primary" href="#work">Explore selected work <span aria-hidden="true">↓</span></a>
            <a className="text-link" href="#connect">Discuss a collaboration <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-meta"><span>NIGERIA</span><span>RESEARCH / POLICY / IMPLEMENTATION</span></div>
        </div>
        <div className="hero-art" role="img" aria-label="Abstract scientific illustration representing vaccine research and global health">
          <div className="art-caption">SCIENCE INTO ACCESS <span>01 — 03</span></div>
          <div className="art-grid"/>
          <div className="art-ring ring-a"/><div className="art-ring ring-b"/>
          <div className="art-core"><div className="core-cross">+</div><div className="core-dot"/></div>
          <div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/>
          <div className="art-node node-a"/><div className="art-node node-b"/><div className="art-node node-c"/>
          <div className="art-label label-a">VACCINE<br/>PLATFORMS</div>
          <div className="art-label label-b">EVIDENCE → POLICY</div>
          <div className="art-coordinate">NIGERIA · GLOBAL HEALTH</div>
        </div>
        <div className="hero-bottom"><span>INDEPENDENT SCIENTIFIC PRACTICE</span><span>SCROLL TO EXPLORE <span aria-hidden="true">↓</span></span></div>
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
          <div className="expertise-layout"><h2>Across the<br/><em>vaccine journey.</em></h2><div className="expertise-copy"><p>Connecting discovery, regulation, safety and delivery so promising health technologies can reach the people who need them.</p><div className="expertise-tags">{profile.expertise.map((item) => <span key={item}>{item}<span aria-hidden="true">↗</span></span>)}</div><div className="experience-strip"><div className="experience-label">SELECTED APPOINTMENTS</div><div className="experience-grid">{profile.appointments.map((item) => <article className="experience-item" key={item.role}><span>{item.period}</span><strong>{item.role}</strong><small>{item.organisation}</small></article>)}</div></div></div></div>
        </div>
      </section>

      <section className="section research" id="research">
        <div className="section-kicker"><span>03 / RESEARCH RECORD</span><span>PUBLICATIONS & SCHOLARSHIP</span></div>
        <div className="section-heading"><h2>Research & writing<span>.</span></h2><p>Published work is separated from manuscripts still in review or preparation.</p></div>
        <div className="publication-list">
          {publications.slice(0, 4).map((item, index) => <article key={item.title}><span className="pub-index">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.venue} · {item.year}</p></div><span className="pub-status">{item.status}</span>{item.doi ? <a href={"https://doi.org/" + item.doi} target="_blank" rel="noreferrer" aria-label={"Open DOI for " + item.title}><span aria-hidden="true">↗</span></a> : <span/>}</article>)}
        </div>
        <p className="publication-summary">Also on record: 1 accepted paper · 2 manuscripts under review · 1 prepared for submission.</p>
      </section>

      <section className="profile-note">
        <div className="profile-note-icon" aria-hidden="true"><span className="profile-mark">✳</span></div>
        <div><span className="section-label">ACADEMIC FOUNDATION</span><h2>Training grounded in science.</h2><div className="education"><p><strong>University of Siena</strong><span>Master in Vaccinology and Drug Development · 110/110</span></p><p><strong>Stellenbosch University · African STARS Fellow</strong><span>Advanced and Translational Training · 2026</span></p><p><strong>Ahmadu Bello University</strong><span>Bachelor of Pharmacy</span></p></div></div>
      </section>

      <section className="connect" id="connect">
        <div className="connect-copy"><span className="section-label">OPEN TO COLLABORATION</span><h2>Let’s make the<br/><em>next step matter.</em></h2><p>Research partnerships, academic opportunities, technical advisory, speaking and global-health collaboration.</p><span className="location">Based in Nigeria · Working globally</span></div>
        <div className="contact-list">
          <a href={"mailto:" + profile.email + "?subject=Professional%20collaboration"}><span className="contact-mark" aria-hidden="true">✉</span><span><small>EMAIL</small>Start a conversation</span><span aria-hidden="true">↗</span></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><span className="contact-mark" aria-hidden="true">in</span><span><small>LINKEDIN</small>Professional profile</span><span aria-hidden="true">↗</span></a>
          <a href={profile.x} target="_blank" rel="noreferrer"><span className="contact-mark" aria-hidden="true">𝕏</span><span><small>X / TWITTER</small>@ajnadabo</span><span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <footer><a className="wordmark" href="#top">Abduljalal <span>Nadabo</span></a><span>Pharmacist · Vaccinologist · Nigeria</span><a href="#top">Back to top ↑</a><small>© {new Date().getFullYear()} Abduljalal Yusuf Nadabo</small></footer>
    </main>
  );
}