import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import approach from "@/styles/approach.module.css";
import innovation from "@/styles/innovation.module.css";
import sectors from "@/styles/industries.module.css";
import { IndustriesGrid } from "./industries-grid";
import work from "@/styles/portfolio.module.css";
import { PortfolioGrid } from "./portfolio-showcase";
import stack from "@/styles/technologies.module.css";
import { TechnologiesShowcase } from "./technologies-showcase";
import why from "@/styles/reasons.module.css";
import models from "@/styles/engagement.module.css";
import { Compass, Milestone, UserRoundPlus, UsersRound } from "lucide-react";
import { ReasonsShowcase } from "./reasons-showcase";
import studio from "@/styles/services.module.css";
import glance from "@/styles/highlights.module.css";
import about from "@/styles/about.module.css";
import { PlatformCarousel } from "./platform-carousel";
import ecosystem from "@/styles/hero-ecosystem.module.css";
import { ArrowUpRight, Bot, BrainCircuit, ChevronDown, Cloud, Code2, Cpu, Database, Layers3, MessagesSquare, Smartphone, Sparkles } from "lucide-react";
import engineering from "@/styles/engineering.module.css";
import { aiCapabilities, brand, engagement, highlights, portfolio, principles, process, quality, technologies, heroCapabilities, platforms } from "@/data/site";

import { FAQ, ServiceShowcase } from "@/components/interactive";

const A = ({ href, children, outline = false }: { href: string, children: React.ReactNode, outline?: boolean }) => <Link className={`button ${outline ? "button-outline" : "button-primary"}`} href={href}>{children}<ArrowUpRight size={17} /></Link>;
export function SectionTitle({ eyebrow, title, description, center = false }: { eyebrow?: string, title: string, description?: string, center?: boolean }) { return <div className={`section-heading ${center ? "center" : ""}`}>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{description && <p>{description}</p>}</div>; }

export function Hero() {
  return <section className="hero" id="top"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow hero-eyebrow">AI <i /> SOFTWARE <i /> PRODUCT ENGINEERING <i /> INNOVATION</span><h1>Think Beyond.<br /><span>Build Together.</span></h1><p className="hero-lead">{brand.statement}</p><div className="button-row"><A href="/contact">Let&apos;s Build Together</A><A href="/portfolio" outline>Explore Our Work</A></div></div><div className="hero-art" aria-label="Glassy infinity symbol with technology capability labels"><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><span className="orbit-dot dot-one" /><span className="orbit-dot dot-two" /><span className="orbit-dot dot-three" /><div className="hero-sculpture">
    <Image src="/assets/hero/optical-infinity.webp" alt="A sculpted teal glass infinity loop with polished edges" fill preload sizes="(max-width: 760px) 88vw, 46vw" />
  </div><div className="float-label label-ai"><Cpu size={23} />AI Solutions</div><div className="float-label label-code"><Code2 size={23} />Software<br />Development</div><div className="float-label label-cloud"><Cloud size={23} />Cloud &amp; DevOps</div><div className="float-label label-mobile"><Smartphone size={23} />Web &amp; Mobile<br />Apps</div></div></div><HeroEcosystem /></section>;
}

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
          {principles.map((principle) => {
            const Icon = capabilityIcons[principle.icon] ?? Sparkles;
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

const capabilityIcons: Record<string, LucideIcon> = { Sparkles, Bot, Database, Layers3, MessagesSquare };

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
              const { example } = capability;
              const Icon = capabilityIcons[capability.icon] ?? Sparkles;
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

const modelIcons: Record<string, LucideIcon> = { Milestone, UsersRound, UserRoundPlus, Compass };

export function EngagementSection() {
  return (
    <section className={models.section} aria-labelledby="engagement-heading">
      <svg className={models.wave} viewBox="0 0 900 220" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="engagement-wave">
            <stop stopColor="#0877b9" />
            <stop offset=".52" stopColor="#03cda5" />
            <stop offset="1" stopColor="#0877b9" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#engagement-wave)">
          {Array.from({ length: 30 }, (_, i) => (
            <path key={i} d={`M0 ${20 + i * 6} C280 ${340 - i * 8} 435 ${-110 + i * 11} 900 190`} />
          ))}
        </g>
      </svg>
      <div className={`container ${models.layout}`}>
        <div className={models.intro}>
          <span>Work with us</span>
          <h2 id="engagement-heading">Choose how we <em>work together.</em></h2>
          <p>Explore four ways to work with Cosmian, from a single project to a dedicated engineering team.</p>
        </div>
        <div className={models.list}>
          {engagement.map((model, index) => {
            const Icon = modelIcons[model.icon] ?? Compass;
            return (
              <details key={model.title} name="engagement" open={index === 0}>
                <summary>
                  <span className={models.icon}><Icon size={23} strokeWidth={1.7} aria-hidden="true" /></span>
                  {model.title}
                  <span className={models.toggle} aria-hidden="true" />
                </summary>
                <div className={models.copy}>
                  <p>{model.description}</p>
                  <p><strong>Best for</strong> {model.best}</p>
                </div>
              </details>
            );
          })}
        </div>
        <div className={models.action}><A href="/contact">Discuss your project</A></div>
      </div>
    </section>
  );
}

const practiceDiagrams: Record<string, React.ReactNode> = {
  iteration: <g>
    <path d="M38 30A26 26 0 0 1 85 28l-1-10m1 10-10-2M82 50A26 26 0 0 1 35 52l1 10m-1-10 10 2" />
    <path className={engineering.accent} d="M45 40l15-9 15 9-15 9z" />
    <circle cx="35" cy="40" r="3" /><circle cx="85" cy="40" r="3" />
  </g>,
  layers: <g>
    <path d="M26 49l34 17 34-17-34-17z" />
    <path className={engineering.accent} d="M26 39l34 17 34-17-34-17z" />
    <path d="M26 29l34 17 34-17-34-17zM54 25l-7 4 7 4m12-8 7 4-7 4m-4-10-4 12" />
  </g>,
  testing: <g>
    <rect x="25" y="15" width="64" height="48" rx="7" />
    <path d="M25 28h64M33 22h1m5 0h1m5 0h1M35 39h23M35 46h17m-17 7h10" />
    <circle className={engineering.accent} cx="79" cy="51" r="17" />
    <path d="M71 51l6 6 10-12" />
  </g>,
  pipeline: <g>
    <path d="M17 40h86M36 40c12 0 6-19 18-19h12c12 0 6 19 18 19M36 40c12 0 6 19 18 19h12c12 0 6-19 18-19" />
    <circle cx="20" cy="40" r="6" /><circle cx="100" cy="40" r="6" />
    <circle cx="60" cy="21" r="5" /><circle cx="60" cy="59" r="5" />
    <rect className={engineering.accent} x="48" y="30" width="24" height="20" rx="5" />
    <path d="M55 40h10m-4-4 4 4-4 4" />
  </g>,
  security: <g>
    <path d="M60 10Q72 19 85 20V36Q85 57 60 70Q35 57 35 36V20Q48 19 60 10Z" />
    <path className={engineering.accent} d="M60 17Q70 24 79 25V36Q79 53 60 63Q41 53 41 36V25Q50 24 60 17Z" />
    <path d="M54 37v-4a6 6 0 0 1 12 0v4" />
    <rect x="50" y="37" width="20" height="15" rx="3" /><path d="M60 43v3" />
  </g>,
  monitoring: <g>
    <circle cx="60" cy="40" r="28" strokeDasharray="3 5" />
    <circle className={engineering.accent} cx="60" cy="40" r="21" />
    <path fill="none" d="M20 41h27l5-9 8 20 7-25 6 14h27" />
    <circle cx="20" cy="41" r="3" /><circle cx="100" cy="41" r="3" />
  </g>,
};

export function QualitySection() {
  return (
    <section className={engineering.section} aria-labelledby="quality-title">
      <div className={`container ${engineering.inner}`}>
        <span className={engineering.label}>Engineering excellence</span>
        <h2 id="quality-title">Quality at <em>every step.</em></h2>
        <p>From the first sprint through launch and ongoing support, these six practices guide how we build and maintain your software.</p>
        <div className={engineering.grid}>
          {quality.map((practice) => (
            <article key={practice.title}>
              <svg viewBox="0 0 120 80" aria-hidden="true">{practiceDiagrams[practice.diagram]}</svg>
              <h3>{practice.title}</h3>
              <p>{practice.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export { TestimonialsSection } from "./client-experiences";

export { PlanningSection } from "./project-planning";

export function FAQSection() { return <section className="section faq-section"><div className="container faq-layout"><SectionTitle eyebrow="FAQ" title="Everything You Need to Know Before Starting" /><FAQ /></div></section>; }

export { CTASection } from "./build-next";

export { ContactSection } from "./contact-section";
