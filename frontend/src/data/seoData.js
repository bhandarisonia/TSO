import { TSO_CONTACT, TSO_SOCIALS } from './contactInfo';

export const HOME_SEO = {
  focusKeyword: 'Computer Institute in Greater Noida West',
  title: "Computer Institute in Greater Noida West | Talent Shaper's Orbit",
  description:
    "Talent Shaper's Orbit is a practical computer institute in Greater Noida West (Tech Zone 4) offering job-ready training in AI tools, web development, digital marketing, basic computers, graphic design, and English, French & German classes.",
  keywords:
    "Computer Institute in Greater Noida West, Computer Institute Greater Noida, IT Training Tech Zone 4, Talent Shaper's Orbit, Professional Courses in Greater Noida",
  canonicalPath: '/',
};

export const COURSES_PAGE_SEO = {
  focusKeyword: 'Professional Courses in Greater Noida',
  title: "Professional Courses in Greater Noida | Talent Shaper's Orbit",
  description:
    "Explore practical professional courses in Greater Noida at Talent Shaper's Orbit — AI Tools, Web Development, Basic Computer Course, Digital Marketing, Graphic Design, and English, French & German Classes.",
  keywords:
    'Professional Courses in Greater Noida, Computer Courses Greater Noida West, IT & Creative Courses Tech Zone 4',
  canonicalPath: '/courses',
};

export const CAREER_GUIDANCE_SEO = {
  focusKeyword: 'Career Guidance for Students in Greater Noida',
  title: "Career Guidance for Students in Greater Noida | Talent Shaper's Orbit",
  description:
    "Get personalized career guidance for students in Greater Noida across AI tools, web development, digital marketing, design, office computing, and languages — with 2-day free demo classes at TSO.",
  keywords:
    'Career Guidance for Students in Greater Noida, Student Career Counselling Greater Noida West, Skill Roadmap Tech Zone 4',
  canonicalPath: '/career-guidance',
};

export const RESOURCES_LANDING_SEO = {
  focusKeyword: 'Learning Resources for Students',
  title: "Learning Resources for Students | TSO Knowledge Hub",
  description:
    "Discover free learning resources for students at Talent Shaper's Orbit Knowledge Hub — articles, tutorials, curated AI tools, downloadable skill guides, digital updates, and practice sheets.",
  keywords:
    'Learning Resources for Students, Student Tutorials and Study Guides, Free AI Tools Directory, Practice Sheets TSO',
  canonicalPath: '/resources',
};

export const COURSE_SEO_BY_SLUG = {
  'ai-tools': {
    focusKeyword: 'AI Tools Training Course in Greater Noida',
    title: "AI Tools Training Course in Greater Noida | Talent Shaper's Orbit",
    description:
      "Enroll in our hands-on AI Tools Training Course in Greater Noida to master ChatGPT, Gemini, Claude, prompt engineering, AI content creation, and no-code workflow automation at Talent Shaper's Orbit.",
    keywords:
      'AI Tools Training Course in Greater Noida, Prompt Engineering Course Greater Noida West, Generative AI Classes Tech Zone 4',
  },
  'software-development': {
    focusKeyword: 'Web Development Course in Greater Noida',
    title: "Web Development Course in Greater Noida | Talent Shaper's Orbit",
    description:
      "Learn programming and full-stack engineering in our practical Web Development Course in Greater Noida covering HTML, CSS, JavaScript, React JS, Node.js, Python, and real deployed projects.",
    keywords:
      'Web Development Course in Greater Noida, Full Stack Coding Institute Greater Noida West, Software Development Classes Tech Zone 4',
  },
  'basic-computer': {
    focusKeyword: 'Basic Computer Course in Greater Noida',
    title: "Basic Computer Course in Greater Noida | Talent Shaper's Orbit",
    description:
      "Build digital confidence with our Basic Computer Course in Greater Noida covering Computer Fundamentals, MS Word, MS Excel formulas, PowerPoint, internet tools, and Tally Prime basics.",
    keywords:
      'Basic Computer Course in Greater Noida, MS Excel and Office Course Greater Noida West, Computer Classes Tech Zone 4',
  },
  'digital-marketing': {
    focusKeyword: 'Digital Marketing Course in Greater Noida',
    title: "Digital Marketing Course in Greater Noida | Talent Shaper's Orbit",
    description:
      "Master SEO, social media growth, Google Ads, Meta Ads, content strategy, and GA4 analytics with our practical Digital Marketing Course in Greater Noida at Talent Shaper's Orbit.",
    keywords:
      'Digital Marketing Course in Greater Noida, SEO and Google Ads Training Greater Noida West, Performance Marketing Institute Tech Zone 4',
  },
  'graphic-video-design': {
    focusKeyword: 'Graphic Design & Video Editing Course in Greater Noida',
    title: "Graphic Design & Video Editing Course in Greater Noida | Talent Shaper's Orbit",
    description:
      'Learn Photoshop, Illustrator, Figma UI prototyping, Premiere Pro video editing, and motion storytelling with live studio projects in Greater Noida West.',
    keywords:
      'Graphic Design Course in Greater Noida, Video Editing Classes Greater Noida West, UI Design Figma Course',
  },
  'english-language': {
    focusKeyword: 'Spoken English Classes in Greater Noida West',
    title: "Spoken English Classes in Greater Noida West | Talent Shaper's Orbit",
    description:
      "Join interactive Spoken English Classes in Greater Noida West at Talent Shaper's Orbit. Improve everyday fluency, grammar accuracy, corporate communication, and interview confidence.",
    keywords:
      'Spoken English Classes in Greater Noida West, English Speaking Course Greater Noida West, Business Communication Classes Tech Zone 4',
  },
  'french-language': {
    focusKeyword: 'French Language Classes in Greater Noida',
    title: "French Language Classes in Greater Noida | Talent Shaper's Orbit",
    description:
      "Learn French with structured French Language Classes in Greater Noida from CEFR A1 to B2. Prepare for DELF exams with speaking drills, grammar clarity, and guided practice at TSO.",
    keywords:
      'French Language Classes in Greater Noida, DELF French Coaching Greater Noida West, Learn French Tech Zone 4',
  },
  'german-language': {
    focusKeyword: 'German Language Classes in Greater Noida',
    title: "German Language Classes in Greater Noida | Talent Shaper's Orbit",
    description:
      "Enroll in practical German Language Classes in Greater Noida covering CEFR A1 to B2 and Goethe exam preparation with pronunciation drills, grammar support, and speaking practice.",
    keywords:
      'German Language Classes in Greater Noida, Goethe German Exam Coaching Greater Noida West, Learn German Tech Zone 4',
  },
  language: {
    focusKeyword: 'English, French & German Classes in Greater Noida',
    title: "English, French & German Classes in Greater Noida | Talent Shaper's Orbit",
    description:
      "Explore spoken English classes in Greater Noida West along with French DELF and German Goethe certification programs at Talent Shaper's Orbit.",
    keywords:
      'Spoken English Classes in Greater Noida West, French Language Classes in Greater Noida, German Language Classes in Greater Noida',
  },
};

export function getCourseSeo(slug, course) {
  const mapped = COURSE_SEO_BY_SLUG[slug];
  const focusKeyword = mapped?.focusKeyword || (course ? `${course.title} in Greater Noida` : 'Course');
  return {
    focusKeyword,
    title:
      mapped?.title ||
      (course ? `${course.title} | Talent Shaper's Orbit` : "Course Details | Talent Shaper's Orbit"),
    description: mapped?.description || course?.tagline || course?.description || '',
    keywords:
      mapped?.keywords ||
      (course
        ? `${focusKeyword}, ${course.title}, ${course.category}, Talent Shaper's Orbit Greater Noida West`
        : "Talent Shaper's Orbit"),
    canonicalPath: slug ? `/courses/${slug}` : '/courses',
    image: course?.image,
  };
}

export function buildOrganizationSchema(origin) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['EducationalOrganization', 'LocalBusiness'],
        '@id': `${origin}/#organization`,
        name: "Talent Shaper's Orbit",
        alternateName: 'TSO',
        url: origin,
        logo: `${origin}/tso-logo.jpg`,
        image: `${origin}/tso-logo.jpg`,
        description: HOME_SEO.description,
        telephone: TSO_CONTACT.phoneRaw,
        email: TSO_CONTACT.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Tech Zone 4',
          addressLocality: 'Greater Noida West',
          addressRegion: 'Uttar Pradesh',
          addressCountry: 'IN',
        },
        areaServed: ['Greater Noida West', 'Greater Noida', 'Tech Zone 4', 'Noida Extension'],
        sameAs: TSO_SOCIALS.map((social) => social.href),
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: origin,
        name: "Talent Shaper's Orbit",
        publisher: { '@id': `${origin}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${origin}/resources?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };
}

export function buildCoursesCatalogSchema(origin, courses) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: COURSES_PAGE_SEO.focusKeyword,
    description: COURSES_PAGE_SEO.description,
    url: `${origin}/courses`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: courses.map((course, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: course.title,
        url: `${origin}${course.href}`,
      })),
    },
  };
}

export function buildCourseSchema(course, seo, origin) {
  if (!course) return null;
  const graph = [
    {
      '@type': 'Course',
      name: seo.focusKeyword || course.title,
      alternateName: course.title,
      description: seo.description || course.description,
      provider: {
        '@type': 'EducationalOrganization',
        name: "Talent Shaper's Orbit",
        sameAs: origin,
      },
      educationalLevel: course.level,
      courseMode: course.mode,
      url: `${origin}/courses/${course.slug}`,
      image: course.image ? `${origin}${course.image}` : `${origin}/tso-logo.jpg`,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
        { '@type': 'ListItem', position: 2, name: 'Courses', item: `${origin}/courses` },
        { '@type': 'ListItem', position: 3, name: seo.focusKeyword || course.title, item: `${origin}/courses/${course.slug}` },
      ],
    },
  ];

  if (Array.isArray(course.faqs) && course.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: course.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
