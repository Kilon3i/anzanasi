export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  service: string
  technologies: string[]
  image: string
  images: string[]
  imageFit?: 'cover' | 'contain'
  challenges: string[]
  solutions: string[]
  results: string[]
  testimonial?: {
    quote: string
    author: string
    role: string
  }
}

export const projects: Project[] = [
  {
    id: 'ecommerce-platform',
    title: 'Kejafit.com',
    description: 'A fully functional e-commerce platform with product catalog, shopping cart, payment integration, and inventory management system.',
    longDescription: 'This comprehensive e-commerce solution was built to help a growing retail business scale their operations online. The platform features a robust product management system, secure payment processing, and real-time inventory tracking.',
    service: 'Web Application',
    technologies: ['React', 'Django', 'PostgreSQL', 'Paystack'],
    image: '/kejafit.png',
    images: ['/kejafit.png', '/kejafit-2.png', '/kejafit-dashboard.png'],
    challenges: [
      'Managing complex product catalog with variants and attributes',
      'Ensuring secure payment processing and PCI compliance',
      'Handling real-time inventory synchronization across multiple channels',
      'Optimizing performance with large product datasets'
    ],
    solutions: [
      'Implemented hierarchical product structure with flexible attribute system',
      'Integrated Stripe for secure, PCI-compliant payments with 3D Secure support',
      'Built event-driven inventory management with Redis caching',
      'Implemented pagination and advanced filtering for better performance'
    ],
    results: [
      'Online sales grew by 150% in the first six months',
      'More customers completed their purchases',
      'Customers could check out with confidence',
      'The store stayed fast as visitor numbers grew'
    ],
    testimonial: {
      quote: 'The team at Anzanasi delivered exactly what we needed. The platform has transformed our business and our customers love the experience.',
      author: 'Brian Syuki',
      role: 'Owner, Kejafit'
    }
  },
  {
    id: 'corporate-website',
    title: 'Adlucem team-building pros',
    description: 'A modern corporate website with content management, blog functionality, SEO optimization, and lead capture forms.',
    longDescription: 'A sleek, modern corporate website designed to establish a strong online presence for a mid-sized consulting firm. The site features dynamic content management, a professional blog, and integrated lead generation forms.',
    service: 'Website',
    technologies: ['Next.js', 'Tailwind CSS', 'Headless CMS'],
    image: '/adlucem.png',
    images: ['/adlucem.png', '/atbp.png', '/atbp-2.png'],
    challenges: [
      'Creating engaging, performant website with heavy media content',
      'Implementing flexible content management without developer intervention',
      'Optimizing for search engines while maintaining design aesthetics',
      'Managing multiple content types (blogs, case studies, testimonials)'
    ],
    solutions: [
      'Used Next.js static generation for lightning-fast page loads',
      'Integrated headless CMS for non-technical content updates',
      'Implemented comprehensive SEO strategies including structured data',
      'Built modular component system for flexible content layouts'
    ],
    results: [
      'More potential customers found the business through search',
      'The website helped build a stronger, more credible online presence',
      'Inbound enquiries increased by 200%',
      'More visitors stayed on the site and explored its services'
    ]
  },
  {
    id: 'muddle-app',
    title: 'Muddle',
    description: 'A cocktail recipe app for discovering drinks and finding inspiration. Coming soon to all platforms.',
    longDescription: 'Muddle is a demo cocktail recipe app created to showcase app development skills. It brings drink recipes together in one place and is coming soon to all platforms.',
    service: 'Mobile Application',
    technologies: ['Flutter', 'Django'],
    image: '/muddle.png',
    images: ['/muddle.png', '/muddle-2.png', '/muddle-3.png', '/muddle-4.png'],
    imageFit: 'contain',
    challenges: [
      'Making cocktail recipes easy to browse and enjoy',
      'Creating an app experience that feels natural on different devices',
      'Presenting recipes in a clear, appealing way',
      'Building a polished preview ahead of launch'
    ],
    solutions: [
      'Designed a simple way to explore cocktail recipes',
      'Created an app concept for use across platforms',
      'Focused the screens on clear, engaging recipe details',
      'Developed a demo to showcase the app experience'
    ],
    results: [
      'A polished demo showcasing app development skills',
      'Cocktail recipes brought together in one easy-to-browse app',
      'Designed with a consistent experience across platforms',
      'Coming soon to all platforms'
    ]
  },
  // {
  //   id: 'saas-dashboard',
  //   title: 'SaaS Dashboard',
  //   description: 'An analytics dashboard for a SaaS platform with real-time data visualization, user management, and reporting capabilities.',
  //   longDescription: 'A comprehensive analytics dashboard built for a SaaS platform, providing real-time insights into user behavior, system performance, and business metrics. The dashboard features interactive visualizations and customizable reports.',
  //   service: 'Web Application',
  //   technologies: ['Vue.js', 'Python', 'MongoDB', 'D3.js'],
  //   image: '/dashboard.png',
  //   images: ['/dashboard.png', '/profdashboard.png', '/project-previews/dashboard.svg'],
  //   challenges: [
  //     'Visualizing complex, multi-dimensional data sets',
  //     'Processing and updating analytics in near real-time',
  //     'Creating intuitive, customizable dashboard layouts',
  //     'Maintaining performance with millions of data points'
  //   ],
  //   solutions: [
  //     'Used D3.js for advanced, custom data visualizations',
  //     'Implemented server-side aggregation and caching with Python',
  //     'Built drag-and-drop dashboard builder for user customization',
  //     'Optimized data queries with proper indexing and denormalization'
  //   ],
  //   results: [
  //     'Customers could find key business insights more quickly',
  //     'Teams could tailor reports to the information they needed',
  //     'User engagement increased by 180%',
  //     'Large amounts of business information were easier to understand'
  //   ]
  // },
  {
    id: 'classic-auto-spares',
    title: 'Classic Auto Spares',
    description: 'A web application for managing auto parts inventory and sales, with real-time stock updates and customer order management.',
    longDescription: 'A comprehensive inventory management system for auto parts retailers, providing real-time stock tracking, sales analytics, and customer order processing capabilities.',
    service: 'Web Application',
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    image: '/classic auto parts.png',
    images: ['/classic auto parts.png', '/classicautoparts-2.png', '/classicautoparts-3.png'],
    challenges: [
      'Integrating real-time reservation system with restaurant management',
      'Handling peak usage during meal times with consistent performance',
      'Providing accurate location-based restaurant discovery',
      'Managing user authentication and payment processing'
    ],
    solutions: [
      'Built efficient reservation engine with conflict detection',
      'Implemented load balancing and caching for peak hours',
      'Integrated Google Maps API for accurate geolocation and search',
      'Integrated Stripe Connect for secure payments'
    ],
    results: [
      'Staff can keep track of parts and stock in one place',
      'Customers can find the parts they need more easily',
      'Orders are easier to manage from request through to fulfilment',
      'The business has a clearer view of its sales and inventory'
    ]
  },
  // {
  //   id: 'ai-chatbot',
  //   title: 'AI Chatbot Integration',
  //   description: 'A web app featuring an AI-powered customer support chatbot with natural language processing and integration with existing systems.',
  //   longDescription: 'An intelligent customer support solution powered by AI, providing 24/7 assistance to customers. The chatbot seamlessly integrates with existing customer support systems and learns from interactions to improve responses.',
  //   service: 'Web Application',
  //   technologies: ['TypeScript', 'OpenAI API', 'WebSocket'],
  //   image: '/project-previews/chat.svg',
  //   images: ['/project-previews/chat.svg', '/project-previews/tasks.svg', '/project-previews/dashboard.svg'],
  //   challenges: [
  //     'Training AI model to understand context and intent accurately',
  //     'Integrating chatbot with multiple backend systems',
  //     'Handling complex customer queries and escalation',
  //     'Ensuring low latency responses for real-time conversation'
  //   ],
  //   solutions: [
  //     'Fine-tuned OpenAI models with company-specific training data',
  //     'Built middleware layer for seamless system integrations',
  //     'Implemented intelligent routing for query escalation to human agents',
  //     'Used WebSockets for real-time bidirectional communication'
  //   ],
  //   results: [
  //     'Resolved 80% of customer queries without human intervention',
  //     '40% reduction in support team workload',
  //     'Improved customer satisfaction scores by 25%',
  //     'Reduced average response time from 5 minutes to 10 seconds'
  //   ]
  // }
]

export function getProject(id: string): Project | undefined {
  return projects.find(p => p.id === id)
}

export function getAllProjects(): Project[] {
  return projects
}
