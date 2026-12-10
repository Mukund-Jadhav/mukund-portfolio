import Image from "next/image";
import Link from "next/link";
import { site, projects, experience, howIWork } from "@/lib/content";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export default function Home() {
  return (
    <main id="top" className="site-shell">
      <nav className="site-nav">
        <Link href="#top" className="wordmark">MJ<span>.</span></Link>
        <div className="nav-links"><Link href="#work">Work</Link><Link href="#services">Services</Link><Link href="#about">About</Link></div>
        <a className="nav-contact" href="#contact">Let’s talk <span>↗</span></a>
      </nav>

      <section className="hero-section">
        <div className="hero-copy">
          <Eyebrow>Independent designer · Nashik, India</Eyebrow>
          <h1>Thoughtful digital experiences.<br /><span>Built to make a difference.</span></h1>
          <p className="hero-description">I’m {site.name}, a product and website designer working across ecommerce, AI-enabled products and digital experiences. I bring UX thinking, visual craft and hands-on front-end execution together.</p>
          <div className="hero-actions"><a className="button button-dark" href="#work">Explore selected work <span>↓</span></a><a className="text-link" href="#contact">Start a project ↗</a></div>
          <div className="hero-meta"><span><i className="availability-dot" /> Available for select projects</span><span>Product design · Websites · AI experiences</span></div>
        </div>
        <div className="hero-portrait-wrap">
          <div className="portrait-frame"><Image src={site.photo} alt={site.name} fill priority sizes="(max-width: 800px) 70vw, 360px" className="portrait-image" /></div>
          <div className="portrait-note"><span>Currently designing</span><strong>Useful things for real people.</strong></div>
          <span className="hero-orbit orbit-one" /><span className="hero-orbit orbit-two" />
        </div>
      </section>

      <section id="services" className="services-section section-block">
        <div className="section-heading"><Eyebrow>What I can help with</Eyebrow><h2>From the first idea<br />to the finished experience.</h2></div>
        <div className="service-grid">
          <article className="service-card service-web">
            <div className="service-index">01 / WEBSITE DESIGN & DEVELOPMENT</div><div className="service-symbol symbol-web"><span /><span /><span /></div>
            <h3>Websites that make<br />your business clearer.</h3>
            <p>Conversion-minded websites and ecommerce experiences designed around your brand, your customers and the way your business works.</p>
            <ul><li>Shopify storefronts</li><li>Framer websites</li><li>Landing pages & business sites</li><li>Responsive design and implementation</li></ul>
            <a href="#contact" className="service-link">Discuss a website project <span>↗</span></a>
          </article>
          <article className="service-card service-product">
            <div className="service-index">02 / PRODUCT & UI/UX DESIGN</div><div className="service-symbol symbol-product"><span /><span /><span /><span /></div>
            <h3>Products people can<br />understand and use.</h3>
            <p>Clear, considered product experiences for teams building apps, platforms and AI-powered services.</p>
            <ul><li>Mobile apps & SaaS</li><li>Dashboards and workflows</li><li>AI and conversational interfaces</li><li>Design systems & prototypes</li></ul>
            <a href="#contact" className="service-link">Discuss a product project <span>↗</span></a>
          </article>
        </div>
      </section>

      <section id="work" className="work-section section-block">
        <div className="section-topline"><div><Eyebrow>Selected projects</Eyebrow><h2>A mix of digital products<br />and business experiences.</h2></div><span className="section-count">SELECTED WORK</span></div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <Link key={project.slug} href={"/work/" + project.slug} className="project-card">
              <div className={"project-visual visual-" + project.slug}>
                <div className="project-visual-top"><span>{String(index + 1).padStart(2, "0")}</span><span>{project.category}</span></div>
                <div className="project-artwork"><span className="artwork-label">{project.short}</span><span className="artwork-caption">CASE STUDY</span></div>
                <div className="visual-footnote">Original project visuals to be added</div>
              </div>
              <div className="project-info"><div><h3>{project.short}</h3><p>{project.title}</p></div><span className="project-arrow">↗</span></div>
              <div className="project-meta"><span>{project.category}</span><span>{project.result}</span></div>
            </Link>
          ))}
        </div>
        <p className="work-note">Project covers are temporary editorial placeholders, not representations of the original client websites or product screens. Authentic work samples will replace them as they are recovered.</p>
      </section>

      <section className="approach-section section-block">
        <div className="approach-intro"><Eyebrow>How I work</Eyebrow><h2>Good design is more<br />than a good-looking screen.</h2></div>
        <div className="approach-list">{howIWork.map((item, index) => <article className="approach-row" key={item.label}><span className="approach-number">0{index + 1}</span><div><h3>{item.label}</h3><p>{item.text}</p></div></article>)}</div>
      </section>

      <section id="about" className="about-section section-block">
        <div className="about-label"><Eyebrow>A little about me</Eyebrow></div>
        <div className="about-copy">
          <h2>I connect design thinking with the details that make a product work.</h2>
          <p>My experience spans digital product design, ecommerce, web implementation, visual design and publishing production. That mix helps me see both the bigger experience and the practical details needed to ship it.</p>
          <div className="experience-list">{experience.slice(0, 4).map((item) => <div className="experience-item" key={item.company}><span>{item.years}</span><div><strong>{item.company}</strong><small>{item.title}</small></div></div>)}</div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <Eyebrow>Have something in mind?</Eyebrow><h2>Let’s make your next<br /><span>digital experience count.</span></h2>
        <p>Tell me what you’re building, what needs to improve, or where you’re stuck. We can take it from there.</p>
        <div className="contact-actions"><a className="button button-light" href={"mailto:" + site.email + "?subject=Let%27s%20discuss%20a%20project"}>Email me ↗</a><a className="contact-secondary" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a className="contact-secondary" href={site.behance} target="_blank" rel="noreferrer">Behance ↗</a></div>
        <div className="contact-bottom"><span>{site.location}</span><a href="#top">Back to top ↑</a></div>
      </section>
      <footer className="site-footer"><span>© {new Date().getFullYear()} {site.name}</span><span>Designed with intent. Built with care.</span></footer>
    </main>
  );
}
