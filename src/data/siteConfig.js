export const siteConfig = {
  name: 'Bishant Prasad Bidari',
  monogram: 'B.',
  domain: 'https://bishantprasadbidari.com.np',
  location: 'Kathmandu, Nepal',
  availability: 'Open to Professional Opportunities & Collaborations',
  tagline: 'Technology. Ideas. Possibilities.',
  heroSubtitle:
    'Exploring technology, building ideas and connecting possibilities across infrastructure, innovation and business.',
  footerTagline:
    'Technology professional, cloud & infrastructure practitioner, researcher, and founder in Kathmandu, Nepal.',
  cvPath: '/assets/documents/Bishant-Prasad-Bidari-CV.pdf',
  cvFilename: 'Bishant-Prasad-Bidari-CV.pdf',
  contact: {
    email: 'bidaribishant07@gmail.com',
    linkedin: 'https://www.linkedin.com/in/bishant-prasad-bidari-9a0314285/',
    github: 'https://github.com/Bishant-repo',
    vayu: 'https://vayutechlabs.com',
    location: 'Kathmandu, Nepal',
    // Configure a Formspree or Web3Forms endpoint here when ready; until then the contact form uses a clean mailto fallback.
    formEndpoint: '',
  },
  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Experience', path: '/experience' },
    { label: 'Projects', path: '/projects' },
    { label: 'Research', path: '/research' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
  ],
  secondaryLinks: [
    { label: 'Certifications', path: '/certifications' },
    { label: 'Achievements', path: '/achievements' },
  ],
  portraits: {
    heroCutout: '/assets/profile/hero-bandhgala-cutout.webp',
    dauraCutout: '/assets/profile/hero-cutout.webp',
    heroBackdrop: '/assets/profile/hero-backdrop.webp',
    editorial: '/assets/profile/editorial-portrait.webp',
    monochrome: '/assets/profile/editorial-monochrome.webp',
    speaking: '/assets/profile/speaking-editorial.webp',
    kathmandu: '/assets/profile/kathmandu-portrait.webp',
    formalEditorial: '/assets/profile/formal-editorial.webp',
    podium: '/assets/leadership/hult-podium.webp',
  },
  education: [
    {
      degree: 'Bachelor of Information Management (BIM)',
      institution: 'Thames International College, Tribhuvan University',
      location: 'Kathmandu, Nepal',
      result: 'CGPA 3.60',
      honors: "Director's Merit Award across 5 consecutive semesters (Semesters 1–5)",
      focus: 'Information Systems, Technology Management, Databases, Programming, Research & Business Strategy',
    },
    {
      degree: '+2 Management',
      institution: 'Kathmandu Bernhardt College',
      location: 'Kathmandu, Nepal',
      period: 'Graduated 2079 B.S.',
      result: 'CGPA 3.47',
      honors: 'Head Sports Captain — led event operations for 500+ participants',
      focus: 'Management Fundamentals, Accounting, Economics & Student Leadership',
    },
  ],
  areasOfInterest: [
    {
      id: 'cloud-infrastructure',
      index: '01',
      title: 'Cloud & Infrastructure',
      summary:
        'Cloud computing, AWS learning, Nutanix private cloud & multicloud infrastructure, virtualization, physical servers, and datacentre fundamentals.',
      tags: ['AWS', 'Nutanix NCP-MCI 7', 'Virtualization', 'Hypervisors', 'Cloudflare'],
    },
    {
      id: 'systems-networking',
      index: '02',
      title: 'Systems & Networking',
      summary:
        'Windows & Linux server deployment, storage partitioning, TCP/IP, OSI model, DNS, VLAN and switching fundamentals, and end-user systems reliability.',
      tags: ['Linux', 'Windows Server', 'TCP/IP & DNS', 'VLAN & Switching', 'System Admin'],
    },
    {
      id: 'technology-management',
      index: '03',
      title: 'Technology Management',
      summary:
        'Project coordination, Agile/Scrum/Kanban delivery practices, technical documentation, stakeholder communication, and cross-team alignment.',
      tags: ['Project Coordination', 'Agile & Scrum', 'Documentation', 'Stakeholder Alignment'],
    },
    {
      id: 'development-automation',
      index: '04',
      title: 'Development & Automation',
      summary:
        'Building practical software and automated workflows with Python, Flask, Java, MySQL, modern web fundamentals, Docker, Git, and GitHub Actions CI/CD.',
      tags: ['Python & Flask', 'Java', 'MySQL', 'GitHub Actions', 'Docker & Git'],
    },
    {
      id: 'entrepreneurship',
      index: '05',
      title: 'Entrepreneurship',
      summary:
        'Building ventures from concept to digital presence, exploring business opportunities, creative technology, and practical product positioning.',
      tags: ['Vayu Technology Labs', 'Digital Strategy', 'Venture Building', 'Product Pitching'],
    },
    {
      id: 'research-innovation',
      index: '06',
      title: 'Research & Innovation',
      summary:
        'Applied empirical research, sustainable human–computer interaction (HCI), usability evaluation, and evidence-based product iteration.',
      tags: ['Empirical HCI', 'Mixed-Methods Research', 'Sustainable Tech', 'Product Design'],
    },
  ],
  sculptureDimensions: [
    {
      id: 'technology',
      label: 'Technology',
      index: '01',
      material: 'Brushed Dark Titanium',
      headline: 'Understanding how systems work beneath the surface.',
      description:
        'From relational databases and Flask APIs to automated CI/CD workflows, technology is most meaningful when it solves tangible human problems cleanly.',
      ctaLabel: 'Explore Selected Projects',
      to: '/projects',
    },
    {
      id: 'cloud',
      label: 'Cloud & Infrastructure',
      index: '02',
      material: 'Natural Travertine Stone',
      headline: 'Foundations engineered for resilience and clarity.',
      description:
        'Hands-on foundation across Nutanix multicloud infrastructure, virtualization, datacentre migration exposure, and ongoing AWS cloud architecture training.',
      ctaLabel: 'View Professional Journey',
      to: '/experience',
    },
    {
      id: 'management',
      label: 'Management',
      index: '03',
      material: 'Matte Warm Ceramic',
      headline: 'Bridging engineering execution with people and process.',
      description:
        'Grounded in Business Information Management, Google Project Management training, student governance, and coordinating large-scale campus initiatives.',
      ctaLabel: 'Read Full Biography',
      to: '/about',
    },
    {
      id: 'entrepreneurship',
      label: 'Entrepreneurship',
      index: '04',
      material: 'Smoked Architectural Glass',
      headline: 'Turning ideas into ventures and creative digital solutions.',
      description:
        'Founder of Vayu Technology Labs and Hult Prize 1st Runner-Up — exploring where digital creativity, business value, and disciplined execution intersect.',
      ctaLabel: 'Explore Vayu Tech Labs',
      to: '/projects#vayu-technology-labs',
    },
    {
      id: 'research',
      label: 'Research & Innovation',
      index: '05',
      material: 'Muted Olive Anodized Stone',
      headline: 'Testing assumptions through empirical inquiry.',
      description:
        'Author of an empirical mixed-methods HCI study evaluating GreenTrack with first-time users — scheduled for publication on January 8, 2027.',
      ctaLabel: 'Explore Research Paper',
      to: '/research',
    },
  ],
  collaborationCategories: [
    {
      index: '01',
      title: 'Career Opportunities',
      description:
        'Roles in cloud engineering, IT infrastructure, DevOps, SRE, technical presales, and solution architecture.',
    },
    {
      index: '02',
      title: 'Technology & Consulting',
      description:
        'Infrastructure setup, static cloud deployments, process documentation, and practical digital advisory.',
    },
    {
      index: '03',
      title: 'Freelance Projects',
      description:
        'Selected web applications, automation workflows, and digital experiences built with care and clarity.',
    },
    {
      index: '04',
      title: 'Research & Collaboration',
      description:
        'Joint academic inquiry in sustainable HCI, usability studies, cloud architecture, and emerging technology.',
    },
  ],
};
