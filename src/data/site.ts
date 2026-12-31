export const brand = {
  name: "COSMIAN TECHNOLOGIES",
  tagline: "Think Beyond. Build Beyond.",
  statement: "We turn bold ideas into intelligent technology, shaping a smarter and more connected future.",
  secondary: "Your Vision. Our Technology. Extraordinary Results.",
};

export const navigation = [
  ["Home", "/"], ["Services", "/services"], ["Solutions", "/solutions"],
  ["Industries", "/industries"], ["Portfolio", "/portfolio"],
  ["Technologies", "/technologies"], ["About Us", "/about"],
  ["Blog", "/blog"], ["Contact Us", "/contact"],
] as const;

export const serviceMenus = [
  { title: "AI & Intelligent Solutions", href: "/services/ai-development", links: ["Artificial Intelligence Development", "Generative AI Development", "AI Agent Development", "RAG Development", "AI Chatbot Development", "LLM Integration", "AI Workflow Automation"] },
  { title: "Web & Software Development", href: "/services/software-development", links: ["Custom Software Development", "Web Application Development", "Enterprise Software Development", "SaaS Product Development", "API Development & Integration", "Legacy Application Modernization"] },
  { title: "Mobile Development", href: "/services/mobile-development", links: ["Android App Development", "iOS App Development", "Cross-Platform Development", "Flutter Development", "React Native Development"] },
  { title: "Cloud & Engineering", href: "/services/cloud-devops", links: ["Cloud Solutions", "AWS Development", "DevOps & CI/CD", "Docker & Kubernetes", "Database Architecture", "Software Testing & QA"] },
];

export const solutions = ["AI-Powered Business Solutions", "Enterprise Application Solutions", "SaaS Product Solutions", "Business Process Automation", "Custom CRM & ERP Solutions", "Digital Transformation", "AI-Powered Customer Support"];

export const principles = [
  { title: "Innovation with Purpose", description: "We use emerging technologies to solve meaningful business problems and create measurable value." },
  { title: "Engineering Excellence", description: "We focus on clean architecture, reliable development practices, security and long-term scalability." },
  { title: "Collaborative Partnership", description: "We work closely with clients, maintain transparent communication and align technology decisions with business objectives." },
];
export const highlights = [
  { title: "Product engineering", icon: "code", description: "We design and build web, mobile and enterprise software around the people who use it." },
  { title: "Applied AI", icon: "brain", description: "We use AI to help teams search documents, automate workflows and make sense of their data." },
  { title: "Full product lifecycle", icon: "layers", description: "Our team works with you through discovery, design, development, launch and ongoing support." },
  { title: "Industry expertise", icon: "globe", description: "Our work spans healthcare, financial services, education, retail and enterprise operations." },
];
export const process = [
  { title: "Discover", description: "We map how your users work today and agree on the problem the product needs to solve." },
  { title: "Plan & Design", description: "We turn those findings into user flows, a technical design and a roadmap for the first release." },
  { title: "Engineer", description: "Our engineers build the core workflows and connect them to the systems your team already uses." },
  { title: "Test & Validate", description: "We test the journeys users rely on and check performance and security before release." },
  { title: "Deploy & Launch", description: "We configure the production environment and coordinate the rollout with your team." },
  { title: "Support & Scale", description: "After launch, we maintain the software and use feedback to guide improvements as usage grows." },
];

export const services = [
  { number: "01", slug: "ai-development", title: "Artificial Intelligence & Automation", description: "Build intelligent systems that improve efficiency, automate workflows and unlock new business opportunities.", capabilities: ["Generative AI Development", "AI Agent Development", "Multi-Agent Systems", "Retrieval-Augmented Generation (RAG)", "Large Language Model Integration", "AI Chatbots & Virtual Assistants", "AI Voice Agents", "Intelligent Workflow Automation", "Document Intelligence", "Machine Learning & Predictive Analytics", "Natural Language Processing", "AI Integration & Consulting"], cta: "Explore AI Solutions", image: "/assets/services/service-ai-development.webp" },
  { number: "02", slug: "software-development", title: "Product & Software Engineering", description: "Transform ideas into scalable software products designed around real business requirements.", capabilities: ["Custom Software Development", "Web Application Development", "Enterprise Application Development", "SaaS Product Development", "MVP Development", "API Development & Integration", "CRM & ERP Development", "Legacy System Modernization", "E-Commerce Development", "Software Architecture", "Application Maintenance"], cta: "Explore Product Engineering", image: "/assets/services/service-software-development.webp" },
  { number: "03", slug: "mobile-development", title: "Mobile Application Development", description: "Create seamless mobile experiences for customers, employees and business operations.", capabilities: ["Android Application Development", "iOS Application Development", "Flutter Development", "React Native Development", "Cross-Platform Applications", "Mobile API Integration", "Payment Integration", "Mobile Application Testing", "App Deployment & Maintenance"], cta: "Explore Mobile Solutions", image: "/assets/illustrations/analytics-dashboard.webp" },
  { number: "04", slug: "cloud-devops", title: "Cloud & DevOps Engineering", description: "Build secure, scalable and automated infrastructure for modern applications.", capabilities: ["Cloud Architecture & Consulting", "AWS Development", "Azure Cloud Solutions", "Docker & Containerization", "Kubernetes Orchestration", "CI/CD Pipeline Automation", "Infrastructure as Code", "Server & Infrastructure Management", "Cloud Migration", "Application Monitoring", "DevSecOps Practices"], cta: "Explore Cloud Solutions", image: "/assets/services/service-cloud-devops.webp" },
  { number: "05", slug: "ui-ux-quality-engineering", title: "UI/UX Design & Quality Engineering", description: "Create intuitive digital experiences supported by reliable software quality.", capabilities: ["UI/UX Research & Design", "Website & Application Design", "Design Systems", "Responsive Interface Development", "Manual Testing", "Automation Testing", "API Testing", "Performance Testing", "Security Testing", "Quality Assurance"], cta: "Explore Design & QA", image: "/assets/illustrations/about-cosmian-team.webp" },
];

export const aiCapabilities = [
  { title: "Generative AI Applications", description: "Build AI-powered applications that generate content, understand context and assist users." },
  { title: "Custom AI Agents", description: "Develop intelligent agents that can understand instructions, use tools, interact with APIs and complete business tasks." },
  { title: "RAG & Enterprise Knowledge Systems", description: "Connect AI models with your internal documents, databases and knowledge sources to provide relevant, context-aware responses." },
  { title: "AI Workflow Automation", description: "Automate repetitive business processes using intelligent agents, integrations and workflow orchestration." },
  { title: "Conversational AI", description: "Build intelligent chat and voice experiences for customer support, internal assistance and business communication." },
];

export const industries = [
  { title: "Healthcare & Telemedicine", menu: "Healthcare & Telemedicine", description: "Digital healthcare platforms, patient management systems, appointment scheduling and healthcare workflow automation.", icon: "heart" },
  { title: "Banking & FinTech", menu: "Banking & FinTech", description: "Digital financial platforms, payment integrations, lending systems, financial dashboards and secure transaction workflows.", icon: "bank" },
  { title: "Education & E-Learning", menu: "Education & E-Learning", description: "Learning management systems, student portals, digital classrooms and intelligent learning experiences.", icon: "book" },
  { title: "E-Commerce & Retail", menu: "E-Commerce & Retail", description: "Online marketplaces, commerce platforms, inventory management and order automation.", icon: "bag" },
  { title: "Real Estate", menu: "Real Estate & Property", description: "Property listing platforms, lead management, property management systems and digital customer experiences.", icon: "building" },
  { title: "HRMS & Workforce Management", menu: "HRMS & Workforce Management", description: "Employee management systems, attendance, payroll workflows, recruitment and HR automation.", icon: "users" },
  { title: "Media & Entertainment", menu: "Media & Entertainment", description: "Content management platforms, subscription systems and digital media applications.", icon: "play" },
  { title: "Enterprise & Business Operations", menu: "Business & Enterprise", description: "Custom enterprise applications, workflow automation, reporting dashboards and business management systems.", icon: "layers" },
];

export const portfolio = [
  {
    title: "UBTEO",
    category: "Real Estate & Brokerage Platform",
    tag: "Real Estate",
    description: "A modern real estate web platform for residential, commercial, investment, and leasing discovery across Metro Detroit.",
    status: "Real project",
    image: "/assets/projects/ubteo.webp",
    capabilities: ["Property Listings & Search", "Buy, Sell & Leasing Flows", "Pre-Approval Callouts", "Broker Portfolio Showcase"],
    technologies: "React.js, Next.js, Responsive UI",
    visual: "realestate",
  },
  {
    title: "IndiaAI",
    category: "National AI Ecosystem Portal",
    tag: "AI Ecosystem",
    description: "A digital platform highlighting AI innovation programs, research fellowships, compute initiatives, and ecosystem resources.",
    status: "Featured project",
    image: "/assets/projects/indiaai.webp",
    capabilities: ["Fellowship Discovery & CTAs", "Ecosystem & Sector Navigation", "Structured Resource Hub", "Multi-Pillar Content Portal"],
    technologies: "Web Platform, CMS Architecture, Responsive Design",
    visual: "ai",
  },
  {
    title: "AIMS2Health",
    category: "Healthcare & Telemedicine Platform",
    tag: "HealthTech",
    description: "A patient-centric telemedicine platform simplifying doctor consultations, second opinions, family management, and appointment scheduling.",
    status: "Real project",
    image: "/assets/projects/aims2health.webp",
    capabilities: ["Patient & Doctor Portals", "Appointment Scheduling", "Online Payment Integration", "Video Consultation Workflow"],
    technologies: "React.js, Node.js, Express.js, MySQL, Razorpay, Zoom Integration",
    visual: "health",
  },
  {
    title: "Times Drive",
    category: "Automotive Media & Web Stories",
    tag: "Media",
    description: "A high-engagement automotive storytelling platform built for fast photo stories, vehicle comparisons, and video discovery.",
    status: "Featured project",
    image: "/assets/projects/timesdrive.webp",
    capabilities: ["Interactive Web Stories", "Video Feed Integration", "Category Navigation", "Dark-Mode Editorial UI"],
    technologies: "Modern Frontend, Media CMS, Performance Optimization",
    visual: "media",
  },
  {
    title: "PowerFiling",
    category: "FinTech & Tax Filing Platform",
    tag: "FinTech",
    description: "An online income tax filing platform streamlining ITR preparation, CA-reviewed returns, and compliance tracking for taxpayers.",
    status: "Featured project",
    image: "/assets/projects/powerfiling.webp",
    capabilities: ["Guided ITR Filing Flow", "Return Summary Dashboard", "Category-Based Filing Services", "Secure Compliance UX"],
    technologies: "Web Application, Dashboard UI, Workflow Automation",
    visual: "tax",
  },
  {
    title: "Brevettidon",
    category: "BizTech Value Creation Exchange",
    tag: "Enterprise",
    description: "A corporate advisory and technology sourcing platform showcasing digital twin operating models, offerings, and industry experience.",
    status: "Real project",
    image: "/assets/projects/brevittidon.webp",
    capabilities: ["Enterprise Service Architecture", "Leadership & Testimonials", "Industry Experience Showcase", "Lead Inquiry Flows"],
    technologies: "Custom Web Platform, Responsive Frontend",
    visual: "enterprise",
  },
  {
    title: "Sashakti",
    category: "Women Empowerment & E-Learning",
    tag: "EdTech",
    description: "An inclusive multilingual platform enabling skill education, structured courses, community forums, and economic empowerment programs.",
    status: "Real project",
    image: "/assets/projects/sashakti.webp",
    capabilities: ["Course & Learning Modules", "Multilingual Support", "Community Forum", "Program Onboarding"],
    technologies: "Web Platform, Learning Workflows, Responsive UI",
    visual: "edtech",
  },
  {
    title: "CREDIN",
    category: "Agri-FinTech & Cattle Finance",
    tag: "Agri-FinTech",
    description: "A simple, accessible lending and embedded cattle insurance platform designed to help dairy farmers grow their herds and income.",
    status: "Real project",
    image: "/assets/projects/credin.webp",
    capabilities: ["Cattle Loan Onboarding", "Embedded Insurance Flows", "Mobile App Promotion", "Clear Farmer-First UX"],
    technologies: "Web Application, Responsive UI, FinTech Workflows",
    visual: "fintech",
  },
];

export const technologies = [
  { title: "AI & Machine Learning", items: "Python, LangChain, LangGraph, OpenAI APIs, Gemini, TensorFlow, PyTorch, Hugging Face, Vector Databases" },
  { title: "Web Development", items: "React.js, Next.js, Angular, Vue.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS" },
  { title: "Backend Development", items: "Node.js, Express.js, NestJS, Python, FastAPI, Java, Spring Boot, PHP, Laravel, ASP.NET Core" },
  { title: "Mobile Development", items: "Flutter, React Native, Swift, Kotlin, Android, iOS" },
  { title: "Databases & Storage", items: "PostgreSQL, MySQL, MongoDB, Redis, Microsoft SQL Server, Elasticsearch, Vector Databases" },
  { title: "Cloud & DevOps", items: "AWS, Microsoft Azure, Google Cloud, Docker, Kubernetes, Terraform, GitHub Actions, Jenkins" },
  { title: "Architecture & Integration", items: "REST APIs, GraphQL, Microservices, WebSockets, OAuth 2.0, Third-Party Integrations, Message Queues" },
];

export const reasons = [
  { title: "Business-First Approach", description: "We understand your objectives before recommending technical solutions." },
  { title: "Modern Engineering", description: "We follow maintainable architecture, clean coding practices and modern development workflows." },
  { title: "AI-Driven Innovation", description: "We help businesses identify opportunities to integrate AI and intelligent automation." },
  { title: "Security & Reliability", description: "We prioritize application security, data protection and dependable software delivery." },
  { title: "Transparent Collaboration", description: "We maintain clear communication, progress visibility and collaborative decision-making." },
  { title: "Built to Scale", description: "We design solutions that can evolve as your products, users and business requirements grow." },
];
export const engagement = [
  { title: "Fixed-Scope Development", description: "A clearly defined project scope, milestones and delivery plan.", best: "Projects with well-defined requirements." },
  { title: "Dedicated Development Team", description: "A focused engineering team working closely with your organization.", best: "Long-term development and continuous product improvement." },
  { title: "Team Augmentation", description: "Extend your existing development team with additional technical expertise.", best: "Businesses that need specialized skills or additional engineering capacity." },
  { title: "Consulting & Technical Partnership", description: "Get technical guidance for architecture, technology selection, AI adoption and digital transformation.", best: "Businesses planning new products or modernizing existing systems." },
];
export const quality = [
  { title: "Agile Development", description: "Collaborative development with iterative releases and regular progress reviews." },
  { title: "Architecture & Code Quality", description: "Maintainable architecture, coding standards and peer reviews." },
  { title: "Dedicated Testing", description: "Functional testing, automated testing and quality validation." },
  { title: "CI/CD & Deployment", description: "Automated build, test and deployment workflows." },
  { title: "Security Considerations", description: "Secure development practices and appropriate application-level safeguards." },
  { title: "Post-Launch Support", description: "Maintenance, monitoring and ongoing improvements." },
];
export const planning = [
  { title: "MVP Development", description: "For startups validating an idea or launching an initial product." },
  { title: "Business Applications", description: "For organizations requiring workflows, user management, dashboards and integrations." },
  { title: "AI-Powered Applications", description: "For businesses integrating LLMs, RAG, AI agents and intelligent automation." },
  { title: "Enterprise Platforms", description: "For complex systems requiring scalable architecture, integrations, security and advanced workflows." },
];
export const faqs = [
  { question: "What services does COSMIAN TECHNOLOGIES provide?", answer: "COSMIAN TECHNOLOGIES provides AI development, custom software engineering, web and mobile application development, SaaS product development, cloud solutions, DevOps, UI/UX design and software quality engineering." },
  { question: "Does COSMIAN develop custom AI solutions?", answer: "Yes. We work on custom AI applications, generative AI, RAG systems, AI agents, LLM integrations, chatbots and intelligent workflow automation based on business requirements." },
  { question: "Can you develop an application from scratch?", answer: "Yes. We can support the product journey from requirement discovery and UI/UX design to architecture, development, testing, deployment and ongoing maintenance." },
  { question: "Do you work with startups and enterprises?", answer: "Our solutions are designed for businesses at different stages, including startups, growing organizations and enterprises." },
  { question: "Can you integrate AI into an existing application?", answer: "Yes. We can help integrate AI models, conversational interfaces, RAG capabilities and intelligent automation into existing software, subject to technical feasibility." },
  { question: "Which technologies do you work with?", answer: "Our technology expertise includes React, Next.js, Node.js, NestJS, Python, FastAPI, Java, PostgreSQL, MySQL, MongoDB, Redis, Flutter, AWS, Azure, Docker and Kubernetes." },
  { question: "Do you provide cloud and DevOps services?", answer: "Yes. We support cloud architecture, infrastructure setup, containerization, CI/CD automation, deployment and application monitoring." },
  { question: "How do I get started with COSMIAN?", answer: "Share your idea or project requirements through our contact form. Our team can review your requirements and discuss the next steps." },
  { question: "Do you provide ongoing support?", answer: "Yes. Support and maintenance arrangements can be discussed according to project scope and engagement requirements." },
  { question: "How much does software development cost?", answer: "Pricing depends on features, complexity, technology choices, integrations and delivery requirements. Contact us for a project-specific estimate." },
];
export const contactOptions = ["AI & Automation", "Web Application Development", "Mobile Application Development", "Custom Software", "SaaS Product Development", "Cloud & DevOps", "UI/UX & Quality Engineering", "Other"];
