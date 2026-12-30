import Image from "next/image";
import Link from "next/link";
import approach from "./approach.module.css";
import glance from "./highlights.module.css";
import about from "./about.module.css";
import { PlatformCarousel } from "./platform-carousel";
import ecosystem from "./hero-ecosystem.module.css";
import { ArrowRight, ArrowUpRight, Bot, BrainCircuit, Check, ChevronRight, Cloud, Code2, Cpu, Database, HeartPulse, Layers3, MessagesSquare, MoveUpRight, ShieldCheck, Smartphone, Sparkles } from "lucide-react";
import { aiCapabilities, brand, engagement, highlights, industries, planning, portfolio, principles, process, quality, reasons, services, technologies } from "@/data/site";
import { ContactForm } from "@/components/contact-form";
import { FAQ, ServiceShowcase } from "@/components/interactive";

const A = ({href,children,outline=false}: {href:string,children:React.ReactNode,outline?:boolean}) => <Link className={`button ${outline ? "button-outline" : "button-primary"}`} href={href}>{children}<ArrowUpRight size={17}/></Link>;
export function SectionTitle({eyebrow,title,description,center=false}: {eyebrow?:string,title:string,description?:string,center?:boolean}) { return <div className={`section-heading ${center ? "center" : ""}`}>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{description && <p>{description}</p>}</div>; }

export function Hero() { return <section className="hero" id="top"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow hero-eyebrow">AI <i/> SOFTWARE <i/> PRODUCT ENGINEERING <i/> INNOVATION</span><h1>Think Beyond.<br/><span>Build Together.</span></h1><p className="hero-lead">{brand.statement}</p><div className="button-row"><A href="/contact">Let&apos;s Build Together</A><A href="/portfolio" outline>Explore Our Work</A></div></div><div className="hero-art" aria-label="Glassy infinity symbol with technology capability labels"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><span className="orbit-dot dot-one"/><span className="orbit-dot dot-two"/><span className="orbit-dot dot-three"/><div className="hero-sculpture">
  <Image src="/assets/hero/optical-infinity.webp" alt="A sculpted teal glass infinity loop with polished edges" fill preload sizes="(max-width: 760px) 88vw, 46vw" />
</div><div className="float-label label-ai"><Cpu size={23}/>AI Solutions</div><div className="float-label label-code"><Code2 size={23}/>Software<br/>Development</div><div className="float-label label-cloud"><Cloud size={23}/>Cloud &amp; DevOps</div><div className="float-label label-mobile"><Smartphone size={23}/>Web &amp; Mobile<br/>Apps</div></div></div><HeroEcosystem/></section>; }

const heroCapabilities = [
  { name: "AI & Intelligent Automation", icon: "ai-chip", service: "ai-development" },
  { name: "Web & Mobile Applications", icon: "code", service: "mobile-development" },
  { name: "Cloud & DevOps", icon: "cloud", service: "cloud-devops" },
  { name: "Enterprise Software", icon: "layers", service: "software-development" },
];

const platforms = [
  { name: "AWS" }, { name: "Google Cloud", icon: "googlecloud" },
  { name: "Microsoft Azure" }, { name: "Docker", icon: "docker" },
  { name: "React", icon: "react" }, { name: "Node.js", icon: "nodedotjs" },
];

function HeroEcosystem() {
  return (
    <div className={ecosystem.wrapper}>
      <nav className={ecosystem.capabilities} aria-label="Engineering capabilities">
        {heroCapabilities.map(({ name, icon, service }) => (
          <Link href={`/services/${service}`} key={service}>
            <span className={ecosystem.tile}>
              <Image src={`/assets/icons/${icon}.svg`} width={29} height={29} alt="" />
            </span>
            <span>{name}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        ))}
      </nav>
      <section className={ecosystem.tech} aria-labelledby="hero-tech-title">
        <div>
          <h2 id="hero-tech-title">Technology That Powers Modern Businesses</h2>
          <p>We leverage modern technologies and engineering practices to build reliable, scalable and future-ready digital products.</p>
        </div>
        <PlatformCarousel platforms={platforms} />
      </section>
    </div>
  );
}

export function AboutSection({ detail = false }: { detail?: boolean }) {
  return (
    <section id="about" aria-labelledby="about-heading" className={`section ${about.section}`}>
      <div className="container">
        <div className={about.layout}>
          <div className={about.story}>
            <span className="eyebrow">About Cosmian</span>
            <h2 id="about-heading">One team from idea to <em>launch.</em></h2>
            <p>We’re a product engineering company that brings design, software development and AI together under one roof.</p>
            <p>Since 2023, we’ve worked with startups and enterprises to understand how their teams work, build the tools they need and support those products as they grow.</p>
            <p>What should this product make easier for the people using it? We work through that question with your team, then use the answer to decide what to build first, where AI can help and how to test the result.</p>
            <A href={detail ? "/portfolio" : "/about"}>{detail ? "Explore our work" : "Get to know Cosmian"}</A>
          </div>
          <div className={about.poster}>
            <Image
              src="/assets/illustrations/about-computer-vision.webp"
              alt="Two engineers reviewing a computer vision model of a machine part."
              fill
              sizes="(max-width: 900px) 100vw, 46vw"
              className={about.photo}
            />
            <svg className={about.analysisOverlay} viewBox="0 0 1402 1122" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
              <g className={about.scanArea}>
                <path className={about.scanBeam} d="M994 267 L1255 226 L1255 244 L994 285 Z" />
              </g>
            </svg>
            <div className={about.imprint}><strong>COSMIAN</strong><span>Est. 2023</span></div>
          </div>
        </div>
        <div className={about.values}>
          {principles.map((principle, index) => {
            const Icon = [Sparkles, Layers3, MessagesSquare][index];
            return (
              <article key={principle.title}>
                <Icon size={22} aria-hidden="true" />
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HighlightsSection() {
  return (
    <section className={`section ${glance.section}`} aria-labelledby="glance-heading">
      <div className="container">
        <h2 id="glance-heading" className={glance.heading}>Cosmian at a glance</h2>
        <div className={glance.grid}>
          <div className={glance.founded}>
            <span>Established in</span>
            <strong>2023</strong>
          </div>
          {highlights.map(({ title, icon, description }) => (
            <article key={title} className={glance.fact}>
              <Image src={`/assets/icons/${icon}.svg`} width={28} height={28} alt="" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className={`section ${approach.section}`} aria-labelledby="approach-heading">
      <div className={`container ${approach.layout}`}>
        <div className={approach.intro}>
          <span className="eyebrow">Our approach</span>
          <h2 id="approach-heading">From the first conversation to <em>life after launch.</em></h2>
          <p>Every project starts with the people who will use it. Together, we decide what to build, test it against real needs and refine it as those needs change.</p>
          <A href="/contact">Let’s discuss your project</A>
        </div>
        <ol className={approach.timeline} aria-label="Product development stages">
          {process.map((step, index) => (
            <li key={step.title}>
              <span className={approach.marker} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div className={approach.detail}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ServicesSection() { return <section className="section services-section"><div className="container"><SectionTitle eyebrow="WHAT WE DO" title="Complete Technology Solutions for Every Stage of Growth" description="We combine AI innovation, software engineering and cloud technologies to help businesses build, launch and scale digital products."/><ServiceShowcase/></div><div className="services-marquee" aria-hidden="true"><div className="marquee-track">{[0,1].map(repeat => <div className="marquee-set" key={repeat}>{services.map(s => <span key={s.slug}>{s.title}<i>✦</i></span>)}</div>)}</div></div></section>; }

export function AISection() { return <section className="section ai-section"><div className="container"><div className="ai-intro"><SectionTitle eyebrow="AI-POWERED INNOVATION" title="Make Your Business Smarter with Custom AI Solutions" description="Bring intelligence into your business processes with AI solutions designed around your data, workflows and goals."/><p>We help businesses move beyond traditional automation with intelligent systems that understand information, interact with users and execute complex tasks.</p></div><div className="ai-layout"><div className="ai-visual"><Image src="/assets/illustrations/ai-solutions.webp" fill sizes="(max-width: 900px) 100vw, 45vw" alt="AI chip illustration" style={{objectFit:"contain"}}/><div className="ai-workflow" aria-label="Business data to AI engine to AI agent to intelligent business outcome"><span>Business Data</span><ChevronRight/><span>AI Engine</span><ChevronRight/><span>AI Agent</span><ChevronRight/><span>Intelligent Business Outcome</span></div></div><div className="ai-capabilities">{aiCapabilities.map((c,i) => <div key={c.title}><span>0{i+1}</span><div><h3>{c.title}</h3><p>{c.description}</p></div></div>)}</div></div><A href="/services/ai-development">Build Your AI Solution</A></div></section>; }

const industryIcons = [HeartPulse, Database, Layers3, ArrowRight, Layers3, Bot, Sparkles, Code2];
export function IndustriesSection() { return <section className="section industries-section"><div className="container"><SectionTitle eyebrow="INDUSTRIES WE SERVE" title="Technology Solutions Built Around Your Industry" description="Every industry has different challenges. We combine domain understanding and engineering expertise to build solutions that address specific business needs."/><div className="industry-grid">{industries.map((item,i) => { const Icon = industryIcons[i]; return <Link key={item.title} href={`/industries#industry-${i+1}`}><span className="industry-icon"><Icon size={25}/></span><span className="industry-index">0{i+1}</span><h3>{item.title}</h3><p>{item.description}</p><ArrowUpRight className="industry-arrow" size={19}/></Link>; })}</div><A href="/contact">Discuss Your Industry Requirements</A></div></section>; }

export function PortfolioSection({full=false}: {full?:boolean}) { return <section className="section portfolio-section"><div className="container"><SectionTitle eyebrow="OUR WORK" title="Ideas Engineered Into Digital Experiences" description="Explore selected software products and platforms built using modern engineering technologies."/><div className="portfolio-list">{(full ? portfolio : portfolio.slice(0,3)).map((p,i) => <article id={`project-${i+1}`} className="project-row" key={p.title}><div className={`project-visual visual-${p.visual}`}><div className="mock-window"><div className="mock-top"><span/><span/><span/><b>{p.status === "Concept" ? "Concept visual" : "Illustrative visual"}</b></div><div className="mock-content"><span className="mock-icon">{p.visual === "health" ? <HeartPulse size={35}/> : p.visual === "assistant" ? <Bot size={35}/> : <Layers3 size={35}/>}</span><div><small>{p.category}</small><strong>{p.title}</strong><span className="mock-lines"/><span className="mock-lines short"/></div></div><div className="mock-bottom"><span/><span/><span/></div></div></div><div className="project-copy"><span className="eyebrow">PROJECT 0{i+1} <span className="project-status">{p.status}</span></span><h3>{p.title}</h3><h4>{p.category}</h4><p>{p.description}</p>{p.capabilities.length > 0 && <ul className="project-capabilities">{p.capabilities.map(c => <li key={c}><Check size={15}/>{c}</li>)}</ul>}{p.technologies && <p className="project-stack"><strong>Technologies:</strong> {p.technologies}</p>}<Link className="text-link" href={`/portfolio#project-${i+1}`}>View project details <ArrowUpRight size={18}/></Link></div></article>)}</div>{!full && <A href="/portfolio">Explore All Projects</A>}</div></section>; }

export function TechnologiesSection() { return <section className="section technologies-section"><div className="container"><SectionTitle eyebrow="OUR TECHNOLOGY EXPERTISE" title="The Right Technology for Every Challenge" description="We work with modern programming languages, frameworks, platforms and infrastructure tools to develop secure, scalable and maintainable digital solutions."/><div className="technology-grid">{technologies.map((t,i) => <div key={t.title}><span className="small-number">0{i+1}</span><h3>{t.title}</h3><div className="tech-tags">{t.items.split(", ").map(item => <span key={item}>{item}</span>)}</div></div>)}</div><A href="/technologies">Explore Our Technology Expertise</A></div></section>; }

export function ReasonsSection() { return <section className="section reasons-section"><div className="container"><SectionTitle eyebrow="WHY COSMIAN" title="More Than Development. A Technology Partnership." description="We bring together product thinking, engineering expertise and modern technology to help businesses build with confidence."/><div className="reasons-grid">{reasons.map((r,i) => <div key={r.title}><span className="reason-icon">{i === 0 ? <BrainCircuit/> : i === 1 ? <Code2/> : i === 2 ? <Sparkles/> : i === 3 ? <ShieldCheck/> : i === 4 ? <MoveUpRight/> : <Layers3/>}</span><h3>{r.title}</h3><p>{r.description}</p></div>)}</div></div></section>; }

export function EngagementSection() { return <section className="section engagement-section"><div className="container"><SectionTitle eyebrow="WORK WITH US" title="Flexible Engagement Models for Your Business" description="Choose a collaboration model that aligns with your project requirements, timeline and internal capabilities."/><div className="engagement-grid">{engagement.map((e,i) => <div key={e.title}><span className="small-number">0{i+1} / 04</span><h3>{e.title}</h3><p>{e.description}</p><div><strong>Best for</strong><p>{e.best}</p></div></div>)}</div><A href="/contact">Find the Right Engagement Model</A></div></section>; }

export function QualitySection() { return <section className="section quality-section"><div className="container quality-layout"><SectionTitle eyebrow="ENGINEERING EXCELLENCE" title="Built with Quality at Every Step" description="We focus on delivering reliable software through structured development practices and continuous quality improvement."/><div>{quality.map((q,i) => <div className="quality-row" key={q.title}><span>0{i+1}</span><div><h3>{q.title}</h3><p>{q.description}</p></div><Check size={18}/></div>)}</div></div></section>; }

export function TestimonialsSection() { return <section className="section testimonial-section"><div className="container testimonial-layout"><SectionTitle eyebrow="CLIENT EXPERIENCES" title="Building Technology. Building Trust."/><div className="testimonial-statement"><span>“</span><p>Strong partnerships are built through collaboration, transparency and reliable delivery.</p><small>Genuine client feedback will be featured here when approved.</small></div></div></section>; }

export function PlanningSection() { return <section className="section planning-section"><div className="container"><SectionTitle eyebrow="PROJECT PLANNING" title="Clear Expectations. Thoughtful Planning." description="Every project is different. Development costs and timelines depend on product complexity, functionality, integrations, design requirements and technology choices."/><div className="planning-grid">{planning.map((p,i) => <div key={p.title}><span>0{i+1}</span><h3>{p.title}</h3><p>{p.description}</p></div>)}</div><A href="/contact">Get a Project Estimate</A></div></section>; }

export function FAQSection() { return <section className="section faq-section"><div className="container faq-layout"><SectionTitle eyebrow="FAQ" title="Everything You Need to Know Before Starting"/><FAQ/></div></section>; }

export function CTASection() { return <section className="section final-cta"><div className="container"><span className="eyebrow">LET&apos;S BUILD WHAT&apos;S NEXT</span><h2>Your Vision Deserves the Right Technology Partner.</h2><p>Let&apos;s turn your ideas into intelligent, scalable and impactful digital products.</p><p>Whether you&apos;re building a new product, modernizing existing software or exploring AI opportunities, COSMIAN is ready to help.</p><div className="button-row"><A href="/contact">Start Your Project</A><A href="/contact" outline>Talk to Our Experts</A></div></div></section>; }

export function ContactSection() { return <section className="section contact-section" id="contact"><div className="container"><SectionTitle eyebrow="LET'S CONNECT" title="Have an Idea? Let's Make It Happen." description="Tell us about your business challenge, product idea or technology requirements. Let's explore how we can build something meaningful together."/><div className="contact-layout"><ContactForm/><aside className="contact-aside"><div><span className="eyebrow">CONTACT DETAILS</span><h3>Let&apos;s start a conversation.</h3><p>Our official email and phone number will be added after verification.</p><dl><dt>Email</dt><dd>[Official Company Email]</dd><dt>Phone</dt><dd>[Official Company Number]</dd></dl></div><div id="locations"><span className="eyebrow">OFFICE LOCATIONS</span><p>Noida · Lucknow · Kanpur · Gurugram</p></div></aside></div></div></section>; }
