/* Single source of truth for project cards and detail pages. */
window.PORTFOLIO_PROJECTS = [
  {
    id: 'mobile-hub',
    title: 'Mobile HUB',
    accent: 'text-cyan-400',
    image: 'images/MobileHub design.png',
    imageAlt: 'Mobile HUB project preview',
    cardDescription: 'A premium full-stack storefront for mobile devices and accessories, powered by React, a Node.js/Express API and a complete MySQL-backed admin portal.',
    relatedDescription: 'Full-stack mobile accessories storefront.',
    technologies: [
      { label: 'React', icon: 'fab fa-react', color: 'text-cyan-400' },
      { label: 'Tailwind', icon: 'devicon-tailwindcss-plain', color: 'text-cyan-400' },
      { label: 'Node.js', icon: 'fab fa-node-js', color: 'text-green-400' },
      { label: 'MySQL', icon: 'fas fa-database', color: 'text-blue-400' }
    ],
    cardFeatures: [
      'Glassmorphic, fully responsive storefront',
      'Admin dashboard with full product CRUD',
      'JWT/bcrypt auth & secure uploads'
    ],
    detail: {
      caption: 'Full-stack e-commerce platform',
      badge: { label: 'Featured Project', style: 'cyan', icon: 'fas fa-star' },
      category: 'E-Commerce',
      description: 'A premium, full-stack e-commerce platform for mobile devices and accessories, pairing a glassmorphic React storefront with a Node.js/Express API and a MySQL-backed admin portal for complete store management.',
      technologies: [
        { label: 'React', icon: 'fab fa-react', color: 'text-cyan-400' },
        { label: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain', color: 'text-cyan-400' },
        { label: 'Lucide Icons', icon: 'fas fa-mobile-alt', color: 'text-cyan-400' },
        { label: 'Node.js', icon: 'fab fa-node-js', color: 'text-green-400' },
        { label: 'Express.js', icon: 'fas fa-server', color: 'text-cyan-400' },
        { label: 'MySQL', icon: 'fas fa-database', color: 'text-blue-400' },
        { label: 'JWT & bcrypt', icon: 'fas fa-shield-alt', color: 'text-cyan-400' },
        { label: 'Multer', icon: 'fas fa-upload', color: 'text-cyan-400' }
      ],
      panels: [
        { title: 'Customer Storefront', items: ['Browse by category, search and view detailed specifications', 'Add devices and accessories to the cart', 'Glassmorphic, animated and fully responsive UI', 'Seamless contact forms'] },
        { title: 'Admin Portal', items: ['Real-time dashboard with store analytics', 'Full product and variant CRUD management', 'Custom categories with image uploads', 'Editable home sections, hero carousel and promo videos'] }
      ],
      actions: []
    }
  },
  {
    id: 'fashion-hub',
    title: 'Fashion HUB',
    accent: 'text-purple-400',
    image: 'images/fashion-hub-design.png',
    imageAlt: 'Fashion HUB project preview',
    cardDescription: 'A modern clothing store featuring WhatsApp-based direct ordering, catalog browsing, and a dedicated admin panel for inventory updates.',
    relatedDescription: 'Clothing store with WhatsApp ordering.',
    technologies: [
      { label: 'HTML5', icon: 'devicon-html5-plain', color: 'text-indigo-400' },
      { label: 'JavaScript', icon: 'fab fa-js', color: 'text-yellow-400' },
      { label: 'CSS', icon: 'devicon-css-plain', color: 'text-cyan-400' }
    ],
    cardFeatures: ['Direct WhatsApp Order Flow', 'Product Catalog Admin Panel', 'Fast & Clean User Experience'],
    detail: {
      caption: 'WhatsApp-powered clothing store',
      badge: { label: 'Storefront Project', style: 'pink' },
      category: 'Fashion & Retail',
      description: 'A modern clothing store that combines product browsing with a direct WhatsApp ordering flow and a dedicated admin panel for keeping the catalog and inventory up to date.',
      technologies: [
        { label: 'HTML5', icon: 'devicon-html5-plain', color: 'text-indigo-400' },
        { label: 'CSS3', icon: 'devicon-css-plain', color: 'text-cyan-400' },
        { label: 'JavaScript', icon: 'fab fa-js', color: 'text-yellow-400' },
        { label: 'WhatsApp', icon: 'fab fa-whatsapp', color: 'text-green-400' }
      ],
      panels: [
        { title: 'Customer Experience', items: ['Browse the clothing catalog by category', 'Direct WhatsApp ordering flow', 'Fast, clean and responsive interface'] },
        { title: 'Store Operations', items: ['Product catalog management', 'Inventory updates from the admin panel', 'Simple order hand-off to the store team'] }
      ],
      actions: []
    }
  },
  {
    id: 'tour-management',
    title: 'Tour Management System',
    relatedTitle: 'Tour Management',
    accent: 'text-teal-400',
    image: 'images/TourManagement design.png',
    imageAlt: 'Tour Management System project preview',
    cardDescription: 'Python-based desktop application for tour operations, managing driver details, vehicle data, payment records, and automated reports.',
    relatedDescription: 'Python desktop operations management system.',
    technologies: [
      { label: 'Python', icon: 'fab fa-python', color: 'text-yellow-400' },
      { label: 'SQLite', icon: 'devicon-sqlite-plain', color: 'text-sky-400' },
      { label: 'Excel Reports', icon: 'fas fa-file-excel', color: 'text-emerald-400' },
      { label: 'PDF Exports', icon: 'fas fa-file-pdf', color: 'text-red-400' }
    ],
    cardFeatures: ['Payment & Expense Tracking', 'Automated Excel & PDF Reports', 'Driver & Fleet Records Audit'],
    detail: {
      caption: 'Desktop operations & reporting',
      badge: { label: 'Desktop Application', style: 'teal', icon: 'fas fa-star' },
      category: 'Tour Operations',
      description: 'A Python desktop application for tour operations, bringing driver details, vehicle records, payments and automated reporting together in one place.',
      technologies: [
        { label: 'Python', icon: 'fab fa-python', color: 'text-yellow-400' },
        { label: 'SQLite', icon: 'devicon-sqlite-plain', color: 'text-sky-400' },
        { label: 'Excel Reports', icon: 'fas fa-file-excel', color: 'text-emerald-400' },
        { label: 'PDF Exports', icon: 'fas fa-file-pdf', color: 'text-red-400' }
      ],
      panels: [
        { title: 'Daily Operations', items: ['Driver and fleet record management', 'Vehicle data tracking', 'Payment and expense tracking'] },
        { title: 'Reporting', items: ['Automated Excel report generation', 'PDF exports for records and payments', 'Consolidated operational summaries'] }
      ],
      actions: []
    }
  },
  {
    id: 'event-x',
    title: 'EventX',
    accent: 'text-indigo-400',
    image: 'images/eventx-design.webp',
    imageAlt: 'EventX project preview',
    cardDescription: 'A university-focused event management platform with event creation, ticketing, QR check-in, and live polls and Q&A.',
    relatedDescription: 'University event management with QR check-in and live engagement.',
    technologies: [
      { label: 'Next.js', icon: 'devicon-nextjs-plain', color: '' },
      { label: 'PHP', icon: 'devicon-php-plain', color: '' }
    ],
    cardFeatures: ['Event Creation & Ticketing', 'QR Code Check-in', 'Live Polls & Q&A'],
    detail: {
      caption: 'University event management platform',
      badge: { label: 'Team Project', style: 'purple', icon: 'fas fa-users' },
      category: 'Uva Wellassa University of Sri Lanka',
      title: 'EventX – Event Management System',
      description: 'A university-focused platform that brings event creation, registration and ticketing, QR code check-in, and live audience engagement into one place. Built with Next.js and PHP as a team project.',
      meta: 'Contributors: Sandara, Dimal and one other teammate',
      metaIcon: 'fas fa-users',
      technologies: [
        { label: 'Next.js', icon: 'devicon-nextjs-plain', color: '' },
        { label: 'PHP', icon: 'devicon-php-plain', color: '' },
        { label: 'QR Check-in', icon: '', color: '' }
      ],
      panels: [
        { title: 'Events & Tickets', items: ['Event creation and management', 'Event registration and ticketing', 'QR code-based event check-in'] },
        { title: 'Live Engagement', items: ['Live polls during events', 'Audience Q&A', 'Simplified coordination for university events'] }
      ],
      actions: [
        { label: 'Live Demo', href: 'https://eventx.dimaljay.com/', icon: 'fas fa-external-link-alt' },
        { label: 'Source Code', href: 'https://github.com/DimalJay/eventx-frontend', icon: 'fab fa-github' }
      ]
    }
  },
  {
    id: 'ecommerce-system',
    title: 'E-Commerce Web Application',
    accent: 'text-yellow-400',
    image: 'images/ecommerce-system-design.webp',
    imageAlt: 'E-Commerce Web Application project preview',
    cardDescription: 'A responsive team-built storefront with an interactive product catalog, dynamic category filtering and a PHP retrieval API.',
    relatedDescription: 'Responsive catalog with PHP category-filter API.',
    technologies: [
      { label: 'PHP', icon: 'devicon-php-plain', color: '' },
      { label: 'JavaScript', icon: 'fab fa-js', color: 'text-yellow-400' },
      { label: 'CSS', icon: 'devicon-css-plain', color: 'text-cyan-400' },
      { label: 'Git', icon: 'fab fa-git-alt', color: 'text-orange-400' }
    ],
    cardFeatures: ['Responsive Products Page', 'PHP Category-Filter API', 'Git-Based Team Workflow'],
    detail: {
      caption: 'Catalog, filtering & PHP API',
      badge: { label: 'Team Project', style: 'amber', icon: 'fas fa-users' },
      category: 'Uva Wellassa University of Sri Lanka',
      description: 'A fully functional, responsive e-commerce web application built as a collaborative university project, with an interactive product catalog and dynamic category filtering.',
      meta: 'Contributors: Dimal, Irudini and four other teammates',
      metaIcon: 'fas fa-users',
      technologies: [
        { label: 'PHP', icon: 'devicon-php-plain', color: '' },
        { label: 'JavaScript', icon: 'fab fa-js', color: 'text-yellow-400' },
        { label: 'CSS', icon: 'devicon-css-plain', color: 'text-cyan-400' },
        { label: 'Git', icon: 'fab fa-git-alt', color: 'text-orange-400' }
      ],
      panels: [
        { title: 'My Contributions', items: ['Built the Home / Products page with responsive layouts and grid structures', 'Added interactive CSS styling for the product catalog', 'Managed Git integration, version control and conflict resolution'] },
        { title: 'Backend API', items: ['Implemented the PHP product-retrieval API', 'Dynamic filtering by Men, Women, Kids and Accessories', 'Connected the catalog to live category data'] }
      ],
      actions: [
        { label: 'Frontend Repo', href: 'https://github.com/pramodchandima/ecommerce-system', icon: 'fab fa-github' },
        { label: 'Backend Repo', href: 'https://github.com/pramodchandima/ecommerce-system-backendv', icon: 'fab fa-github' }
      ]
    }
  },
  {
    id: 'eclass-system',
    title: 'E-Class Educational System',
    accent: 'text-sky-400',
    image: 'images/eclass02.png',
    imageAlt: 'E-Class Educational System preview',
    cardDescription: 'An all-in-one educator platform with a Next.js admin portal and a Telegram bot for registration, timed quizzes and study materials.',
    relatedDescription: 'Next.js admin portal with a Telegram quiz bot.',
    technologies: [
      { label: 'Next.js', icon: 'devicon-nextjs-plain', color: '' },
      { label: 'React', icon: 'fab fa-react', color: 'text-cyan-400' },
      { label: 'Supabase', icon: 'devicon-supabase-plain', color: '' },
      { label: 'Telegram Bot', icon: 'fab fa-telegram-plane', color: 'text-sky-400' }
    ],
    cardFeatures: ['Telegram Registration & Quizzes', 'Next.js 16 Admin Portal', 'Live Leaderboard & PDF Results'],
    detail: {
      caption: 'Next.js admin portal & Telegram quiz bot',
      badge: { label: 'Education Platform', style: 'sky' },
      category: 'Next.js Admin & Telegram Bot',
      description: 'A premium all-in-one educational platform for educators, pairing a Next.js 16 administrative portal with a Telegram bot for automated registration, timed quizzes and study material distribution.',
      meta: 'Designed & Developed by Pramod',
      gallery: { main: 'images/eclass02.png', mainAlt: 'E-Class Telegram quiz preview', thumb: 'images/eclass01.png', thumbAlt: 'E-Class admin portal preview' },
      technologies: [
        { label: 'Next.js', icon: 'devicon-nextjs-plain', color: '' },
        { label: 'React', icon: 'fab fa-react', color: 'text-cyan-400' },
        { label: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain', color: 'text-cyan-400' },
        { label: 'Supabase', icon: 'devicon-supabase-plain', color: '' },
        { label: 'Node.js', icon: 'fab fa-node-js', color: 'text-green-400' },
        { label: 'Telegram Bot', icon: 'fab fa-telegram-plane', color: 'text-sky-400' }
      ],
      panels: [
        { title: 'Students', items: ['Instant registration with full name and phone number', 'Timed quizzes with native Telegram polls', 'Accuracy and response-time scoring (15s rule)', 'PDF tutorials, past papers and answer keys', 'Live leaderboard with automated results'] },
        { title: 'Administrators', items: ['Secure /admin portal with encrypted session cookies', 'Quiz creation, scheduling and channel broadcast', 'Categorized PDF study material uploads', 'Student analytics and contact directory', 'Live quiz progress and winner tracking'] }
      ],
      actions: [
        { label: 'Source Code', href: 'https://github.com/pramodchandima/EClass-OS', icon: 'fab fa-github' }
      ]
    }
  }
];
