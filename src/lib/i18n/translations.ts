export type Locale = "en" | "pl";

export const locales: Locale[] = ["en", "pl"];

export const localeLabels: Record<Locale, string> = {
  en: "EN",
  pl: "PL",
};

export const translations = {
  en: {
    meta: {
      title: "Full Stack Web Developer",
      description:
        "I build modern, fast and scalable websites and web applications using modern web technologies.",
    },
    nav: {
      about: "About",
      techStack: "Tech Stack",
      projects: "Projects",
      process: "Process",
      contact: "Contact",
      getInTouch: "Get in touch",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      available: "Available for new projects",
      viewProjects: "View Projects",
      contactMe: "Contact Me",
      scroll: "Scroll",
      scrollAria: "Scroll to about section",
    },
    about: {
      label: "About",
      title: "Building digital products that help businesses grow",
      p1: "I specialize in modern web development — creating websites and web applications that are fast, reliable, and built to scale with your business.",
      p2: "Every project I take on is focused on real business outcomes: a polished user experience, strong performance across all devices, and clean, maintainable code that makes future updates straightforward.",
      p3: "Whether you need a professional business website, a custom web application, or a complete redesign of your existing platform, I bring a structured approach and attention to detail that delivers results you can rely on.",
      highlights: [
        { title: "Performance-first", description: "Fast load times and smooth interactions on every device." },
        { title: "Responsive design", description: "Pixel-perfect layouts from mobile to desktop." },
        { title: "Scalable architecture", description: "Built to grow alongside your business needs." },
        { title: "Clean code", description: "Maintainable, well-structured code that's easy to extend." },
        { title: "Modern stack", description: "Industry-standard tools for reliability and speed." },
        { title: "Business focus", description: "Every decision driven by your goals and users." },
      ],
    },
    techStack: {
      label: "Tech Stack",
      title: "Tools I use to build your project",
      description:
        "A proven stack of modern technologies chosen for performance, reliability, and long-term maintainability.",
      categories: {
        frontend: "Frontend",
        backend: "Backend",
        database: "Database",
        tools: "Tools",
      },
    },
    projects: {
      label: "Featured Projects",
      title: "Recent work",
      description:
        "A selection of projects showcasing my approach to building modern, business-ready web applications.",
      liveDemo: "View Live Site",
      hoverHint: "Click to explore",
      liveBadge: "Live",
      viewDemoAria: "View live demo of",
      items: [
        {
          description:
            "Complete booking system for beauty salons with authentication, booking management and admin dashboard.",
        },
        {
          description:
            "Inventory management application with authentication, dashboard and warehouse management.",
        },
        {
          description:
            "Modern business website presenting web development services with premium UI and responsive design.",
        },
      ],
    },
    why: {
      label: "Why Work With Me",
      title: "What you can expect",
      items: [
        {
          title: "Fast Development",
          description:
            "Efficient workflows and modern tooling mean your project moves from concept to launch without unnecessary delays.",
        },
        {
          title: "Modern Technologies",
          description:
            "Built with industry-standard tools that ensure your website stays fast, secure, and easy to maintain.",
        },
        {
          title: "Responsive Design",
          description:
            "Every project looks and works flawlessly on desktops, tablets, and mobile devices.",
        },
        {
          title: "Clean & Maintainable Code",
          description:
            "Well-structured code that is easy to extend, update, and hand off — saving you time and money long-term.",
        },
      ],
    },
    process: {
      label: "Work Process",
      title: "From idea to launch",
      description: "A clear, structured process that keeps you informed at every stage.",
      steps: [
        {
          title: "Requirements",
          description:
            "We discuss your goals, target audience, and project scope to define a clear roadmap.",
        },
        {
          title: "Design",
          description:
            "I create a clean, professional layout tailored to your brand and business needs.",
        },
        {
          title: "Development",
          description:
            "Your project is built with modern technologies, tested thoroughly, and optimized for performance.",
        },
        {
          title: "Launch",
          description:
            "Your website goes live with deployment, final checks, and ongoing support if needed.",
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Let's build your next project",
      description:
        "Have a project in mind? Get in touch and let's discuss how I can help bring your vision to life.",
      sendEmail: "Send an email",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    footer: {
      builtWith: "Built with Next.js & Tailwind CSS",
      backToTop: "Back to top",
      rights: "All rights reserved.",
    },
    language: {
      switchTo: "Switch language to",
    },
  },
  pl: {
    meta: {
      title: "Full Stack Web Developer",
      description:
        "Tworzę nowoczesne, szybkie i skalowalne strony internetowe oraz aplikacje webowe z wykorzystaniem nowoczesnych technologii.",
    },
    nav: {
      about: "O mnie",
      techStack: "Technologie",
      projects: "Projekty",
      process: "Proces",
      contact: "Kontakt",
      getInTouch: "Napisz do mnie",
      openMenu: "Otwórz menu",
      closeMenu: "Zamknij menu",
    },
    hero: {
      available: "Dostępny na nowe projekty",
      viewProjects: "Zobacz projekty",
      contactMe: "Skontaktuj się",
      scroll: "Przewiń",
      scrollAria: "Przewiń do sekcji o mnie",
    },
    about: {
      label: "O mnie",
      title: "Tworzę produkty cyfrowe, które rozwijają biznes",
      p1: "Specjalizuję się w nowoczesnym tworzeniu stron internetowych i aplikacji webowych — szybkich, niezawodnych i gotowych na rozwój Twojej firmy.",
      p2: "Każdy projekt realizuję z myślą o realnych celach biznesowych: dopracowanym doświadczeniu użytkownika, wysokiej wydajności na wszystkich urządzeniach oraz czystym, łatwym w utrzymaniu kodzie.",
      p3: "Niezależnie od tego, czy potrzebujesz profesjonalnej strony firmowej, dedykowanej aplikacji webowej czy przeprojektowania istniejącej platformy — zapewniam uporządkowane podejście i dbałość o detale, które przynoszą wymierne rezultaty.",
      highlights: [
        { title: "Wydajność na pierwszym miejscu", description: "Szybkie ładowanie i płynne działanie na każdym urządzeniu." },
        { title: "Responsywny design", description: "Dopracowany wygląd od mobile po desktop." },
        { title: "Skalowalna architektura", description: "Rozwiązania gotowe na rozwój Twojego biznesu." },
        { title: "Czysty kod", description: "Uporządkowany kod, łatwy w rozbudowie i utrzymaniu." },
        { title: "Nowoczesny stack", description: "Sprawdzone technologie zapewniające niezawodność i szybkość." },
        { title: "Skupienie na biznesie", description: "Każda decyzja oparta na Twoich celach i użytkownikach." },
      ],
    },
    techStack: {
      label: "Technologie",
      title: "Narzędzia, którymi buduję Twój projekt",
      description:
        "Sprawdzony zestaw nowoczesnych technologii dobrane pod kątem wydajności, niezawodności i łatwego utrzymania.",
      categories: {
        frontend: "Frontend",
        backend: "Backend",
        database: "Baza danych",
        tools: "Narzędzia",
      },
    },
    projects: {
      label: "Wybrane projekty",
      title: "Ostatnie prace",
      description:
        "Wybrane projekty pokazujące moje podejście do tworzenia nowoczesnych aplikacji gotowych na potrzeby biznesu.",
      liveDemo: "Zobacz stronę",
      hoverHint: "Kliknij, aby zobaczyć",
      liveBadge: "Demo",
      viewDemoAria: "Zobacz demo projektu",
      items: [
        {
          description:
            "Kompletny system rezerwacji dla salonów beauty z autoryzacją, zarządzaniem rezerwacjami i panelem admina.",
        },
        {
          description:
            "Aplikacja do zarządzania magazynem z autoryzacją, panelem dashboard i obsługą magazynów.",
        },
        {
          description:
            "Nowoczesna strona biznesowa prezentująca usługi web developmentu z premium UI i responsywnym designem.",
        },
      ],
    },
    why: {
      label: "Dlaczego ja",
      title: "Czego możesz się spodziewać",
      items: [
        {
          title: "Szybka realizacja",
          description:
            "Sprawne procesy i nowoczesne narzędzia oznaczają szybkie przejście od pomysłu do wdrożenia.",
        },
        {
          title: "Nowoczesne technologie",
          description:
            "Rozwiązania oparte na standardach branżowych — szybkie, bezpieczne i łatwe w utrzymaniu.",
        },
        {
          title: "Responsywny design",
          description:
            "Każdy projekt wygląda i działa bez zarzutu na komputerach, tabletach i telefonach.",
        },
        {
          title: "Czysty i utrzymywalny kod",
          description:
            "Uporządkowany kod, łatwy do rozbudowy i przekazania — oszczędność czasu i pieniędzy w dłuższej perspektywie.",
        },
      ],
    },
    process: {
      label: "Proces pracy",
      title: "Od pomysłu do wdrożenia",
      description: "Przejrzysty proces, który informuje Cię na każdym etapie.",
      steps: [
        {
          title: "Wymagania",
          description:
            "Omawiamy cele, grupę docelową i zakres projektu, aby określić jasną ścieżkę realizacji.",
        },
        {
          title: "Projekt",
          description:
            "Tworzę czysty, profesjonalny layout dopasowany do Twojej marki i potrzeb biznesowych.",
        },
        {
          title: "Development",
          description:
            "Projekt jest budowany z nowoczesnymi technologiami, testowany i optymalizowany pod wydajność.",
        },
        {
          title: "Wdrożenie",
          description:
            "Strona trafia online z deploymentem, końcowymi testami i wsparciem po uruchomieniu.",
        },
      ],
    },
    contact: {
      label: "Kontakt",
      title: "Zbudujmy Twój następny projekt",
      description:
        "Masz pomysł na projekt? Napisz — omówimy, jak mogę pomóc w realizacji Twojej wizji.",
      sendEmail: "Wyślij e-mail",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    footer: {
      builtWith: "Zbudowane z Next.js i Tailwind CSS",
      backToTop: "Wróć na górę",
      rights: "Wszelkie prawa zastrzeżone.",
    },
    language: {
      switchTo: "Zmień język na",
    },
  },
} as const;

export type TranslationKeys = typeof translations.en;
