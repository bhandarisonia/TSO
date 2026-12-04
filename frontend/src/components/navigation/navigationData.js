import { TSO_SOCIALS } from '../../data/contactInfo';

export const utilityLinks = {
  welcomeMessage: "Welcome to Talent Shaper's Orbit",
  tagline: "Learn • Create • Grow",
  aboutUs: { label: "About Us", href: "/about" },
  contact: { label: "Contact", href: "/contact" },
  socials: TSO_SOCIALS,
};

export const coursesData = {
  categories: [
    {
      title: "Technology & Computing",
      badge: "In Demand",
      items: [
        {
          name: "AI Tools & Software Training",
          description: "Generative AI, prompt engineering, automation & modern productivity tools.",
          href: "/courses/ai-tools",
          icon: "Bot",
          tag: "Trending"
        },
        {
          name: "IT & Software Development",
          description: "Full stack engineering with Python, Java, React JS, Node.js & modern databases.",
          href: "/courses/software-development",
          icon: "Code2",
          tag: "Popular"
        },
        {
          name: "Basic Computer Education",
          description: "Fundamental digital literacy, MS Office suite, Tally Prime & operational skills.",
          href: "/courses/basic-computer",
          icon: "Monitor",
          tag: "Foundation"
        }
      ]
    },
    {
      title: "Digital & Creative Skills",
      badge: "Creative",
      items: [
        {
          name: "Digital Marketing",
          description: "SEO, SEM, social media growth, performance marketing & brand analytics.",
          href: "/courses/digital-marketing",
          icon: "TrendingUp",
          tag: "High Growth"
        },
        {
          name: "Graphic Design & Video Editing",
          description: "Master Adobe Photoshop, Illustrator, Premiere Pro, Figma & motion design.",
          href: "/courses/graphic-video-design",
          icon: "Palette",
          tag: "Hands-on"
        }
      ]
    },
    {
      title: "Languages",
      badge: "Global",
      items: [
        {
          name: "English Language",
          description: "Corporate spoken English, pronunciation, fluency & business communications.",
          href: "/courses/english-language",
          icon: "Globe2",
          tag: "Essential"
        },
        {
          name: "French Language",
          description: "DELF/DALF standard certification (A1–B2) with immersive conversational mastery.",
          href: "/courses/french-language",
          icon: "Languages",
          tag: "Global"
        },
        {
          name: "German Language",
          description: "Goethe-Institut framework preparation, professional grammar & everyday fluency.",
          href: "/courses/german-language",
          icon: "BookOpen",
          tag: "In Demand"
        }
      ]
    }
  ],
  footer: {
    title: "Not sure which career path suits your profile?",
    subtitle: "Get free personalized 1-on-1 career counselling with our senior mentors.",
    ctaText: "Explore All Courses",
    ctaHref: "/courses"
  }
};

export const resourcesData = {
  column1: [
    {
      name: "Knowledge Hub",
      description: "Articles, insights and useful knowledge across technology, AI, digital marketing and creativity.",
      href: "/resources/knowledge-hub",
      icon: "Newspaper",
      resourceType: "article"
    },
    {
      name: "Learning Lab",
      description: "Practical tutorials, demonstrations and step-by-step learning experiences.",
      href: "/resources/learning-lab",
      icon: "GraduationCap",
      resourceType: "tutorial"
    },
    {
      name: "AI Discovery",
      description: "Discover useful AI tools for writing, designing, coding, video creation and productivity.",
      href: "/resources/ai-discovery",
      icon: "Bot",
      resourceType: "ai-tool"
    }
  ],
  column2: [
    {
      name: "Skill Guides",
      description: "Downloadable learning guides, beginner roadmaps, cheat sheets and educational notes.",
      href: "/resources/skill-guides",
      icon: "BookOpen",
      resourceType: "guide"
    },
    {
      name: "Digital Pulse",
      description: "Explore emerging technologies, software updates and digital industry trends.",
      href: "/resources/digital-pulse",
      icon: "Zap",
      resourceType: "update"
    },
    {
      name: "Practice Zone",
      description: "Exercises, worksheets, coding examples and practical learning materials.",
      href: "/resources/practice-zone",
      icon: "FolderOpen",
      resourceType: "practice"
    }
  ],
  get columns() {
    return [...this.column1, ...this.column2];
  },
  footerBanner: {
    headline: "Explore knowledge. Discover tools. Build skills.",
    linkText: "Browse All Resources",
    linkHref: "/resources"
  }
};
