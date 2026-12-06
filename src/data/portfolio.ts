export type AuroraAccent = "green" | "teal" | "violet" | "pink";

export interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly href: `#${string}`;
}

export interface SocialLink {
  readonly id: string;
  readonly label: string;
  readonly handle: string;
  readonly href: string;
  readonly icon: "github" | "linkedin" | "instagram" | "youtube" | "whatsapp" | "jurnalku" | "mail";
  readonly accent: AuroraAccent;
}

export interface HeroBadge {
  readonly id: string;
  readonly label: string;
  readonly icon: "code" | "server" | "palette";
  readonly accent: AuroraAccent;
  readonly positionClass: string;
}

export interface TechBrick {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly iconKey:
    | "html5"
    | "css3"
    | "javascript"
    | "php"
    | "laravel"
    | "react"
    | "svelte"
    | "jquery"
    | "database"
    | "git"
    | "github"
    | "figma"
    | "uiux"
    | "shield";
  readonly accent: AuroraAccent;
  readonly row: 1 | 2 | 3 | 4 | 5;
}

export interface StatItem {
  readonly id: string;
  readonly numericValue: number;
  readonly suffix: string;
  readonly label: string;
  readonly detail: string;
  readonly accent: AuroraAccent;
}

export interface EducationStop {
  readonly id: string;
  readonly period: string;
  readonly institution: string;
  readonly program: string;
  readonly location: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly accent: AuroraAccent;
  readonly mapCoord: { readonly x: number; readonly y: number; readonly kmFromStart: number };
  readonly coverImage?: string;
}

export type ProjectCategory = "Front-End Web" | "Web App & CRUD" | "UI/UX Design";

export interface ProjectLink {
  readonly label: "Live Demo" | "GitHub" | "Figma Prototype" | "Jurnalku Record";
  readonly href: string;
  readonly kind: "live" | "github" | "figma" | "jurnalku";
}

export interface ExperienceMetric {
  readonly value: string;
  readonly label: string;
}

export interface ExperienceItem {
  readonly id: string;
  readonly organization: string;
  readonly period: string;
  readonly role: string;
  readonly accent: AuroraAccent;
  readonly metrics: readonly ExperienceMetric[];
  readonly summary: string;
  readonly tags: readonly string[];
  readonly logEntries: readonly string[];
}

export interface ProjectItem {
  readonly id: string;
  readonly indexLabel: string;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly createdDate: string;
  readonly duration: string;
  readonly summary: string;
  readonly tags: readonly string[];
  readonly image: string;
  readonly imageAlt: string;
  readonly accent: AuroraAccent;
  readonly links: readonly ProjectLink[];
}

export interface CertificateRecord {
  readonly id: string;
  readonly title: string;
  readonly originalTitle: string;
  readonly issuer: string;
  readonly issuedDate: string;
  readonly format: "PDF" | "Image";
  readonly credentialUrl: string;
}

export interface CertificationSlab {
  readonly id: string;
  readonly issuer: string;
  readonly headline: string;
  readonly issuedRange: string;
  readonly count: number;
  readonly previewImage: string;
  readonly previewAlt: string;
  readonly primaryCredentialUrl: string;
  readonly accent: AuroraAccent;
  readonly skills: readonly string[];
  readonly items: readonly CertificateRecord[];
}

export interface PortfolioData {
  readonly meta: {
    readonly siteTitle: string;
    readonly siteDescription: string;
    readonly keywords: readonly string[];
    readonly canonicalUrl: string;
    readonly ogImage: string;
  };
  readonly identity: {
    readonly brandWordmark: string;
    readonly brandDot: string;
    readonly firstName: string;
    readonly fullName: string;
    readonly legalName: string;
    readonly studentId: string;
    readonly pronouns: string;
    readonly cohort: string;
    readonly school: string;
    readonly location: string;
    readonly email: string;
    readonly phoneDisplay: string;
    readonly whatsappUrl: string;
    readonly availability: string;
    readonly portraitSrc: string;
    readonly portraitAlt: string;
  };
  readonly intro: {
    readonly welcomeHeading: string;
    readonly subtitle: string;
    readonly skipLabel: string;
    readonly wipeHint: string;
  };
  readonly navigation: readonly NavItem[];
  readonly hero: {
    readonly eyebrow: string;
    readonly typedRoles: readonly string[];
    readonly leadPrefix: string;
    readonly leadHighlightOne: string;
    readonly leadMiddle: string;
    readonly leadHighlightTwo: string;
    readonly leadSuffix: string;
    readonly primaryCta: { readonly label: string; readonly href: `#${string}` };
    readonly secondaryCta: { readonly label: string; readonly href: `#${string}` };
    readonly shakeButtonLabel: string;
    readonly badges: readonly HeroBadge[];
  };
  readonly about: {
    readonly watermark: string;
    readonly title: string;
    readonly stampTop: string;
    readonly stampBottom: string;
    readonly postcardHeading: string;
    readonly paragraphs: readonly {
      readonly id: string;
      readonly segments: readonly {
        readonly text: string;
        readonly highlight?: "green" | "pink" | "teal";
      }[];
    }[];
    readonly quickPills: readonly {
      readonly label: string;
      readonly accent: AuroraAccent;
    }[];
    readonly techStackHeading: string;
    readonly techBricks: readonly TechBrick[];
    readonly stats: readonly StatItem[];
  };
  readonly education: {
    readonly watermark: string;
    readonly title: string;
    readonly subtitle: string;
    readonly skipLabel: string;
    readonly skipHref: `#${string}`;
    readonly atlasLabel: string;
    readonly stops: readonly EducationStop[];
  };
  readonly projects: {
    readonly watermark: string;
    readonly title: string;
    readonly swipeHint: string;
    readonly categories: readonly ("All" | ProjectCategory)[];
    readonly items: readonly ProjectItem[];
  };
  readonly experience: {
    readonly watermark: string;
    readonly title: string;
    readonly items: readonly ExperienceItem[];
  };
  readonly certifications: {
    readonly watermark: string;
    readonly title: string;
    readonly subtitle: string;
    readonly browseAllLabel: string;
    readonly collapseAllLabel: string;
    readonly slabs: readonly CertificationSlab[];
  };
  readonly contact: {
    readonly watermark: string;
    readonly title: string;
    readonly formCardTitle: string;
    readonly formCardEyebrow: string;
    readonly infoCardTitle: string;
    readonly infoCardEyebrow: string;
    readonly fields: {
      readonly nameLabel: string;
      readonly namePlaceholder: string;
      readonly emailLabel: string;
      readonly emailPlaceholder: string;
      readonly subjectLabel: string;
      readonly subjectPlaceholder: string;
      readonly messageLabel: string;
      readonly messagePlaceholder: string;
      readonly submitLabel: string;
      readonly copyLabel: string;
      readonly copiedFeedback: string;
      readonly mailtoFeedback: string;
    };
    readonly socials: readonly SocialLink[];
  };
  readonly footer: {
    readonly ctaHeading: string;
    readonly ctaSubcopy: string;
    readonly primaryCta: { readonly label: string; readonly href: `#${string}` };
    readonly secondaryCta: { readonly label: string; readonly href: string };
    readonly copyrightLine: string;
  };
}

export const portfolioData: PortfolioData = {
  meta: {
    siteTitle: "Nandio Difanusantara — Junior Full-Stack & Front-End Developer",
    siteDescription:
      "Personal portfolio of Nandio Difanusantara (SMK Wikrama Bogor · PPLG), Junior Full-Stack & Front-End Developer building responsive web interfaces, PHP & Laravel applications, and UI/UX prototypes.",
    keywords: [
      "Nandio Difanusantara",
      "Nandio Difanusantara Maftuh",
      "SMK Wikrama Bogor",
      "PPLG",
      "Junior Full-Stack Developer",
      "Front-End Developer",
      "UI/UX Designer",
      "Bogor Web Developer",
    ],
    canonicalUrl: "https://nandio-portfolio.vercel.app",
    ogImage: "/images/profile/nandio-portrait.jpg",
  },

  identity: {
    brandWordmark: "Nandio",
    brandDot: ".",
    firstName: "Nandio",
    fullName: "Nandio Difanusantara",
    legalName: "Nandio Difanusantara Maftuh",
    studentId: "12511243",
    pronouns: "He/Him",
    cohort: "PPLG XI-3 · Rayon Sukasari 1",
    school: "SMK Wikrama Bogor",
    location: "Bogor, West Java, Indonesia",
    email: "nandiodifanusantara473@gmail.com",
    phoneDisplay: "+62 857-7407-5380",
    whatsappUrl: "https://wa.me/6285774075380",
    availability: "Open to web collaborations & software internships",
    portraitSrc: "/images/profile/nandio-portrait.jpg",
    portraitAlt: "Portrait of Nandio Difanusantara",
  },

  intro: {
    welcomeHeading: "Welcome",
    subtitle: "Nandio Difanusantara · Wipe the frost",
    skipLabel: "Enter portfolio",
    wipeHint: "Move cursor or touch to clear the glass",
  },

  navigation: [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "education", label: "Education", href: "#education" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "certifications", label: "Certifications", href: "#certifications" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "HI, I'M",
    typedRoles: [
      "Junior Full-Stack Developer",
      "Front-End Developer",
      "UI/UX Designer",
      "PPLG Student at SMK Wikrama Bogor",
    ],
    leadPrefix:
      "Software and Game Development (PPLG) student at SMK Wikrama Bogor building ",
    leadHighlightOne: "interactive front-end web apps",
    leadMiddle: " and ",
    leadHighlightTwo: "PHP & Laravel backends",
    leadSuffix:
      ", grounded in clean code, responsive UI/UX, and continuous learning.",
    primaryCta: { label: "Get in touch", href: "#contact" },
    secondaryCta: { label: "View projects", href: "#projects" },
    shakeButtonLabel: "Shake me",
    badges: [
      {
        id: "fe",
        label: "Front-End Web",
        icon: "code",
        accent: "teal",
        positionClass: "top-5 -right-2 sm:right-0",
      },
      {
        id: "be",
        label: "PHP & Laravel",
        icon: "server",
        accent: "pink",
        positionClass: "top-1/2 -right-4 sm:-right-3 -translate-y-1/2",
      },
      {
        id: "uiux",
        label: "UI/UX Design",
        icon: "palette",
        accent: "green",
        positionClass: "bottom-12 -left-2 sm:left-0",
      },
    ],
  },

  about: {
    watermark: "HELLO THERE",
    title: "About Me",
    stampTop: "BOGOR · ID",
    stampBottom: "AIR MAIL",
    postcardHeading: "From Bogor, building for the modern web.",
    paragraphs: [
      {
        id: "p1",
        segments: [
          { text: "Hi! I’m " },
          { text: "Nandio Difanusantara", highlight: "teal" },
          {
            text: ", a Bogor-born Software and Game Development (PPLG) student at ",
          },
          { text: "SMK Wikrama Bogor", highlight: "green" },
          { text: " working toward becoming a Full-Stack Developer." },
        ],
      },
      {
        id: "p2",
        segments: [
          { text: "I actively sharpen my web engineering craft across " },
          { text: "PHP and Laravel", highlight: "pink" },
          {
            text: " alongside HTML, CSS, JavaScript, and Figma UI/UX—shipping projects ranging from ",
          },
          { text: "campus parking & CRUD systems", highlight: "green" },
          {
            text: " to community portals and mobile chatbot prototypes.",
          },
        ],
      },
      {
        id: "p3",
        segments: [
          {
            text: "Outside of software, I practice Pencak Silat. Guided by continuous learning and SOLID programming principles, I am ",
          },
          {
            text: "open to project collaborations",
            highlight: "pink",
          },
          { text: " and engineering mentorship." },
        ],
      },
    ],
    quickPills: [
      { label: "PPLG · SMK Wikrama Bogor", accent: "teal" },
      { label: "Full-Stack & UI/UX Track", accent: "green" },
      { label: "Bogor, West Java", accent: "pink" },
    ],
    techStackHeading: "Tech Stack",
    techBricks: [
      // Row 1 (1 brick)
      {
        id: "laravel",
        name: "Laravel",
        category: "Back-End",
        iconKey: "laravel",
        accent: "pink",
        row: 1,
      },
      // Row 2 (2 bricks)
      {
        id: "php",
        name: "PHP",
        category: "Back-End",
        iconKey: "php",
        accent: "violet",
        row: 2,
      },
      {
        id: "javascript",
        name: "JavaScript",
        category: "Language",
        iconKey: "javascript",
        accent: "teal",
        row: 2,
      },
      // Row 3 (3 bricks)
      {
        id: "react",
        name: "React",
        category: "Front-End",
        iconKey: "react",
        accent: "teal",
        row: 3,
      },
      {
        id: "html5",
        name: "HTML5",
        category: "Markup",
        iconKey: "html5",
        accent: "green",
        row: 3,
      },
      {
        id: "css3",
        name: "CSS3",
        category: "Styling",
        iconKey: "css3",
        accent: "pink",
        row: 3,
      },
      // Row 4 (4 bricks)
      {
        id: "svelte",
        name: "Svelte",
        category: "Front-End",
        iconKey: "svelte",
        accent: "pink",
        row: 4,
      },
      {
        id: "jquery",
        name: "jQuery",
        category: "Library",
        iconKey: "jquery",
        accent: "violet",
        row: 4,
      },
      {
        id: "database",
        name: "Databases",
        category: "Data",
        iconKey: "database",
        accent: "teal",
        row: 4,
      },
      {
        id: "figma",
        name: "Figma",
        category: "Design",
        iconKey: "figma",
        accent: "green",
        row: 4,
      },
      // Row 5 (4 bricks)
      {
        id: "git",
        name: "Git",
        category: "Tooling",
        iconKey: "git",
        accent: "violet",
        row: 5,
      },
      {
        id: "github",
        name: "GitHub",
        category: "Platform",
        iconKey: "github",
        accent: "green",
        row: 5,
      },
      {
        id: "uiux",
        name: "UI/UX Design",
        category: "Product",
        iconKey: "uiux",
        accent: "teal",
        row: 5,
      },
      {
        id: "cybersecurity",
        name: "Cybersecurity",
        category: "Security",
        iconKey: "shield",
        accent: "pink",
        row: 5,
      },
    ],
    stats: [
      {
        id: "projects",
        numericValue: 8,
        suffix: "",
        label: "Verified Projects",
        detail: "Shipped across GitHub, Netlify & Figma",
        accent: "green",
      },
      {
        id: "certificates",
        numericValue: 42,
        suffix: "",
        label: "Certificates Earned",
        detail: "Verified on SMK Wikrama Jurnalku",
        accent: "teal",
      },
      {
        id: "community",
        numericValue: 3118,
        suffix: "+",
        label: "LinkedIn Followers",
        detail: "500+ connections in tech & education",
        accent: "pink",
      },
    ],
  },

  education: {
    watermark: "PATHWAY",
    title: "Education Journey",
    subtitle: "Bogor academic trail — from Cipaku to PPLG at SMK Wikrama Bogor.",
    skipLabel: "Skip the route →",
    skipHref: "#projects",
    atlasLabel: "BOGOR ACADEMIC ROUTE",
    stops: [
      {
        id: "smk-wikrama",
        period: "Jul 2025 – Present (Expected Jun 2028)",
        institution: "SMK Wikrama Bogor",
        program: "Software & Game Development (PPLG) · Grade XI-3",
        location: "Sindangsari, East Bogor",
        summary:
          "Pursuing Vocational Software Engineering (Pengembangan Perangkat Lunak dan Gim) in Rayon Sukasari 1, building full-stack web applications, CRUD backends, and collaborative STS software projects.",
        highlights: [
          "NIS 12511243 · Active PPLG XI-3 cohort",
          "7 documented school portfolio builds & 42 verified certificates",
          "Hands-on PHP, Laravel, HTML/CSS/JS, UI/UX, and SOLID principles",
        ],
        accent: "green",
        mapCoord: { x: 430, y: 175, kmFromStart: 8.4 },
        coverImage: "/images/education/wikrama-cover.png",
      },
      {
        id: "smpn-10-bogor",
        period: "2022 – 2025",
        institution: "SMP Negeri 10 Bogor",
        program: "Junior High School Diploma",
        location: "Bogor City, West Java",
        summary:
          "Completed middle school with strong academic focus in Mathematics and English—where curiosity about how websites and software systems work motivated choosing the PPLG track.",
        highlights: [
          "Focus on Mathematics & English communication",
          "Prepared first HTML/CSS admission portfolio for PPLG selection",
        ],
        accent: "teal",
        mapCoord: { x: 270, y: 245, kmFromStart: 4.1 },
      },
      {
        id: "sdn-cipaku-perumda",
        period: "2016 – 2022",
        institution: "SDN Cipaku Perumda",
        program: "Primary School Education",
        location: "Cipaku, South Bogor",
        summary:
          "Completed six years of foundational primary education in Cipaku, South Bogor, building early curiosity, teamwork, and extracurricular discipline.",
        highlights: [
          "Six-year primary school completion in South Bogor",
          "Active in local community & Pencak Silat training",
        ],
        accent: "pink",
        mapCoord: { x: 145, y: 325, kmFromStart: 0 },
      },
    ],
  },

  projects: {
    watermark: "SHIPPED",
    title: "Featured Projects",
    swipeHint: "Swipe or drag to ride the lift",
    categories: ["All", "Front-End Web", "Web App & CRUD", "UI/UX Design"],
    items: [
      {
        id: "parkir-wikrama-mall",
        indexLabel: "01",
        title: "Parkir Wikrama Mall",
        category: "Web App & CRUD",
        createdDate: "Apr 2026",
        duration: "2 Weeks",
        summary:
          "Collaborative mid-semester assessment project (STS Project — Group 11) engineering a structured mall parking management application at SMK Wikrama Bogor.",
        tags: ["Web App", "STS Group 11", "PPLG"],
        image: "/images/projects/parkir-wikrama.png",
        imageAlt: "Screenshot of Parkir Wikrama Mall STS Project interface",
        accent: "green",
        links: [
          {
            label: "GitHub",
            href: "https://github.com/NandioWK/Parkir-Wikrama-Mall-STSPROJECT",
            kind: "github",
          },
          {
            label: "Jurnalku Record",
            href: "https://jurnalku.smkwikrama.sch.id/portfolio/a1789d8a-dd7a-4ad4-be83-7c1540b9a7eb/detail",
            kind: "jurnalku",
          },
        ],
      },
      {
        id: "simple-crud-lab",
        indexLabel: "02",
        title: "Simple CRUD Application",
        category: "Web App & CRUD",
        createdDate: "Mar 2026",
        duration: "2 Hours",
        summary:
          "Streamlined Create, Read, Update, and Delete (CRUD) web application built during a guided 2-hour PPLG lab session with Mrs. Duma.",
        tags: ["CRUD", "Data Management", "Web Lab"],
        image: "/images/projects/simple-crud.png",
        imageAlt: "Screenshot of Simple CRUD web application",
        accent: "pink",
        links: [
          {
            label: "Jurnalku Record",
            href: "https://jurnalku.smkwikrama.sch.id/portfolio/a13b532c-728a-4438-9b0a-93781ccb6303/detail",
            kind: "jurnalku",
          },
        ],
      },
      {
        id: "ai-chatbot-uiux",
        indexLabel: "03",
        title: "AI Chatbot Mobile UI/UX",
        category: "UI/UX Design",
        createdDate: "Oct 2025",
        duration: "1 Day",
        summary:
          "Collaborative mobile startup UI/UX prototype designing onboarding and conversational screens for an AI Chatbot assistant in Figma.",
        tags: ["Figma", "UI/UX Design", "Mobile Prototype"],
        image: "/images/projects/chatbot-uiux.png",
        imageAlt: "Figma prototype preview of AI Chatbot mobile UI/UX design",
        accent: "violet",
        links: [
          {
            label: "Figma Prototype",
            href: "https://www.figma.com/proto/1yiC1fsXUMhj3I8vcwF76h/Chatbot-AI--Community-?node-id=0-304&starting-point-node-id=0%3A304",
            kind: "figma",
          },
        ],
      },
      {
        id: "panglipur-pencak-silat",
        indexLabel: "04",
        title: "Panglipur Pencak Silat Portal",
        category: "Front-End Web",
        createdDate: "Sep 2025",
        duration: "1 Week",
        summary:
          "Official organization profile website built for Pencak Silat Panglipur (South Bogor Branch) to showcase traditional martial arts heritage and training activities.",
        tags: ["HTML", "CSS", "JavaScript"],
        image: "/images/projects/panglipur-silat.png",
        imageAlt: "Homepage of Pencak Silat Panglipur Bogor Selatan website",
        accent: "teal",
        links: [
          {
            label: "Live Demo",
            href: "https://www.panglipurbogorselatan.web.id/",
            kind: "live",
          },
          {
            label: "GitHub",
            href: "https://github.com/NandioWK/Website-Pencak-Silat",
            kind: "github",
          },
        ],
      },
      {
        id: "sejarah-smk-wikrama",
        indexLabel: "05",
        title: "History of SMK Wikrama Bogor",
        category: "Front-End Web",
        createdDate: "Sep 2025",
        duration: "2 Days",
        summary:
          "Editorial history website chronicling the founding and milestones of SMK Wikrama Bogor, built purely with semantic HTML and CSS during PPLG admission selection.",
        tags: ["HTML", "CSS"],
        image: "/images/projects/sejarah-wikrama.png",
        imageAlt: "Screenshot of Sejarah SMK Wikrama Bogor website",
        accent: "green",
        links: [
          {
            label: "Live Demo",
            href: "https://sejarahwikramanandio.netlify.app/",
            kind: "live",
          },
          {
            label: "GitHub",
            href: "https://github.com/NandioWK/Web-Portolio-Sejarah",
            kind: "github",
          },
        ],
      },
      {
        id: "web-calculator",
        indexLabel: "06",
        title: "Interactive Web Calculator",
        category: "Front-End Web",
        createdDate: "Sep 2025",
        duration: "Sprint",
        summary:
          "Clean browser-based arithmetic calculator built to practice responsive button grids, keyboard/click event handling, and JavaScript state logic.",
        tags: ["HTML", "CSS", "JavaScript"],
        image: "/images/projects/web-calculator.png",
        imageAlt: "Screenshot of Interactive Web Calculator app",
        accent: "pink",
        links: [
          {
            label: "Live Demo",
            href: "https://kalkulatorbiasaaja.netlify.app/",
            kind: "live",
          },
          {
            label: "GitHub",
            href: "https://github.com/NandioWK/Kalkulator",
            kind: "github",
          },
        ],
      },
      {
        id: "portfolio-v2",
        indexLabel: "07",
        title: "Personal Portfolio v2",
        category: "Front-End Web",
        createdDate: "Sep 2025",
        duration: "9 Days",
        summary:
          "Second-generation responsive personal portfolio website featuring typewriter roles, animated stat counters, education timeline, and project cards.",
        tags: ["HTML", "CSS", "JavaScript"],
        image: "/images/projects/portfolio-v2.png",
        imageAlt: "Screenshot of Nandio Personal Portfolio v2",
        accent: "teal",
        links: [
          {
            label: "Live Demo",
            href: "https://nandiodifa.netlify.app/",
            kind: "live",
          },
        ],
      },
      {
        id: "portfolio-v1",
        indexLabel: "08",
        title: "Personal Portfolio v1",
        category: "Front-End Web",
        createdDate: "Aug – Sep 2025",
        duration: "2 Weeks",
        summary:
          "My very first hand-coded website built from scratch over two weeks as an admission portfolio submission to enter SMK Wikrama Bogor’s PPLG department.",
        tags: ["HTML", "CSS", "JavaScript"],
        image: "/images/projects/portfolio-v1.png",
        imageAlt: "Screenshot of Nandio first coding portfolio website",
        accent: "violet",
        links: [
          {
            label: "Live Demo",
            href: "https://nandiodifanusantara.netlify.app/",
            kind: "live",
          },
          {
            label: "GitHub",
            href: "https://github.com/NandioWK/Website-Portofolio",
            kind: "github",
          },
        ],
      },
    ],
  },

  experience: {
    watermark: "IN THE FIELD",
    title: "Programs & Sprints",
    items: [
      {
        id: "wikrama-pplg-sprints",
        organization: "SMK Wikrama Bogor · PPLG Studio",
        period: "Jul 2025 – Present",
        role: "Junior Full-Stack & UI/UX Student Developer",
        accent: "teal",
        metrics: [
          { value: "7", label: "documented Jurnalku builds" },
          { value: "2 wks", label: "STS Mall Parking sprint" },
          { value: "5", label: "live web deployments" },
        ],
        summary:
          "Hands-on software engineering sprints in PPLG XI-3 (Rayon Sukasari 1), shipping collaborative CRUD systems, organization portals, and interactive Figma mobile prototypes.",
        tags: ["PHP & Laravel", "JavaScript", "HTML5 & CSS3", "Figma UI/UX", "Git & GitHub"],
        logEntries: [
          "Collaborated in Group 11 on Parkir Wikrama Mall (STS Project, Apr 2026) over a two-week engineering sprint.",
          "Built a functional Create, Read, Update, and Delete (CRUD) web lab in a 2-hour guided sprint with Mrs. Duma (Mar 2026).",
          "Co-designed an interactive AI Chatbot mobile startup UI/UX prototype in Figma (Oct 2025).",
          "Shipped and deployed public websites for Pencak Silat Panglipur Bogor Selatan and History of SMK Wikrama Bogor.",
        ],
      },
      {
        id: "komdigi-dicoding-cohort",
        organization: "Komdigi DTS · IDCamp × Dicoding · CODEPOLITAN",
        period: "Sep 2025 – Mar 2026",
        role: "Self-Directed Web, Cloud & AI Learning Track",
        accent: "pink",
        metrics: [
          { value: "42", label: "verified certificates earned" },
          { value: "13", label: "Komdigi DTS modules" },
          { value: "17", label: "Dicoding & CODEPOLITAN" },
        ],
        summary:
          "Completed intensive national digital talent cohorts covering SOLID software architecture, React, Svelte, responsive web design, cloud computing, and cybersecurity.",
        tags: ["SOLID Principles", "React", "Svelte", "Cloud Computing", "Cybersecurity"],
        logEntries: [
          "Earned 9 Dicoding & IDCamp credentials including Basic Web Programming (Mar 2026), DevCoach 210: React, SOLID Principles, and AI Fundamentals.",
          "Completed 13 Digital Talent Scholarship (Komdigi) modules spanning Cloud Computing, Digital Defense 101, Ethical Hacking basics, and Computational Thinking.",
          "Completed 8 CODEPOLITAN practical developer modules (Svelte Todo App, JavaScript, jQuery, Git, Algorithms, HTML/CSS) plus freeCodeCamp Responsive Web Design.",
        ],
      },
    ],
  },

  certifications: {
    watermark: "CERTIFIED",
    title: "Certifications",
    subtitle:
      "7 verified issuer collections representing all 42 certificates documented on SMK Wikrama Jurnalku & LinkedIn.",
    browseAllLabel: "Browse all 42 verified certificates",
    collapseAllLabel: "Collapse full 42-certificate directory",
    slabs: [
      {
        id: "dicoding",
        issuer: "Dicoding Indonesia & IDCamp",
        headline: "Web Programming, React, SOLID Principles & AI Foundations",
        issuedRange: "Sep 2025 – Mar 2026",
        count: 9,
        previewImage: "/images/certificates/dicoding-solid.jpg",
        previewAlt: "Dicoding Indonesia SOLID Programming Principles certificate preview",
        primaryCredentialUrl:
          "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1772548150_69a6f03697aaa.pdf",
        accent: "green",
        skills: ["Web Programming", "React", "SOLID Principles", "AI Basics", "Project Management"],
        items: [
          {
            id: "dicoding-1",
            title: "Basic Web Programming",
            originalTitle: "Belajar Dasar Pemrogaman Web",
            issuer: "Dicoding Indonesia",
            issuedDate: "Mar 2026",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1772548150_69a6f03697aaa.pdf",
          },
          {
            id: "dicoding-2",
            title: "IDCamp Virtual Roadshow",
            originalTitle: "IDcamp virtual roadshow",
            issuer: "IDCamp × Dicoding",
            issuedDate: "Dec 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1766646252_694ce1ecab601.pdf",
          },
          {
            id: "dicoding-3",
            title: "Introduction to Financial Literacy",
            originalTitle: "Introduction To Financial Literacy",
            issuer: "Dicoding Indonesia",
            issuedDate: "Dec 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1766646120_694ce168ee787.pdf",
          },
          {
            id: "dicoding-4",
            title: "DevCoach 210: React",
            originalTitle: "DevCoach 210 : React",
            issuer: "Dicoding Indonesia",
            issuedDate: "Oct 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107025_68e91a1131755.pdf",
          },
          {
            id: "dicoding-5",
            title: "IDCamp × Dicoding: Your Place in the AI Ecosystem",
            originalTitle: "IDCAMP X DICODING",
            issuer: "IDCamp × Dicoding",
            issuedDate: "Oct 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760086391_68e8c977034a0.pdf",
          },
          {
            id: "dicoding-6",
            title: "TegalDev Coding Camp: Deep Dive Into Open Source World",
            originalTitle: "Seminar/Coding Camp Tegal Dev",
            issuer: "TegalDev × Dicoding",
            issuedDate: "Sep 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759149173_68da7c757d1dd.pdf",
          },
          {
            id: "dicoding-7",
            title: "Fundamentals of Project Management",
            originalTitle: "Dasar Manajemen Proyek",
            issuer: "Dicoding Indonesia",
            issuedDate: "Sep 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1758975763_68d7d71335c83.pdf",
          },
          {
            id: "dicoding-8",
            title: "Fundamentals of Artificial Intelligence (IDCamp)",
            originalTitle: "Belajar Dasar AI",
            issuer: "Dicoding Indonesia",
            issuedDate: "Sep 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1758962648_68d7a3d8bce8b.pdf",
          },
          {
            id: "dicoding-9",
            title: "SOLID Programming Principles",
            originalTitle: "Belajar Prinsip Pemrogaman SOLID",
            issuer: "Dicoding Indonesia",
            issuedDate: "Sep 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1758616298_68d25aeae28fb.pdf",
          },
        ],
      },
      {
        id: "freecodecamp",
        issuer: "freeCodeCamp",
        headline: "Responsive Web Design Developer Certification",
        issuedRange: "Sep 2025",
        count: 1,
        previewImage: "/images/certificates/freecodecamp-rwd.png",
        previewAlt: "freeCodeCamp Responsive Web Design certificate",
        primaryCredentialUrl:
          "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759149388_68da7d4c5bd91.png",
        accent: "pink",
        skills: ["Semantic HTML5", "CSS Grid & Flexbox", "Responsive Layout", "Accessibility"],
        items: [
          {
            id: "fcc-1",
            title: "Responsive Web Design Certification",
            originalTitle: "Responsive Web Design",
            issuer: "freeCodeCamp",
            issuedDate: "Sep 2025",
            format: "Image",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759149388_68da7d4c5bd91.png",
          },
        ],
      },
      {
        id: "codepolitan",
        issuer: "CODEPOLITAN",
        headline: "Front-End Foundations: HTML, CSS, JS, Git, jQuery & Svelte",
        issuedRange: "Sep 2025",
        count: 8,
        previewImage: "/images/certificates/codepolitan-svelte.jpg",
        previewAlt: "CODEPOLITAN Svelte Todo App certificate preview",
        primaryCredentialUrl:
          "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759221320_68db9648adceb.pdf",
        accent: "teal",
        skills: ["Svelte", "JavaScript", "HTML & CSS", "Git", "jQuery", "Algorithms"],
        items: [
          {
            id: "cp-1",
            title: "Simple Svelte Project: Todo App",
            originalTitle: "kelas Proyek Sederhana Svelte - Todo App",
            issuer: "CODEPOLITAN",
            issuedDate: "Sep 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759221320_68db9648adceb.pdf",
          },
          {
            id: "cp-2",
            title: "JavaScript Fundamentals",
            originalTitle: "Belajar JavaScript Dasar",
            issuer: "CODEPOLITAN",
            issuedDate: "Sep 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759220715_68db93eb0cd41.pdf",
          },
          {
            id: "cp-3",
            title: "jQuery Fundamentals",
            originalTitle: "Belajar JQuery",
            issuer: "CODEPOLITAN",
            issuedDate: "Sep 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759218773_68db8c55a5fd2.pdf",
          },
          {
            id: "cp-4",
            title: "Text Editors for Beginners",
            originalTitle: "Text Editor Untuk Pemula Sertifikat",
            issuer: "CODEPOLITAN",
            issuedDate: "Sep 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759217693_68db881da107a.pdf",
          },
          {
            id: "cp-5",
            title: "Git for Beginners",
            originalTitle: "Git Untuk pemula",
            issuer: "CODEPOLITAN",
            issuedDate: "Sep 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759217065_68db85a95e54d.pdf",
          },
          {
            id: "cp-6",
            title: "Introduction to Computer Programming",
            originalTitle: "Mengenal Pemrograman Komputer",
            issuer: "CODEPOLITAN",
            issuedDate: "Sep 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759216813_68db84ad51f52.pdf",
          },
          {
            id: "cp-7",
            title: "HTML & CSS Fundamentals",
            originalTitle: "Belajar HTML Dan CSS Dasar",
            issuer: "CODEPOLITAN",
            issuedDate: "Sep 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759215762_68db8092f19e0.pdf",
          },
          {
            id: "cp-8",
            title: "Basic Algorithms & Programming",
            originalTitle: "Algoritma dan Pemrogaman Dasar",
            issuer: "CODEPOLITAN",
            issuedDate: "Sep 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759213959_68db79873b02b.pdf",
          },
        ],
      },
      {
        id: "revou",
        issuer: "RevoU",
        headline: "Introduction to Software Engineering",
        issuedRange: "Sep 2025",
        count: 1,
        previewImage: "/images/certificates/revou-se.jpg",
        previewAlt: "RevoU Intro to Software Engineering certificate preview",
        primaryCredentialUrl:
          "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107746_68e91ce222d22.pdf",
        accent: "violet",
        skills: ["Software Engineering", "Web Architecture", "SDLC"],
        items: [
          {
            id: "revou-1",
            title: "Introduction to Software Engineering",
            originalTitle: "intro To Software Engineering",
            issuer: "RevoU",
            issuedDate: "Sep 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107746_68e91ce222d22.pdf",
          },
        ],
      },
      {
        id: "komdigi",
        issuer: "Digital Talent Scholarship (Komdigi)",
        headline: "Cloud Computing, Cybersecurity, Applied AI & Computational Thinking",
        issuedRange: "Oct 2025",
        count: 13,
        previewImage: "/images/certificates/komdigi-cloud.jpg",
        previewAlt: "Digital Talent Scholarship Cloud Computing certificate preview",
        primaryCredentialUrl:
          "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107227_68e91adbb505c.pdf",
        accent: "green",
        skills: ["Cloud Computing", "Cybersecurity", "Computational Thinking", "Applied AI"],
        items: [
          {
            id: "komdigi-1",
            title: "Intellectual Property Rights (HAKI) in Digital Innovation",
            originalTitle:
              "Pengenalan Hak Atas Kekayaan Intelektual (HAKI) Dalam Perlindungan Karya dan Inovasi Digital",
            issuer: "Digital Talent Scholarship (Komdigi)",
            issuedDate: "Oct 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107651_68e91c83d10dc.pdf",
          },
          {
            id: "komdigi-2",
            title: "Cloud-Based Collaboration Tools",
            originalTitle:
              "Pengenalan Kolaborasi Menggunakan Tools Gratis Penyimpanan berbasis Cloud",
            issuer: "Digital Talent Scholarship (Komdigi)",
            issuedDate: "Oct 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107364_68e91b6438083.pdf",
          },
          {
            id: "komdigi-3",
            title: "Digital Products & Graphic Design for Young Workforce",
            originalTitle:
              "Pengenalan Produk Digital dan Desain Grafis Bagi Angkatan Kerja Muda",
            issuer: "Digital Talent Scholarship (Komdigi)",
            issuedDate: "Oct 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107318_68e91b36f249a.pdf",
          },
          {
            id: "komdigi-4",
            title: "Social Media Management for Digital Brands",
            originalTitle: "Social Media Management untuk Brand Digital",
            issuer: "Digital Talent Scholarship (Komdigi)",
            issuedDate: "Oct 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107300_68e91b242ff76.pdf",
          },
          {
            id: "komdigi-5",
            title: "Protecting Yourself from Phishing & Malware Threats",
            originalTitle:
              "Tips Melindungi Diri Dari Ancaman Phising dan Malware di Era Digital",
            issuer: "Digital Talent Scholarship (Komdigi)",
            issuedDate: "Oct 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107276_68e91b0cbdd64.pdf",
          },
          {
            id: "komdigi-6",
            title: "Introduction to Cloud Computing",
            originalTitle: "Introduction To Cloud Computing",
            issuer: "Digital Talent Scholarship (Komdigi)",
            issuedDate: "Oct 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107227_68e91adbb505c.pdf",
          },
          {
            id: "komdigi-7",
            title: "Generative AI for Education",
            originalTitle: "Generative AI untuk Pendidikan",
            issuer: "Digital Talent Scholarship (Komdigi)",
            issuedDate: "Oct 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107208_68e91ac8a358d.pdf",
          },
          {
            id: "komdigi-8",
            title: "Ethical Hacker for Dummies",
            originalTitle: "Ethical Hacker For Dummies",
            issuer: "Digital Talent Scholarship (Komdigi)",
            issuedDate: "Oct 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107181_68e91aadc7aa8.pdf",
          },
          {
            id: "komdigi-9",
            title: "AI Copywriting for Digital Advertising",
            originalTitle: "Copywriting AI Untuk Iklan Digital",
            issuer: "Digital Talent Scholarship (Komdigi)",
            issuedDate: "Oct 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107151_68e91a8f9d639.pdf",
          },
          {
            id: "komdigi-10",
            title: "AI Engineer for Millennials",
            originalTitle: "AI Engineer For Milenial",
            issuer: "Digital Talent Scholarship (Komdigi)",
            issuedDate: "Oct 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107126_68e91a7645f55.pdf",
          },
          {
            id: "komdigi-11",
            title: "Digital Defense 101 for Individuals & MSMEs",
            originalTitle: "Pertahanan Digital 101 untuk Individu dan UMKM",
            issuer: "Digital Talent Scholarship (Komdigi)",
            issuedDate: "Oct 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107108_68e91a647fd3c.pdf",
          },
          {
            id: "komdigi-12",
            title: "Computational Thinking: Logical Problem Solving (Middle School)",
            originalTitle:
              "Computational Thinking _ Cara Berpikir Logis untuk Mengatasi Masalah (Jenjang SMP)",
            issuer: "Digital Talent Scholarship (Komdigi)",
            issuedDate: "Oct 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107079_68e91a4788e63.pdf",
          },
          {
            id: "komdigi-13",
            title: "Computational Thinking: Logical Problem Solving (High School)",
            originalTitle:
              "Computational Thinking Cara Berpikir Logis untuk Mengatasi Masalah (Jenjang SMA)",
            issuer: "Digital Talent Scholarship (Komdigi)",
            issuedDate: "Oct 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1760107048_68e91a280aa90.pdf",
          },
        ],
      },
      {
        id: "ilo",
        issuer: "International Labour Organization (ILO)",
        headline: "Occupational Safety and Health (K3) E-Learning",
        issuedRange: "Sep 2025",
        count: 1,
        previewImage: "/images/certificates/ilo-k3.jpg",
        previewAlt: "International Labour Organization K3 E-Learning certificate preview",
        primaryCredentialUrl:
          "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1758544375_68d141f72019f.pdf",
        accent: "pink",
        skills: ["Workplace Safety (K3)", "Professional Standards"],
        items: [
          {
            id: "ilo-1",
            title: "Occupational Safety and Health (K3) E-Learning Certificate",
            originalTitle: "Sertifikat E-Learning K3",
            issuer: "International Labour Organization",
            issuedDate: "Sep 2025",
            format: "PDF",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1758544375_68d141f72019f.pdf",
          },
        ],
      },
      {
        id: "codeorg",
        issuer: "Code.org",
        headline: "Computer Science Fundamentals & Hour of Code Series",
        issuedRange: "Sep 2025",
        count: 9,
        previewImage: "/images/certificates/codeorg-poetry.jpg",
        previewAlt: "Code.org Coding With Poetry certificate",
        primaryCredentialUrl:
          "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759160599_68daa91790f27.jpg",
        accent: "teal",
        skills: ["Block & Logic Programming", "Algorithmic Thinking", "Creative Coding"],
        items: [
          {
            id: "codeorg-1",
            title: "Coding with Poetry",
            originalTitle: "Coding With Poetry",
            issuer: "Code.org",
            issuedDate: "Sep 2025",
            format: "Image",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759160599_68daa91790f27.jpg",
          },
          {
            id: "codeorg-2",
            title: "Hour of Code — Hello World: Transformers One",
            originalTitle: "Code.org Hour Of Code Hello World : Transfomer one",
            issuer: "Code.org",
            issuedDate: "Sep 2025",
            format: "Image",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759150176_68da80600a4ed.jpg",
          },
          {
            id: "codeorg-3",
            title: "Hour of Code — Minecraft Designer",
            originalTitle: "Code.org Hour Of Code Minecraft : Minecraft Designer",
            issuer: "Code.org",
            issuedDate: "Sep 2025",
            format: "Image",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759150081_68da8001065f1.jpg",
          },
          {
            id: "codeorg-4",
            title: "Hour of Code — Minecraft Adventurer",
            originalTitle: "Code.org Hour Of Code Minecraft : Minecraft Adventurer",
            issuer: "Code.org",
            issuedDate: "Sep 2025",
            format: "Image",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759149801_68da7ee951b93.jpg",
          },
          {
            id: "codeorg-5",
            title: "Hour of Code — Minecraft: Hero’s Journey",
            originalTitle: "Code.org Hour Of Code Minecraft : Hero's Journey",
            issuer: "Code.org",
            issuedDate: "Sep 2025",
            format: "Image",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759149702_68da7e86dc6dd.png",
          },
          {
            id: "codeorg-6",
            title: "Hour of Code — Minecraft: Voyage Aquatic",
            originalTitle: "Code.org Hour Of Code Minecraft : Voyage Acuatic",
            issuer: "Code.org",
            issuedDate: "Sep 2025",
            format: "Image",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759149543_68da7de7ea2cf.jpg",
          },
          {
            id: "codeorg-7",
            title: "Hour of Code — Music Lab Jam",
            originalTitle: "Code.org Hour Of Code : Music Lab Jam",
            issuer: "Code.org",
            issuedDate: "Sep 2025",
            format: "Image",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759149424_68da7d70663ad.jpg",
          },
          {
            id: "codeorg-8",
            title: "Computer Science Fundamentals — Grade 2",
            originalTitle: "Code.org 2nd Grade",
            issuer: "Code.org",
            issuedDate: "Sep 2025",
            format: "Image",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759149322_68da7d0a4d21e.jpg",
          },
          {
            id: "codeorg-9",
            title: "Computer Science Fundamentals — Grade 1",
            originalTitle: "Code.org 1sT Grade",
            issuer: "Code.org",
            issuedDate: "Sep 2025",
            format: "Image",
            credentialUrl:
              "https://is3.cloudhost.id/disk4pps-wk/jurnalku/certificates/certificate_1759149277_68da7cdd64be4.jpg",
          },
        ],
      },
    ],
  },

  contact: {
    watermark: "SAY HI",
    title: "Get In Touch",
    formCardTitle: "Send a Message",
    formCardEyebrow: "DIRECT DISPATCH",
    infoCardTitle: "Reach Me At",
    infoCardEyebrow: "VERIFIED CHANNELS",
    fields: {
      nameLabel: "Your Name",
      namePlaceholder: "e.g. Budi Santoso…",
      emailLabel: "Your Email",
      emailPlaceholder: "you@example.com…",
      subjectLabel: "Subject",
      subjectPlaceholder: "Project collaboration or internship…",
      messageLabel: "Message",
      messagePlaceholder: "Tell me about what you are building…",
      submitLabel: "Compose in Email",
      copyLabel: "Copy Email Address",
      copiedFeedback: "Copied nandiodifanusantara473@gmail.com to clipboard!",
      mailtoFeedback: "Opening your email client with pre-filled message…",
    },
    socials: [
      {
        id: "github",
        label: "GitHub",
        handle: "@NandioWK",
        href: "https://github.com/NandioWK",
        icon: "github",
        accent: "green",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: "in/nandiodifanusantara",
        href: "https://www.linkedin.com/in/nandiodifanusantara/",
        icon: "linkedin",
        accent: "teal",
      },
      {
        id: "jurnalku",
        label: "Jurnalku Wikrama",
        handle: "NIS 12511243",
        href: "https://jurnalku.smkwikrama.sch.id/explore/12511243",
        icon: "jurnalku",
        accent: "violet",
      },
      {
        id: "instagram",
        label: "Instagram",
        handle: "@nandiodifa",
        href: "https://www.instagram.com/nandiodifa",
        icon: "instagram",
        accent: "pink",
      },
      {
        id: "whatsapp",
        label: "WhatsApp",
        handle: "+62 857-7407-5380",
        href: "https://wa.me/6285774075380",
        icon: "whatsapp",
        accent: "green",
      },
      {
        id: "youtube",
        label: "YouTube",
        handle: "@NandioDifa999",
        href: "https://www.youtube.com/@NandioDifa999",
        icon: "youtube",
        accent: "pink",
      },
    ],
  },

  footer: {
    ctaHeading: "Let’s build something together.",
    ctaSubcopy:
      "Have a web project, school collaboration, or junior software opportunity in Bogor or remote? Let’s talk.",
    primaryCta: { label: "Get in touch", href: "#contact" },
    secondaryCta: {
      label: "View Jurnalku Profile",
      href: "https://jurnalku.smkwikrama.sch.id/explore/12511243",
    },
    copyrightLine:
      "© 2026 Nandio Difanusantara · PPLG SMK Wikrama Bogor. Built with Next.js, TypeScript & Tailwind CSS.",
  },
};
