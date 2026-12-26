import { ArrowDownRight, ArrowUpRight, Dna, Microscope, ShieldCheck, Globe2, BookOpen, Network } from "lucide-react";
import { profile, publications } from "@/data/profile";

const icons = [Microscope, ShieldCheck, Network, Globe2, Dna, BookOpen];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Abduljalal Yusuf Nadabo home"><span>AYN</span><i>Scientific portfolio</i></a>
        <nav aria-label="Main navigation">
          <a href="#expertise">Expertise</a><a href="#work">Selected work</a><a href="#publications">Research</a><a href="#about">About</a>
        </nav>
        <a className="nav-cta" href="mailto:aejaynadabo@gmail.com">Start a conversation <ArrowUpRight size={14}/></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="pulse"/> PHARMACY · VACCINOLOGY · GLOBAL HEALTH</p>
            <h1>Advancing vaccine innovation.<br/><em>Strengthening health systems.</em></h1>
            <p className="intro">{profile.summary}</p>
            <div className="hero-actions"><a className="button button-dark" href="#work">Explore selected work <ArrowDownRight size={16}/></a><a className="text-link" href="#about">Discover the approach <ArrowUpRight size={15}/></a></div>
            <div className="hero-meta"><span>{profile.location}</span><span>Available for research & technical collaboration</span></div>
          </div>
          <div className="hero-art" aria-label="Abstract scientific illustration representing vaccine research and connected health systems">
            <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-orbit orbit-three"/>
            <div className="art-core"><Dna size={54} strokeWidth={1}/><span>VACCINE<br/>SYSTEMS</span></div>
            <span className="art-label label-a">01 / INNOVATION</span><span className="art-label label-b">02 / EVIDENCE</span><span className="art-label label-c">03 / DELIVERY</span>
            <div className="art-coordinate">10°31′ N<br/>07°26′ E</div>
          </div>
        </div>
        <div className="hero-bottom"><span>SCIENTIFIC PRACTICE / 01—06</span><span>FROM EVIDENCE TO IMPLEMENTATION <ArrowDownRight size={14}/></span></div>
      </section>

      <section className="evidence section-wrap">
        <div className="section-kicker"><span>01</span><span>Selected evidence</span><span className="rule"/></div>
        <div className="evidence-grid">{profile.evidence.map((item) => <article className="evidence-item" key={item.label}><strong>{item.value}</strong><h3>{item.label}</h3><p>{item.note}</p></article>)}</div>
      </section>

      <section className="expertise section-wrap" id="expertise">
        <div className="section-kicker"><span>02</span><span>Areas of work</span><span className="rule"/></div>
        <div className="section-heading"><h2>Connecting discovery<br/><em>to public health impact.</em></h2><p>Work across the research-to-delivery continuum—where scientific evidence, regulation and health systems meet.</p></div>
        <div className="expertise-grid">{profile.expertise.map((item, i) => { const Icon = icons[i]; return <article className="expertise-card" key={item.number}><div className="card-top"><span>{item.number}</span><Icon size={21} strokeWidth={1.4}/></div><h3>{item.title}</h3><p>{item.detail}</p></article>; })}</div>
      </section>

      <section className="work section-wrap" id="work">
        <div className="section-kicker"><span>03</span><span>Selected work</span><span className="rule"/></div>
        <div className="section-heading"><h2>Evidence in<br/><em>practice.</em></h2><p>Selected research and professional contributions. Each summary separates documented activity from its outputs and current status.</p></div>
        <div className="project-list">{profile.projects.map((project) => <article className="project" key={project.index}><div className="project-index">{project.index}</div><div className="project-main"><p className="project-category">{project.category}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="project-evidence">{project.evidence.map((e) => <span key={e}>{e}</span>)}</div></div><div className="project-status">{project.status}<ArrowUpRight size={16}/></div></article>)}</div>
      </section>

      <section className="publications section-wrap" id="publications">
        <div className="section-kicker"><span>04</span><span>Research record</span><span className="rule"/></div>
        <div className="section-heading"><h2>Research with<br/><em>transparent status.</em></h2><p>Publication records are grouped by their status in the academic CV. DOI links are provided where listed in the source CV.</p></div>
        <div className="publication-list">{publications.map((item, i) => <article className="publication" key={item.title}><span className="pub-number">{String(i+1).padStart(2,"0")}</span><div><h3>{item.title}</h3><p>{item.authors} · {item.venue} · {item.year}</p></div><div className="pub-end"><span className={item.status === "Peer-reviewed" ? "status status-published" : "status"}>{item.status}</span>{item.doi && <a href={`https://doi.org/${item.doi}`} target="_blank" rel="noreferrer" aria-label={`Open DOI for ${item.title}`}><ArrowUpRight size={17}/></a>}</div></article>)}</div>
      </section>

      <section className="about section-wrap" id="about">
        <div className="section-kicker"><span>05</span><span>Perspective</span><span className="rule"/></div>
        <div className="about-grid"><h2>Science matters<br/>when it <em>reaches people.</em></h2><div><p className="about-lead">A practice shaped by pharmaceutical science, vaccine research and the realities of health-system delivery.</p><p>From evidence synthesis on emerging vaccine technologies to immunisation logistics and regulatory questions, the work is grounded in a simple principle: innovation must be scientifically credible, context-aware and capable of serving communities.</p><div className="about-facts"><span>University of Siena <small>Master in Vaccinology & Drug Development · 110/110</small></span><span>Stellenbosch University <small>African STARS Advanced & Translational Training Fellowship</small></span></div></div></div>
      </section>

      <section className="contact section-wrap">
        <p className="eyebrow">RESEARCH · PARTNERSHIPS · TECHNICAL ADVISORY</p><h2>Let’s move evidence<br/><em>into action.</em></h2><a className="button button-light" href={`mailto:${profile.email}?subject=Research%20and%20technical%20collaboration`}>Connect with Abduljalal <ArrowUpRight size={16}/></a><span className="contact-email">{profile.email}</span>
      </section>

      <footer><a className="wordmark footer-mark" href="#home"><span>AYN</span><i>Scientific portfolio</i></a><p>Abduljalal Yusuf Nadabo · {profile.location}</p><a href="#home">Back to top ↑</a><small>Content based on the academic CV supplied for this portfolio. Last editorial review: December 2026.</small></footer>
    </main>
  );
}