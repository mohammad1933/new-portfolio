export const defaultPortfolio = {
  profile: {
    name: 'Tariq Haddad',
    initials: 'TH',
    role: 'Full-Stack Product Engineer',
    availability: 'Available for opportunities',
    heroTitle: 'Building digital products that solve real problems.',
    heroDescription:
      "I'm a software engineer focused on building thoughtful, scalable web applications and turning complex ideas into practical digital experiences.",
    heroImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCqxMZmo42Hmx8wrzAzFl2-FeJpz-BTF3NLc2y5fBbWAJHvE1qL-5NdwtJYqnc1J59_tP18-i_IiCZDMAg4-qUzTxqD_SmqQtMVoRnZfMc29buEu6hE68npc0ydMHD3lPNe2B2iqBEEYv1GEKbEHoqvnxVUVlF9U3_gROeTwBQEFlmiHJcmH2_8MyzsvCm-1s4LYmeXosvCncEblRAtLq6SKU3rWTlRuJ5bd_-4GFCbhUbnltLe-iGNesCjeMA',
    heroImageAlt: 'Abstract architectural geometric sculpture representing structured software engineering',
    heroCaption: 'Systems · Product · Craft',
    email: 'hello@tariqhaddad.dev',
    github: 'https://github.com',
    linkedIn: 'https://linkedin.com',
    cvUrl: '',
    footerTagline: 'Full-Stack Product Engineer — Building digital products. Solving real-world problems.',
    footerCopyright: '© 2026 Tariq Haddad',
  },
  about: {
    title: 'More than writing code.',
    introduction:
      "I'm a software engineer interested in building meaningful digital products. My approach combines engineering, product thinking, and problem-solving.",
    description:
      'I enjoy understanding how businesses work, identifying real challenges, and developing practical software solutions that improve the way people work and interact with technology.',
    strengths: [
      { title: 'Software Engineering Background', icon: 'terminal' },
      { title: 'Full-Stack Development', icon: 'layers' },
      { title: 'Product-Oriented Thinking', icon: 'deployed_code' },
      { title: 'Continuous Learning', icon: 'trending_up' },
    ],
  },
  projects: [
    {
      id: 'anc-najjar-furniture',
      number: '01',
      category: 'B2B Digital Platform',
      title: 'ANC Najjar Furniture',
      description:
        'A digital product showcase designed for a furniture and fabric trading business, helping customers explore fabric collections, colors, and product information.',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrB4rXfpfi-WHfN6M5T4Y3di1X6hKGO_J3ebufbpb4Tfxs6hQteQquUEXJhAdLRzEr1p-1XJWCZO0HQrBJYyE8Gnn270jqYRFdJizrxQi3sYW2LPelfU6nzV5dB4LQ_Sk-UhcxEV9xeyjOo2ADyeBPD0EBZQII59qcyKpmeqQWq7nZfoC5r7laedIAjiJDrf3WGrQLM-ljv9RAh0Wdy-xv5IhcCAfWyaQ3QnJTL13Tg61x9N44-DIWWL95iLXSRy3nBerfY',
      imageAlt: 'ANC Najjar Furniture B2B digital product showcase interface',
      technologies: ['Laravel', 'React', 'MySQL', 'REST API'],
      featured: true,
      liveUrl: '',
      sourceUrl: '',
      role: 'Full-Stack Product Engineer',
      overview:
        'ANC Najjar Furniture needed a structured digital catalog to present upholstery fabrics, textile collections, and furniture offerings to trade buyers and showroom clients without relying on static PDFs or manual catalog updates.',
      problem:
        'Buyers needed to filter collections by fabric type, color family, and usage specifications quickly, while internal staff required a straightforward administrative workflow to organize collections, attach high-resolution swatch imagery, and keep product availability accurate.',
      responsibilities: [
        'Translated business and catalog workflows into a relational MySQL schema and RESTful API.',
        'Built the React frontend for browsing collections, inspecting color variants, and filtering specifications.',
        'Implemented administrative CRUD endpoints and role-based access control in Laravel.',
      ],
      backend:
        'Laravel REST API serving structured collection, variant, and specification endpoints with clean validation and MySQL indexing for multi-attribute filtering.',
      frontend:
        'Component-driven React interface with responsive swatch grids, instant color-variant switching, and clean detail views tailored for desktop and tablet browsing.',
      features: [
        {
          title: 'Collection & Swatch Explorer',
          description: 'Filterable catalog organized by fabric line, texture, and color palette.',
        },
        {
          title: 'Product Specification Sheets',
          description: 'Structured technical details including composition, width, and care notes.',
        },
      ],
      screenshots: [
        {
          image:
            'https://lh3.googleusercontent.com/aida/ALJJyrB7Z8ekrfhhlfarWtwVHQddVnmSFit_dfvBo5rqoMeElMk2PskaUJ1YCPqGbnhwtzbrcNXjCsgHtDVkNMDeiNhegkGsEqrq0WrhBtaO09X-CJ93WtxI5A5p77JaTiN5FQPY7KwPXEA5xXZq5e6M2k0nQKgLz1Fp4o0c-DLwYPeYvJOZwP1OSXNWzlE6siSrPAMRyo5oYjwoVKeWowfVQ9Vjzrv8X4Uul7uUzwXlVPom1bpU42rXze7jejHRHbnXqQvg',
          alt: 'Fabric specification and color variant detail screen',
          caption: 'Fabric specification matrix and interactive color variant selector.',
        },
        {
          image:
            'https://lh3.googleusercontent.com/aida/ALJJyrB4rXfpfi-WHfN6M5T4Y3di1X6hKGO_J3ebufbpb4Tfxs6hQteQquUEXJhAdLRzEr1p-1XJWCZO0HQrBJYyE8Gnn270jqYRFdJizrxQi3sYW2LPelfU6nzV5dB4LQ_Sk-UhcxEV9xeyjOo2ADyeBPD0EBZQII59qcyKpmeqQWq7nZfoC5r7laedIAjiJDrf3WGrQLM-ljv9RAh0Wdy-xv5IhcCAfWyaQ3QnJTL13Tg61x9N44-DIWWL95iLXSRy3nBerfY',
          alt: 'B2B collection grid and filter bar',
          caption: 'Collection overview with category filtering and high-contrast swatch cards.',
        },
      ],
      challenges:
        'Modeling nested fabric collections where each product carries multiple colorways and technical attributes required careful normalization in MySQL. Separating base product metadata from variant swatch records kept API responses lean and queryable.',
      lessons:
        'Designing the data model alongside real showroom workflows prevented unnecessary complexity in the admin panel and reinforced how closely database structure shapes frontend usability.',
    },
    {
      id: 'task-management-platform',
      number: '02',
      category: 'Full-Stack Web Application',
      title: 'Task Management Platform',
      description:
        'A collaborative task management application focused on projects, team invitations, task assignments, permissions, and notifications.',
      image: '/images/project-preview.png',
      imageAlt: 'Dark task management dashboard with projects, tasks, and team members',
      technologies: ['Laravel', 'React', 'MySQL', 'WebSockets'],
      featured: false,
      liveUrl: '',
      sourceUrl: '',
    },
    {
      id: 'personal-portfolio',
      number: '03',
      category: 'Personal Digital Experience',
      title: 'Personal Portfolio',
      description:
        'A carefully designed personal portfolio showcasing engineering projects, technical expertise, and professional identity.',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrAf57vWWHXnRVylfVHu_ubp_q3athLI_OfvHF55Pn9CTpPP09TL-fXqJVmtYcjo-7-8Qdtfthv8N5ycSQBsr4IHCC6BUuED24RyP516NyG3FtNFjaKYmiVB_Jqc_4_vFbjCWnrqAaXEZRYYoWz_J5DnGup5MAVNohJX_NaZWB5vmlXRmPP-ldUY0X_evNBmAcC1xcng2UbkuaS0GfZiEWRFCnN26AoxSiq2CKPgMuMZtS_x8DftKy0p4HypNcv-L5NLGWkCJg',
      imageAlt: 'Minimal personal developer portfolio website interface',
      technologies: ['React', 'Modern CSS', 'Responsive Design'],
      featured: false,
      liveUrl: '',
      sourceUrl: '',
    },
  ],
  skills: [
    { title: 'Frontend', items: ['JavaScript', 'React', 'HTML5', 'CSS3', 'Tailwind CSS'] },
    {
      title: 'Backend',
      items: ['PHP', 'Laravel', 'REST APIs', 'Authentication & Authorization', 'Application Architecture'],
    },
    { title: 'Database', items: ['MySQL', 'Database Design', 'Query Optimization'] },
    { title: 'Tools & Workflow', items: ['Git', 'GitHub', 'Docker', 'Postman', 'Linux'] },
    {
      title: 'Additional Interests',
      items: ['Cloud Computing', 'DevOps', 'AI Integration', 'Software Architecture'],
      wide: true,
    },
  ],
  principles: [
    {
      title: 'Understand',
      description:
        'Understand the business requirements and the actual problem before choosing a technical solution.',
    },
    {
      title: 'Engineer',
      description: 'Build maintainable, scalable, and well-structured software with attention to detail.',
    },
    {
      title: 'Improve',
      description: 'Continuously learn, refine, and improve the product and engineering process.',
    },
  ],
}
