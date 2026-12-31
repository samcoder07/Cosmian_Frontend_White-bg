import Image from "next/image";
import Link from "next/link";
import approach from "./approach.module.css";
import innovation from "./innovation.module.css";
import sectors from "./industries.module.css";
import { IndustriesGrid } from "./industries-grid";
import work from "./portfolio.module.css";
import { PortfolioGrid } from "./portfolio-showcase";
import stack from "./technologies.module.css";
import { TechnologiesShowcase } from "./technologies-showcase";
import why from "./reasons.module.css";
import { ReasonsShowcase } from "./reasons-showcase";
import studio from "./services.module.css";
import glance from "./highlights.module.css";
import about from "./about.module.css";
import { PlatformCarousel } from "./platform-carousel";
import ecosystem from "./hero-ecosystem.module.css";
import { ArrowUpRight, Bot, BrainCircuit, Check, ChevronDown, Cloud, Code2, Cpu, Database, Layers3, MessagesSquare, Smartphone, Sparkles } from "lucide-react";
import { aiCapabilities, brand, engagement, highlights, planning, portfolio, principles, process, quality, technologies } from "@/data/site";
import { ContactForm } from "@/components/contact-form";
import { FAQ, ServiceShowcase } from "@/components/interactive";

const A = ({ href, children, outline = false }: { href: string, children: React.ReactNode, outline?: boolean }) => <Link className={`button ${outline ? "button-outline" : "button-primary"}`} href={href}>{children}<ArrowUpRight size={17} /></Link>;
export function SectionTitle({ eyebrow, title, description, center = false }: { eyebrow?: string, title: string, description?: string, center?: boolean }) { return <div className={`section-heading ${center ? "center" : ""}`}>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{description && <p>{description}</p>}</div>; }

export function Hero() {
  return <section className="hero" id="top"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow hero-eyebrow">AI <i /> SOFTWARE <i /> PRODUCT ENGINEERING <i /> INNOVATION</span><h1>Think Beyond.<br /><span>Build Together.</span></h1><p className="hero-lead">{brand.statement}</p><div className="button-row"><A href="/contact">Let&apos;s Build Together</A><A href="/portfolio" outline>Explore Our Work</A></div></div><div className="hero-art" aria-label="Glassy infinity symbol with technology capability labels"><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><span className="orbit-dot dot-one" /><span className="orbit-dot dot-two" /><span className="orbit-dot dot-three" /><div className="hero-sculpture">
    <Image src="/assets/hero/optical-infinity.webp" alt="A sculpted teal glass infinity loop with polished edges" fill preload sizes="(max-width: 760px) 88vw, 46vw" />
  </div><div className="float-label label-ai"><Cpu size={23} />AI Solutions</div><div className="float-label label-code"><Code2 size={23} />Software<br />Development</div><div className="float-label label-cloud"><Cloud size={23} />Cloud &amp; DevOps</div><div className="float-label label-mobile"><Smartphone size={23} />Web &amp; Mobile<br />Apps</div></div></div><HeroEcosystem /></section>;
}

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
              src="/assets/illustrations/about-cosmian-team.webp"
              alt="Three Cosmian engineers and designers collaborating over product wireframes, system workflows, and UI designs."
              fill
              sizes="(max-width: 900px) 100vw, 46vw"
              className={about.photo}
            />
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

export function ServicesSection() {
  return (
    <section className={`section ${studio.section}`} aria-labelledby="services-heading">
      <div className="container">
        <div className={studio.intro}>
          <div>
            <span className="eyebrow">What we do</span>
            <h2 id="services-heading">Engineering for every <em>stage.</em></h2>
          </div>
          <p>From the first prototype to the infrastructure behind a live product, explore the services that fit your next release.</p>
        </div>
        <ServiceShowcase />
      </div>
    </section>
  );
}

const aiExamples = [
  { Icon: Sparkles, example: "Draft a product description from a catalog entry for an editor to review." },
  { Icon: Bot, example: "Turn a support request into a ticket and route it to the right team." },
  { Icon: Database, example: "Answer an employee’s policy question with a link to the relevant handbook passage." },
  { Icon: Layers3, example: "Extract invoice details and flag missing fields before approval." },
  { Icon: MessagesSquare, example: "Let customers check an order by chat or voice and hand off exceptions to a person." },
];

export function AISection() {
  return (
    <section className={`section ${innovation.section}`} aria-labelledby="innovation-heading">
      <div className="container">
        <div className={innovation.intro}>
          <div>
            <span className="eyebrow">AI-powered innovation</span>
            <h2 id="innovation-heading">Put AI to work in <em>your business.</em></h2>
          </div>
          <p>Give your team a faster way to find answers, handle repetitive tasks and turn business data into working tools.</p>
        </div>
        <div className={innovation.layout}>
          <figure className={innovation.demo}>
            <figcaption>Inside a knowledge assistant</figcaption>
            <div className={innovation.art}>
              <Image src="/assets/illustrations/knowledge-assistant.webp" alt="" fill sizes="(max-width: 760px) 92vw, (max-width: 1440px) 47vw, 660px" />
            </div>
            <p className={innovation.question}>“Where can I find our travel policy?”</p>
            <ol className={innovation.flow}>
              <li><span><Database size={18} /></span><div><strong>Find the source</strong><small>Search the employee handbook.</small></div></li>
              <li><span><BrainCircuit size={18} /></span><div><strong>Read the context</strong><small>Retrieve the passage about business travel.</small></div></li>
              <li><span><MessagesSquare size={18} /></span><div><strong>Return an answer</strong><small>Show the relevant section with a source link.</small></div></li>
            </ol>
          </figure>
          <div className={innovation.offerings}>
            {aiCapabilities.map((capability, index) => {
              const { Icon, example } = aiExamples[index];
              return (
                <details key={capability.title} name="ai-capability" className={innovation.item} open={index === 0}>
                  <summary><Icon size={21} aria-hidden="true" /><h3>{capability.title}</h3><ChevronDown size={17} aria-hidden="true" /></summary>
                  <div className={innovation.answer}><p>{capability.description}</p><p><strong>Example</strong> {example}</p></div>
                </details>
              );
            })}
            <A href="/services/ai-development">Explore AI development</A>
          </div>
        </div>
      </div>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section className={sectors.section} aria-labelledby="industries-heading">
      <div className={`container ${sectors.inner}`}>
        <div className={sectors.intro}>
          <div>
            <span className={sectors.eyebrow}>Industries we serve</span>
            <h2 id="industries-heading">Technology built around <em>your industry.</em></h2>
          </div>
          <div className={sectors.introSide}>
            <p>Every industry has different challenges. We combine domain understanding and engineering expertise to build solutions that address specific business needs.</p>
            <Link className={sectors.ctaPill} href="/contact">
              Get in touch
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <IndustriesGrid />
      </div>
    </section>
  );
}

export function PortfolioSection({ full = false }: { full?: boolean }) {
  return (
    <section className={work.section} aria-labelledby="portfolio-heading">
      <div className={`container ${work.inner}`}>
        <div className={work.intro}>
          <div>
            <span className={work.eyebrow}>Our work</span>
            <h2 id="portfolio-heading">
              Ideas engineered into <em>digital experiences.</em>
            </h2>
          </div>
          <div className={work.introSide}>
            <p>
              Explore selected web platforms, SaaS applications, and digital products
              designed and engineered across industries.
            </p>
            <span className={work.countBadge}>
              <i aria-hidden="true" />
              {String(portfolio.length).padStart(2, "0")} Featured Builds
            </span>
          </div>
        </div>

        <PortfolioGrid showLinks={!full} />
        {!full && (
          <div className={work.bottomCta}>
            <A href="/portfolio">Explore All Projects</A>
          </div>
        )}
      </div>
    </section>
  );
}

export function TechnologiesSection() {
  return (
    <section className={stack.section} aria-labelledby="technologies-heading">
      <div className="container">
        <div className={stack.intro}>
          <div>
            <span className={stack.eyebrow}>Our technology expertise</span>
            <h2 id="technologies-heading">
              The right technology for <em>every challenge.</em>
            </h2>
          </div>
          <div className={stack.introSide}>
            <p>
              We work with modern programming languages, frameworks, platforms, and
              infrastructure tools to develop secure, scalable, and maintainable digital
              solutions.
            </p>
            <span className={stack.countMeta}>
              <i aria-hidden="true" />
              {String(technologies.length).padStart(2, "0")} Core Disciplines
            </span>
          </div>
        </div>
        <TechnologiesShowcase />
        <div className={stack.bottomCta}>
          <A href="/technologies">Explore Our Technology Expertise</A>
        </div>
      </div>
    </section>
  );
}

export function ReasonsSection() {
  return (
    <section className={why.section} aria-labelledby="reasons-heading">
      <div className={`container ${why.inner}`}>
        <div className={why.intro}>
          <div>
            <span className={why.eyebrow}>Why Cosmian</span>
            <h2 id="reasons-heading">
              More than development. A <em>technology partnership.</em>
            </h2>
          </div>
          <div className={why.introSide}>
            <p>
              We bring together product thinking, engineering expertise, and modern
              technology to help businesses build with confidence.
            </p>
            <Link href="/contact" className={why.introLink}>
              Start a conversation
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <ReasonsShowcase />
      </div>
    </section>
  );
}

export function EngagementSection() { return <section className="section engagement-section"><div className="container"><SectionTitle eyebrow="WORK WITH US" title="Flexible Engagement Models for Your Business" description="Choose a collaboration model that aligns with your project requirements, timeline and internal capabilities." /><div className="engagement-grid">{engagement.map((e, i) => <div key={e.title}><span className="small-number">0{i + 1} / 04</span><h3>{e.title}</h3><p>{e.description}</p><div><strong>Best for</strong><p>{e.best}</p></div></div>)}</div><A href="/contact">Find the Right Engagement Model</A></div></section>; }

export function QualitySection() { return <section className="section quality-section"><div className="container quality-layout"><SectionTitle eyebrow="ENGINEERING EXCELLENCE" title="Built with Quality at Every Step" description="We focus on delivering reliable software through structured development practices and continuous quality improvement." /><div>{quality.map((q, i) => <div className="quality-row" key={q.title}><span>0{i + 1}</span><div><h3>{q.title}</h3><p>{q.description}</p></div><Check size={18} /></div>)}</div></div></section>; }

export function TestimonialsSection() { return <section className="section testimonial-section"><div className="container testimonial-layout"><SectionTitle eyebrow="CLIENT EXPERIENCES" title="Building Technology. Building Trust." /><div className="testimonial-statement"><span>“</span><p>Strong partnerships are built through collaboration, transparency and reliable delivery.</p><small>Genuine client feedback will be featured here when approved.</small></div></div></section>; }

export function PlanningSection() { return <section className="section planning-section"><div className="container"><SectionTitle eyebrow="PROJECT PLANNING" title="Clear Expectations. Thoughtful Planning." description="Every project is different. Development costs and timelines depend on product complexity, functionality, integrations, design requirements and technology choices." /><div className="planning-grid">{planning.map((p, i) => <div key={p.title}><span>0{i + 1}</span><h3>{p.title}</h3><p>{p.description}</p></div>)}</div><A href="/contact">Get a Project Estimate</A></div></section>; }

export function FAQSection() { return <section className="section faq-section"><div className="container faq-layout"><SectionTitle eyebrow="FAQ" title="Everything You Need to Know Before Starting" /><FAQ /></div></section>; }

export function CTASection() { return <section className="section final-cta"><div className="container"><span className="eyebrow">LET&apos;S BUILD WHAT&apos;S NEXT</span><h2>Your Vision Deserves the Right Technology Partner.</h2><p>Let&apos;s turn your ideas into intelligent, scalable and impactful digital products.</p><p>Whether you&apos;re building a new product, modernizing existing software or exploring AI opportunities, COSMIAN is ready to help.</p><div className="button-row"><A href="/contact">Start Your Project</A><A href="/contact" outline>Talk to Our Experts</A></div></div></section>; }

export function ContactSection() { return <section className="section contact-section" id="contact"><div className="container"><SectionTitle eyebrow="LET'S CONNECT" title="Have an Idea? Let's Make It Happen." description="Tell us about your business challenge, product idea or technology requirements. Let's explore how we can build something meaningful together." /><div className="contact-layout"><ContactForm /><aside className="contact-aside"><div><span className="eyebrow">CONTACT DETAILS</span><h3>Let&apos;s start a conversation.</h3><p>Our official email and phone number will be added after verification.</p><dl><dt>Email</dt><dd>[Official Company Email]</dd><dt>Phone</dt><dd>[Official Company Number]</dd></dl></div><div id="locations"><span className="eyebrow">OFFICE LOCATIONS</span><p>Noida · Lucknow · Kanpur · Gurugram</p></div></aside></div></div></section>; }
