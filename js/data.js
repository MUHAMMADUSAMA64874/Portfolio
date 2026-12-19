/**
 * Portfolio content — single source of truth.
 *
 * RULES (do not break these):
 *  1. Every project the owner has built belongs here. Do not trim the archive.
 *  2. `status` must reflect a real check. Never label a dead site "live".
 *  3. Every status carries `verified` (the date it was last checked).
 *  4. One contact email: meta.email. Never hard-code another address.
 */

export const meta = {
  name: 'Muhammad Usama',
  role: 'Senior Full-Stack & AI Engineer',
  location: 'Karachi, Pakistan',
  email: 'tahir12721@gmail.com',
  phone: '+92 320 7101485',
  whatsapp: 'https://wa.me/923207101485',
  linkedin: 'https://www.linkedin.com/in/muhammad-usama-5996bb24b/',
  github: 'https://github.com/MUHAMMADUSAMA64874',
  resume: './Muhammad-Usama-CV.pdf',
  headline: 'Senior Full-Stack & AI Engineer',
  since: 'January 2021',
  availability: 'Available now · 0-day notice',
  workModes: 'Remote worldwide · Hybrid / on-site in Karachi',
  timezone: 'PKT (UTC+5)',
  site: 'https://muhammadusama64874.github.io/Portfolio/',
  lastAudit: '2026-11-16',
  auditNote: 'Statuses marked Offline represent preserved projects whose work and codebase still exist.'
};

export const statusMeta = {
  live: { label: 'Live', tone: 'live', description: 'Public site is online and serving.' },
  staging: { label: 'Staging', tone: 'staging', description: 'Preview or client staging build.' },
  local: { label: 'Local build', tone: 'local', description: 'Runs locally — offline project.' },
  archive: { label: 'Archive', tone: 'archive', description: 'Preserved / restored project.' },
  github: { label: 'GitHub', tone: 'github', description: 'Source available on GitHub.' },
  preview: { label: 'Preview only', tone: 'preview', description: 'Screenshot available. Public URL unconfirmed.' },
  down: { label: 'Offline', tone: 'down', description: 'Offline — archived client project.' }
};

export const experience = [
  {
    "role": "AI Automation & Full-Stack Developer",
    "company": "Codencoders",
    "location": "Karachi",
    "period": "Feb 2026 – Present",
    "description": "I build storefronts, custom plugins and content models that let client teams edit their own pages."
  },
  {
    "role": "Full Stack Engineer",
    "company": "Self-employed",
    "location": "Remote",
    "period": "Jan 2021 – Present",
    "description": "I connect websites to payment, booking and CRM systems through APIs and webhooks."
  },
  {
    "role": "n8n Automation Engineer",
    "company": "Decotechs",
    "location": "Karachi",
    "period": "Sep 2025 – Feb 2026",
    "description": "I shipped 81+ workflows with n8n and Make.com. One uses local Llama 3.2 for monthly reporting, saving an estimated 15–20 hours a month."
  },
  {
    "role": "Lead WordPress & Migration Engineer",
    "company": "Chef Academy of London & Online",
    "location": "UK, freelance",
    "period": "2025 – Present",
    "description": "I led the six-language migration and developed the enrolment and waitlist plugin for the London academy."
  },
  {
    "role": "WordPress Developer",
    "company": "Diznik",
    "location": "Karachi",
    "period": "Jul 2024 – Jul 2025",
    "description": "I turned Figma designs into WordPress themes and WooCommerce stores and handled deployments."
  },
  {
    "role": "Web Developer Intern",
    "company": "XPACE Technologies (Pvt) Ltd",
    "location": "Karachi",
    "period": "May 2024 – Jul 2024",
    "description": "I worked across Laravel endpoints, MySQL data models and responsive interfaces."
  },
  {
    "role": "WordPress Developer Intern",
    "company": "BrandSoft Solutions",
    "location": "Karachi",
    "period": "Oct 2023 – Feb 2024",
    "description": "I customised WooCommerce flows, fixed theme issues and built a staff certificate plugin."
  },
  {
    "role": "SEO & WordPress Intern",
    "company": "DigiSkills.pk",
    "location": "remote",
    "period": "Nov 2022 – Jan 2023",
    "description": "I worked on WordPress content structure and on-page search optimisation."
  }
];

export const projects = [
  // ── Featured flagship work ──────────────────────────────────────────────
  {
    id: 'seercon',
    title: 'Seercon Engineering & Trading',
    subtitle: 'Interactive 3D steel workshop',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    featured: true,
    role: 'WordPress & 3D developer',
    summary: 'I modelled a steel workshop in Three.js and integrated it into Seercon’s WordPress services page. The exploded view lifts the roof to reveal the crane and its supports.',
    tech: ['Three.js', 'WebGL', 'JavaScript', 'WordPress', 'PHP'],
    image: 'assets/images/seercon-workshop.webp',
    imageCaption: 'Assembled',
    gallery: [{ src: 'assets/images/seercon-exploded.webp', caption: 'Exploded' }],
    link: 'http://seercon.com/',
    linkLabel: 'Visit Seercon',
    secondaryLink: { url: 'http://seercon.com/services/#industrial-steelwork', label: 'Try the 3D model' }
  },
  {
    id: 'n8n-workflow-hub',
    title: 'Reporting automation at Decotechs',
    subtitle: 'AI reporting, PDF search and document extraction',
    category: 'AI & Automation',
    status: 'local',
    featured: true,
    role: 'Automation architecture & delivery',
    summary: 'I delivered 81+ workflows across n8n and Make at Decotechs. My 16 public examples include local LLM reporting, document extraction and retrieval-augmented generation (RAG).',
    highlights: [
      '81+ workflows shipped across lead capture, content, scraping and reporting',
      'Patterns for retries, error branches and idempotent re-runs',
      'LLM steps wrapped with validation before anything reaches a client system'
    ],
    tech: ['n8n', 'Make.com', 'LLMs', 'RAG', 'Gemini', 'Claude', 'Supabase', 'Ollama', 'REST APIs', 'Web scraping', 'MySQL'],
    image: 'assets/images/n8n-workflow-hub.webp',
    thumb: 'assets/images/thumbs/n8n-workflow-hub.webp',
    link: './n8n-hub.html',
    linkLabel: 'Open Workflow Hub',
    gallery: []
  },
  {
    id: 'chef-academy',
    title: 'Chef Academy of London & Online',
    subtitle: 'WordPress build + 6-language Joomla → WordPress migration',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    featured: true,
    role: 'Lead WordPress & migration engineer (freelance)',
    summary: 'I led the London academy’s migration from Joomla to WordPress in six languages. I also built the enrolment plugin and maintain the separate online learning site.',
    highlights: [
      '3,474 legacy URLs mapped to 301 redirects',
      '6 languages with Polylang Pro and 26 cross-language routing and taxonomy conflicts fixed',
      '72 Stripe payment links audited and re-mapped for enrolment deposits',
      'Custom course-booking plugin: intake dates, waitlists and enrolment forms'
    ],
    tech: ['WordPress', 'WooCommerce', 'Polylang Pro', 'Stripe', 'PHP', 'Elementor'],
    image: 'assets/images/course-london.webp',
    thumb: 'assets/images/thumbs/chefacademyonline.webp',
    link: 'https://www.chefacademyoflondon.com/en/course/professional-chef-course/',
    linkLabel: 'View London course',
    secondaryLink: { url: 'https://www.chefacademyonline.co.uk/', label: 'Online academy' },
    gallery: [{ src: 'assets/images/chefacademyonline.webp', caption: 'Online academy' }, { src: 'assets/images/chef-academy-booking.webp', caption: 'Booking plugin' }]
  },
  {
    id: 'commander-safeguard',
    title: 'Commander Safeguard Web Museum',
    subtitle: 'Restoring a 2005–2016 Flash-era site',
    category: 'Full-Stack & Apps',
    status: 'archive',
    featured: true,
    role: 'Archive engineering & front-end',
    summary: 'A preservation project that rebuilds the Commander Safeguard website across ten playback points from 2005 to 2016, serving original Wayback assets and running surviving Flash games through a local Ruffle runtime.',
    highlights: [
      'Ten restored snapshots spanning three major layout eras',
      'Wayback asset pipeline with alias mapping for missing files',
      'Flash games playable again through Ruffle instead of a dead plugin'
    ],
    tech: ['Node.js', 'Ruffle', 'Wayback CDX', 'HTML', 'CSS', 'JavaScript'],
    image: 'assets/images/commander-safeguard.webp',
    link: './commander-safeguard/',
    linkLabel: 'Explore Web Museum',
    gallery: [
      { src: 'assets/images/commander/catalogue.webp', caption: 'Character catalogue' },
      { src: 'assets/images/commander/games.webp', caption: 'Games index' },
      { src: 'assets/images/commander/snapshot-2007.webp', caption: '2007 layout' }
    ]
  },
  {
    id: 'skl-watches',
    title: 'SKL Luxury Watches',
    subtitle: 'Luxury watch store on WordPress + WooCommerce',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    featured: true,
    role: 'WordPress & WooCommerce development',
    summary: 'A luxury watch storefront built on WordPress and WooCommerce with Elementor, designed around large product imagery and a restrained buying flow.',
    highlights: ['WooCommerce catalogue and checkout tailored for high-value products', 'Product pages tuned for high-resolution photography', 'Production deployment for the live storefront'],
    tech: ['WordPress', 'WooCommerce', 'Elementor', 'PHP'],
    image: 'assets/images/skl-watches.webp',
    link: 'https://skl-watches.com/',
    linkLabel: 'Visit live site',
    gallery: []
  },
  {
    id: 'qrlytics',
    title: 'QRlytics Attribution & Telemetry',
    subtitle: 'Dynamic QR campaigns with live attribution',
    category: 'Full-Stack & Apps',
    status: 'staging',
    verified: '2026-12-20',
    featured: true,
    role: 'Full-stack development',
    summary: 'I built a Laravel platform for changing QR destinations after printing and tracking scans by campaign.',
    highlights: [
      'Dynamic QR destinations that can change without reprinting',
      'Scan telemetry with per-campaign attribution',
      'Dashboard views for campaigns and live activity'
    ],
    tech: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'REST APIs'],
    image: 'assets/images/qrlytics.webp',
    link: 'https://mediumseagreen-sandpiper-209946.hostingersite.com/',
    linkLabel: 'Open staging site',
    gallery: []
  },
  {
    id: 'hairforce-1',
    title: 'Hairforce 1 Barbershop & Academy',
    subtitle: 'East London barbershop and training academy',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    featured: true,
    role: 'WordPress development',
    summary: 'A barbershop and barbering academy in East London. The site carries two audiences — walk-in clients and students — with course information and bookings alongside the shop.',
    highlights: [
      'Dual-audience navigation for clients and academy students',
      'Custom post types for courses and team members',
      'Built for fast mobile loading, where most of the traffic lands'
    ],
    tech: ['WordPress', 'PHP', 'JavaScript', 'ACF'],
    image: 'assets/images/hairforce-1-v1.webp',
    link: 'https://hairforce-1.co.uk/training-academy/',
    linkLabel: 'Visit live site',
    gallery: []
  },
  {
    id: 'asl-gesture-interpreter',
    title: 'Real-Time ASL Gesture Interpreter',
    subtitle: 'On-device letter recognition for Android',
    category: 'AI & Automation',
    status: 'local',
    featured: true,
    role: 'Computer vision & Android',
    summary: 'I built a Kotlin app that recognises individual ASL hand shapes on an Android phone and overlays the predicted letter on the camera view.',
    highlights: [
      'On-device hand tracking and gesture classification',
      'Live camera overlay with recognised letters',
      'CameraX, MediaPipe and TensorFlow Lite in a Kotlin app'
    ],
    tech: ['Kotlin', 'Android', 'CameraX', 'MediaPipe', 'TensorFlow Lite'],
    image: 'assets/images/asl-gesture-interpreter.webp',
    link: '',
    linkLabel: '',
    gallery: []
  },
  {
    id: 'seaholm',
    title: 'Seaholm Automatic',
    subtitle: 'Shopify storefront and theme system',
    category: 'Shopify & E-Commerce',
    status: 'live',
    verified: '2026-12-20',
    featured: true,
    role: 'Shopify theme development',
    summary: 'I developed Shopify sections and templates for a watch retailer. Product photography and specifications had to work on both collection pages and individual product pages.',
    highlights: [
      'Custom Shopify sections and product templates',
      'Editorial layouts for collections and featured pieces',
      'Theme source maintained in its own repository'
    ],
    tech: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
    image: 'assets/images/seaholm.webp',
    thumb: 'assets/images/thumbs/seaholm.webp',
    link: 'https://seaholmautomatic.com/',
    linkLabel: 'Visit live site',
    gallery: []
  },
  {
    id: 'equinix-edge',
    title: 'EQUESSYS power calculator',
    subtitle: 'React + Vite marketing site with a power calculator',
    category: 'Full-Stack & Apps',
    status: 'live',
    verified: '2026-12-20',
    featured: true,
    role: 'Front-end development',
    summary: 'I built the React interface for a data centre planning tool, along with service navigation, regional controls and project pages for EQUESSYS.',
    highlights: [
      'Single-page React app built with Vite, deployed as a static bundle',
      'Interactive data-centre power / rack calculator',
      'Light and dark themes, global region switcher and privacy consent controls'
    ],
    tech: ['React', 'Vite', 'JavaScript', 'CSS'],
    image: 'assets/images/equinix.webp',
    link: 'https://equessys.com/tools',
    linkLabel: 'Open calculator'
  },

  // ── WordPress & CMS ─────────────────────────────────────────────────────
  {
    id: 'cut-and-taste-lv',
    title: 'Cut and Taste LV',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'Website development',
    summary: 'Food and catering brand site with custom layouts and menu-led layouts.',
    tech: ['Squarespace', 'CSS', 'Content design'],
    image: 'assets/images/cutandtastelv.webp',
    link: 'https://www.cutandtastelv.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'old-money',
    title: 'Old Money',
    category: 'Shopify & E-Commerce',
    status: 'live',
    verified: '2026-12-20',
    role: 'Website development',
    summary: 'Fashion retail site with editorial collection pages.',
    tech: ['Shopify', 'Liquid', 'CSS'],
    image: 'assets/images/oldmoney.webp',
    link: 'https://old-money.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'varsovia-moda',
    title: 'Varsovia Moda',
    category: 'Shopify & E-Commerce',
    status: 'live',
    verified: '2026-12-20',
    role: 'Website development',
    summary: 'Womenswear label storefront. Now served from its current domain after a migration.',
    tech: ['Shopify', 'Liquid', 'CSS'],
    image: 'assets/images/varsoviamoda.webp',
    link: 'https://www.varsovia-moda.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'bellarosa-mode',
    title: 'Bellarosa Mode',
    category: 'Shopify & E-Commerce',
    status: 'live',
    verified: '2026-12-20',
    role: 'Website development',
    summary: 'Fashion storefront with a custom theme and product-led landing pages.',
    tech: ['Shopify', 'Liquid', 'CSS'],
    image: 'assets/images/bellarosa.webp',
    link: 'https://bellarosamode.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'editing-dock',
    title: 'Editing Dock',
    category: 'WordPress & CMS',
    status: 'down',
    statusNote: 'The public site returned a server error.',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Video editing studio site with service packages and a conversion-focused landing page.',
    tech: ['WordPress', 'PHP', 'JavaScript'],
    image: 'assets/images/editingdock.webp',
    previousUrl: 'https://editing-dock.com/',
    link: '',
    linkLabel: ''
  },
  {
    id: 'anchor-energy-partners',
    title: 'Anchor Energy Partners',
    category: 'Full-Stack & Apps',
    status: 'preview',
    statusNote: 'The public link could not be verified during the last check.',
    verified: '2026-12-20',
    role: 'Website development',
    summary: 'Energy investment firm site with a corporate content structure and deal-focused pages.',
    tech: ['Custom build', 'HTML', 'CSS', 'JavaScript', 'PHP'],
    image: 'assets/images/anchorenergy.webp',
    previousUrl: 'https://www.anchorenergypartners.com/',
    link: '',
    linkLabel: ''
  },
  {
    id: 'kinfolk',
    title: 'Kinfolk',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Editorial lifestyle publication build with long-form article templates.',
    tech: ['WordPress', 'PHP', 'JavaScript'],
    image: 'assets/images/kinfolk.webp',
    link: 'https://www.kinfolk.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'sm-plastic-industries',
    verified: '2026-11-02',
    title: 'SM Plastic Industries',
    category: 'Shopify & E-Commerce',
    status: 'down',
    role: 'Website development',
    summary: 'Shopify storefront for a plastics manufacturer. The store is currently closed — Shopify shows "Store unavailable".',
    tech: ['Shopify', 'Liquid'],
    image: 'assets/images/smplasticindustries.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'ideales-wasser',
    title: 'Ideales Wasser',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Water treatment company site, now live on its rebranded domain.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/idealeswasser.webp',
    link: 'https://ideal-water.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'home-sweet-linens',
    title: 'Home Sweet Linens',
    category: 'Shopify & E-Commerce',
    status: 'live',
    verified: '2026-12-20',
    role: 'Website development',
    summary: 'Home textiles storefront with a product catalogue.',
    tech: ['Shopify', 'Liquid', 'CSS'],
    image: 'assets/images/homesweetlinens.webp',
    link: 'https://homesweetlinens.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'sow-fertility',
    title: 'Sow Fertility',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'Website development',
    summary: 'Fertility clinic site with treatment pages and appointment enquiries.',
    tech: ['Webflow', 'CSS', 'Interactions'],
    image: 'assets/images/sowfertility.webp',
    link: 'https://www.sowfertility.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'jdc-welfare',
    title: 'JDC Welfare',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Welfare organisation site with donation-focused content and campaign pages.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/jdcwelfare.webp',
    link: 'https://jdcwelfare.org/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'rogue-logics',
    title: 'Rogue Logics',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Technology consultancy site with service and case-study sections.',
    tech: ['WordPress', 'PHP', 'JavaScript'],
    image: 'assets/images/roguelogics.webp',
    link: 'https://roguelogics.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'dawate-islami-usa',
    title: 'Dawate Islami USA',
    category: 'Full-Stack & Apps',
    status: 'live',
    verified: '2026-12-20',
    role: 'Website development',
    summary: 'Large multi-section organisation site with events, media and donation content.',
    tech: ['Next.js', 'React', 'Node.js'],
    image: 'assets/images/dawateislamiusa.webp',
    link: 'https://www.dawateislamiusa.org/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'zini-technologies',
    title: 'Zini Technologies',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Software services company site with service pages and lead capture.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/zinitechnologies.webp',
    link: 'https://zinitechnologies.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'flint-rock-suites',
    title: 'Flint Rock Suites',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Hospitality and short-stay accommodation site with room listings and enquiries.',
    tech: ['WordPress', 'PHP', 'ACF'],
    image: 'assets/images/flintrocksuites.webp',
    link: 'https://flintrocksuites.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'noveha',
    title: 'Noveha',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Brand and product site built on a custom WordPress theme.',
    tech: ['WordPress', 'WooCommerce', 'Elementor', 'PHP'],
    image: 'assets/images/noveha.webp',
    link: 'https://noveha.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'heaven-dream-homes',
    title: 'Heaven Dream Homes',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Real estate site with property listings and enquiry forms.',
    tech: ['WordPress', 'PHP', 'ACF'],
    image: 'assets/images/heavendreamhomes.webp',
    link: 'https://heavendreamhomes.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'solidifyy',
    title: 'Solidifyy',
    category: 'Full-Stack & Apps',
    status: 'live',
    verified: '2026-12-20',
    role: 'Website development',
    summary: 'Business services site with a custom theme and conversion-focused landing pages.',
    tech: ['Custom build', 'HTML', 'CSS', 'JavaScript', 'PHP'],
    image: 'assets/images/solidifyy.webp',
    link: 'https://solidifyy.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'the-texas-consultancy',
    title: 'The Texas Consultancy',
    category: 'WordPress & CMS',
    status: 'down',
    statusNote: 'The domain registration expired.',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Consultancy site with service structure and lead-generation pages.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/thetexasconsultancy.webp',
    previousUrl: 'https://thetexasconsultancy.com/',
    link: '',
    linkLabel: ''
  },
  {
    id: 'footy-vision',
    title: 'Footy Vision',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Football media site with article templates and video-led content.',
    tech: ['WordPress', 'PHP', 'JavaScript'],
    image: 'assets/images/footyvision.webp',
    link: 'https://footyvision.net/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'aerovex-systems',
    title: 'Aerovex Systems',
    category: 'WordPress & CMS',
    status: 'preview',
    statusNote: 'The site required browser verification during the last check.',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Engineering and systems company site with product and capability pages.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/aerovexsystems.webp',
    previousUrl: 'https://aerovexsystems.com/',
    link: '',
    linkLabel: ''
  },
  {
    id: 'codencoders',
    title: 'Codencoders Digital Agency',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Digital agency site with services, work and contact flows.',
    tech: ['WordPress', 'PHP', 'JavaScript'],
    image: 'assets/images/codencoder.webp',
    link: 'https://codencoder.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'avizone-tech',
    title: 'Avizone Tech Software House',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Software house site with service pages, portfolio and enquiry forms.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/avizonetech.webp',
    link: 'https://avizonetech.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'technosol',
    title: 'Technosol Pvt Ltd',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Corporate technology and marketing site presenting Technosol’s infrastructure, surveillance, client computing, and business solutions.',
    tech: ['WordPress', 'PHP', 'JavaScript'],
    image: 'assets/images/technosol.webp',
    thumb: 'assets/images/thumbs/technosol.webp',
    link: 'https://technosol.com.pk/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'the-quantum-north',
    title: 'The Quantum North',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Global exporter site with product categories and international enquiry flows.',
    tech: ['WordPress', 'WooCommerce', 'PHP'],
    image: 'assets/images/thequantumnorth.webp',
    link: 'https://thequantumnorth.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'vending-solutions',
    title: 'Vending Solutions',
    category: 'WordPress & CMS',
    status: 'down',
    verified: '2026-11-01',
    role: 'WordPress development',
    summary: 'Vending machine supplier site with product ranges and location enquiries. Served behind bot protection, so automated checks return 403 while the site is up in a browser.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/vendingsolutions.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'jugador-nutrition',
    title: 'Jugador Nutrition',
    category: 'WordPress & CMS',
    status: 'down',
    verified: '2026-11-01',
    role: 'WordPress development',
    summary: 'Sports nutrition storefront. Served behind bot protection, so automated checks return 403 while the site works in a browser.',
    tech: ['WordPress', 'WooCommerce', 'PHP'],
    image: 'assets/images/jugadornutrition.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'honeydew',
    title: 'Honeydew',
    category: 'WordPress & CMS',
    status: 'staging',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Client build on a temporary Hostinger preview domain, kept for review.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/honeydew.webp',
    link: 'https://honeydew-dolphin-528603.hostingersite.com/',
    linkLabel: 'Open staging site'
  },
  {
    id: 'the-pastel-papers',
    title: 'The Pastel Papers',
    category: 'WordPress & CMS',
    status: 'staging',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Stationery and paper goods storefront on a staging domain.',
    tech: ['WordPress', 'WooCommerce', 'PHP'],
    image: 'assets/images/thepastelpapers.webp',
    link: 'https://lightblue-donkey-900318.hostingersite.com/',
    linkLabel: 'Open staging site'
  },
  {
    id: 'creative-ins',
    title: 'Creative Ins',
    category: 'WordPress & CMS',
    status: 'staging',
    verified: '2026-12-20',
    role: 'WordPress development',
    summary: 'Creative studio site with service pages, project samples and a case study archive.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/creativeins.webp',
    link: 'https://darkseagreen-wallaby-778198.hostingersite.com/',
    linkLabel: 'Open staging site'
  },

  // ── Shopify & E-Commerce ────────────────────────────────────────────────
  {
    id: 'hush-puppies-sandals',
    title: 'Hush Puppies Sandals Store',
    category: 'WordPress & CMS',
    status: 'staging',
    verified: '2026-12-20',
    role: 'Shopify theme development',
    summary: 'Footwear storefront built on Shopify, currently on a staging domain.',
    tech: ['WordPress', 'WooCommerce', 'Elementor', 'PHP'],
    image: 'assets/images/hush-puppies-sandals.webp',
    link: 'https://lightpink-walrus-156419.hostingersite.com/',
    linkLabel: 'Open staging site'
  },
  {
    id: 'retrograde-bbq',
    title: 'Retrograde BBQ & Brewery',
    category: 'WordPress & CMS',
    status: 'staging',
    verified: '2026-12-20',
    role: 'Shopify theme development',
    summary: 'Restaurant and brewery storefront on a staging domain.',
    tech: ['WordPress', 'WooCommerce', 'Elementor', 'PHP'],
    image: 'assets/images/retrograde-bbq.webp',
    link: 'https://sienna-elk-247779.hostingersite.com/',
    linkLabel: 'Open staging site'
  },
  {
    id: 'inyourpostcode',
    title: 'InYourPostcode Custom Apparel',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'Shopify theme development',
    summary: 'Custom apparel store with print-on-demand style product flows.',
    tech: ['WordPress', 'WooCommerce', 'Elementor', 'PHP'],
    image: 'assets/images/inyourpostcode.webp',
    link: 'https://inyourpostcode.co.uk/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'fatima-shehzad',
    title: 'Fatima Shehzad Luxury Pret',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'Shopify theme development',
    summary: 'Luxury pret fashion store with collection-led merchandising.',
    tech: ['WordPress', 'WooCommerce', 'Elementor', 'PHP'],
    image: 'assets/images/fatimashehzad.webp',
    link: 'https://fatimashehzad.com/',
    linkLabel: 'Visit live site'
  },

  // ── Full-stack, AI and local builds ─────────────────────────────────────
  {
    id: 'dragon-throne',
    title: 'Dragon Throne 3D Experience',
    category: 'Full-Stack & Apps',
    status: 'local',
    role: 'Three.js & 3D Web Graphics',
    summary: 'A full-fidelity 3D web experience with real-time lighting, interactive dragon model animations, particle shaders, and cinematic orbit controls.',
    tech: ['Three.js', 'WebGL', 'JavaScript', 'CSS3', 'FBX/DAE 3D'],
    image: 'assets/images/dragon-throne.webp',
    thumb: 'assets/images/thumbs/dragon-throne.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'menucanvas',
    title: 'MenuCanvas Multi-Branch Restaurant Suite',
    category: 'Full-Stack & Apps',
    status: 'local',
    role: 'Full-stack development',
    summary: 'A multi-branch restaurant management suite covering menus, branches and ordering, built as a self-contained local application.',
    tech: ['PHP', 'Laravel', 'MySQL', 'JavaScript'],
    image: 'assets/images/menucanvas.webp',
    thumb: 'assets/images/thumbs/menucanvas.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'ollama-3d-character',
    title: 'Interactive 3D Character with Ollama',
    category: 'AI & Automation',
    status: 'local',
    role: 'Three.js, GSAP & local LLM integration',
    summary: 'A browser-based cartoon character built from Three.js primitives, animated with GSAP and driven by a locally hosted Ollama model for conversation.',
    highlights: [
      'Idle breathing, talking mouth, walking and gesture animations',
      'Conversation routed to a local Ollama model — no cloud calls',
      'Settings panel for model selection and animation toggles'
    ],
    tech: ['Three.js', 'GSAP', 'Ollama', 'JavaScript'],
    image: 'assets/images/ollama-character.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'website-crawler',
    title: 'Website Crawler & Capture Tool',
    category: 'AI & Automation',
    status: 'local',
    role: 'Tooling & automation',
    summary: 'A Playwright-driven crawler that walks a site, captures pages as screenshots and exports structured metadata for auditing and archiving.',
    highlights: [
      'Headless capture with configurable depth and viewport',
      'Structured output for page inventories and audits',
      'Used to produce the screenshots in this portfolio'
    ],
    tech: ['Playwright', 'Node.js', 'JavaScript'],
    image: 'assets/images/website-crawler.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'ovelo-theme',
    title: 'OVELO Coffee',
    category: 'Shopify & E-Commerce',
    status: 'staging',
    verified: '2026-12-20',
    role: 'Shopify theme development',
    summary: 'I built a Shopify storefront for a portable espresso kit. Customers can see the machine in use, check what comes in the bundle and browse the accessories separately.',
    highlights: [
      'Built reusable Liquid sections for the homepage and product pages.',
      'Integrated a product video alongside six photos in a responsive gallery.',
      'Checked the bundle image, variant and price from product page to cart.'
    ],
    tech: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
    image: 'assets/images/ovelo-theme.webp',
    link: 'https://ovelocoffee.com/',
    linkLabel: 'ovelocoffee.com (password required)'
  },
  {
    id: 'seaholm-theme-source',
    title: 'Seaholm Shopify Theme Source',
    category: 'Shopify & E-Commerce',
    status: 'local',
    role: 'Theme engineering',
    summary: 'The maintained Shopify theme behind the Seaholm storefront — sections, snippets, templates and locales.',
    tech: ['Shopify', 'Liquid', 'JavaScript'],
    image: 'assets/images/seaholm-theme.webp',
    link: 'https://seaholmautomatic.com/',
    linkLabel: 'See it live'
  },
  {
    id: 'wordpress-theme-kit',
    title: 'Custom WordPress Theme Kit',
    category: 'WordPress & CMS',
    status: 'local',
    role: 'WordPress theme development',
    summary: 'A reusable WordPress theme scaffold with build instructions, template hierarchy and block-ready styles.',
    tech: ['WordPress', 'PHP', 'SCSS', 'JavaScript'],
    image: 'assets/images/wordpress-theme-kit.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'caybookme',
    title: 'Cay Book Me',
    category: 'Full-Stack & Apps',
    status: 'local',
    role: 'Front-end development',
    summary: 'A booking-oriented landing site built as a standalone static front end.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: 'assets/images/caybookme.webp',
    thumb: 'assets/images/thumbs/caybookme.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'windows-xp-website',
    title: 'Windows XP Desktop Website',
    category: 'Frontend Practice',
    status: 'local',
    role: 'Front-end experiment',
    summary: 'A browser recreation of the Windows XP desktop — draggable windows, taskbar and start menu.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: 'assets/images/windows-xp-website.webp',
    thumb: 'assets/images/thumbs/windows-xp-website.webp',
    link: './winxp/index.html',
    linkLabel: 'Launch Windows XP Desktop'
  },

  // ── Front-end practice and concept work ─────────────────────────────────
  {
    id: 'omni-cook',
    title: 'Omni Cook',
    category: 'Frontend Practice',
    status: 'local',
    role: 'HTML & CSS',
    summary: 'Recipe and cooking concept page built with hand-written HTML and CSS.',
    tech: ['HTML', 'CSS'],
    image: 'assets/images/omni cook.webp',
    link: 'assets/images/omni cook.webp',
    linkLabel: ''
  },
  {
    id: 'mobile-concept',
    title: 'Mobile Product Concept',
    category: 'Frontend Practice',
    status: 'local',
    role: 'HTML & CSS',
    summary: 'Mobile device product landing concept.',
    tech: ['HTML', 'CSS'],
    image: 'assets/images/q-1.webp',
    link: 'assets/images/q-1.webp',
    linkLabel: ''
  },
  {
    id: 'construction-concept',
    title: 'Construction Company Concept',
    category: 'Frontend Practice',
    status: 'local',
    role: 'HTML & CSS',
    summary: 'Construction services landing page concept.',
    tech: ['HTML', 'CSS'],
    image: 'assets/images/q-2.webp',
    link: 'assets/images/q-2.webp',
    linkLabel: ''
  },
  {
    id: 'event-management',
    title: 'Event Management Concept',
    category: 'Frontend Practice',
    status: 'local',
    role: 'HTML & CSS',
    summary: 'Event planning and venue landing concept.',
    tech: ['HTML', 'CSS'],
    image: 'assets/images/restaurant.webp',
    link: 'assets/images/restaurant.webp',
    linkLabel: ''
  },
  {
    id: 'kitchen-concept',
    title: 'Kitchen Interior Concept',
    category: 'Frontend Practice',
    status: 'local',
    role: 'HTML & CSS',
    summary: 'Kitchen and interior design landing concept.',
    tech: ['HTML', 'CSS'],
    image: 'assets/images/q-6.webp',
    link: 'assets/images/q-6.webp',
    linkLabel: ''
  },
  {
    id: 'sofa-listing',
    title: 'Sofa Product Listing',
    category: 'Frontend Practice',
    status: 'local',
    role: 'HTML & CSS',
    summary: 'Product listing layout produced for an eBay storefront.',
    tech: ['HTML', 'CSS'],
    image: 'assets/images/q-3.webp',
    link: 'assets/images/q-3.webp',
    linkLabel: ''
  },
  {
    id: 'product-listing-concept',
    title: 'Product Listing Concept I',
    category: 'Frontend Practice',
    status: 'local',
    role: 'HTML & CSS',
    summary: 'Marketplace product listing layout concept.',
    tech: ['HTML', 'CSS'],
    image: 'assets/images/q-4.webp',
    link: 'assets/images/q-4.webp',
    linkLabel: ''
  },
  {
    id: 'product-listing-concept-2',
    title: 'Product Listing Concept II',
    category: 'Frontend Practice',
    status: 'local',
    role: 'HTML & CSS',
    summary: 'Second marketplace product listing layout concept.',
    tech: ['HTML', 'CSS'],
    image: 'assets/images/q-5.webp',
    link: 'assets/images/q-5.webp',
    linkLabel: ''
  },
  {
    id: 'site-parallax',
    title: 'Parallax Site Concept',
    category: 'Frontend Practice',
    status: 'local',
    role: 'HTML, CSS & JavaScript',
    summary: 'Scroll parallax landing page experiment.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: 'assets/images/q-7.webp',
    link: 'assets/images/q-7.webp',
    linkLabel: ''
  },
  {
    id: 'bootstrap-landing',
    title: 'Bootstrap Landing Page',
    category: 'Frontend Practice',
    status: 'local',
    role: 'Bootstrap',
    summary: 'Responsive landing page built with Bootstrap.',
    tech: ['HTML', 'CSS', 'Bootstrap'],
    image: 'assets/images/1.webp',
    link: 'assets/images/1.webp',
    linkLabel: ''
  },
  {
    id: 'bootstrap-form',
    title: 'Bootstrap Online Form',
    category: 'Frontend Practice',
    status: 'local',
    role: 'Bootstrap',
    summary: 'Multi-field online form with Bootstrap validation styling.',
    tech: ['HTML', 'CSS', 'Bootstrap'],
    image: 'assets/images/2.webp',
    link: 'assets/images/2.webp',
    linkLabel: ''
  },
  {
    id: 'bootstrap-knowledge',
    title: 'Bootstrap Knowledge Base',
    category: 'Frontend Practice',
    status: 'local',
    role: 'Bootstrap',
    summary: 'Knowledge base layout with article cards and navigation.',
    tech: ['HTML', 'CSS', 'Bootstrap'],
    image: 'assets/images/3.webp',
    link: 'assets/images/3.webp',
    linkLabel: ''
  },
  {
    id: 'bootstrap-cv',
    title: 'Bootstrap CV Page',
    category: 'Frontend Practice',
    status: 'local',
    role: 'Bootstrap',
    summary: 'Responsive curriculum vitae layout.',
    tech: ['HTML', 'CSS', 'Bootstrap'],
    image: 'assets/images/4.webp',
    link: 'assets/images/4.webp',
    linkLabel: ''
  },
  {
    id: 'bootstrap-business',
    title: 'Bootstrap Business Page',
    category: 'Frontend Practice',
    status: 'local',
    role: 'Bootstrap',
    summary: 'Corporate business landing layout.',
    tech: ['HTML', 'CSS', 'Bootstrap'],
    image: 'assets/images/5.webp',
    link: 'assets/images/5.webp',
    linkLabel: ''
  },
  {
    id: 'bootstrap-survey',
    title: 'Bootstrap Survey Form',
    category: 'Frontend Practice',
    status: 'local',
    role: 'Bootstrap',
    summary: 'Survey and questionnaire form layout.',
    tech: ['HTML', 'CSS', 'Bootstrap'],
    image: 'assets/images/6.webp',
    link: 'assets/images/6.webp',
    linkLabel: ''
  },
  {
    id: 'wordpress-lms',
    title: 'WordPress LMS Course Site',
    category: 'Frontend Practice',
    status: 'preview',
    statusNote: 'The original practice site could not be verified.',
    verified: '2026-12-20',
    role: 'WordPress & Python tooling',
    summary: 'A learning-management site with course listings, built with Python tooling and WordPress.',
    tech: ['WordPress', 'Python', 'PHP'],
    image: 'assets/images/lms.webp',
    previousUrl: 'http://bestcourses.42web.io/?i=1',
    link: '',
    linkLabel: ''
  },

  // ── Verified credentials ────────────────────────────────────────────────

  // ── Offline / unreachable client work (kept, not hidden) ────────────────
  {
    id: 'cellit',
    title: 'Cellit',
    category: 'WordPress & CMS',
    status: 'down',
    role: 'WordPress development',
    summary: 'Client WordPress build. The domain returned a server error on the last check; the site is kept here for the record.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/cellit.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'pure-haven',
    title: 'Pure Haven LLC',
    category: 'WordPress & CMS',
    status: 'down',
    role: 'WordPress development',
    summary: 'Client WordPress build. The domain did not resolve on the last check.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/purehaven.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'cubix-build',
    title: 'Cubix Build Construct',
    category: 'WordPress & CMS',
    status: 'down',
    role: 'WordPress development',
    summary: 'Australian construction company site. The domain did not resolve on the last check.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/cubixbuild.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'ebook-sells',
    title: 'Ebook Sells',
    category: 'WordPress & CMS',
    status: 'down',
    role: 'WordPress development',
    summary: 'Digital product storefront. The domain did not resolve on the last check.',
    tech: ['WordPress', 'WooCommerce'],
    image: 'assets/images/ebooksells.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'adept-fire',
    title: 'Adept Fire Australia',
    category: 'WordPress & CMS',
    status: 'down',
    role: 'WordPress development',
    summary: 'Fire safety services site. The domain did not resolve on the last check.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/adeptfire.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'all-operations',
    title: 'All Operations Websites',
    category: 'WordPress & CMS',
    status: 'down',
    role: 'WordPress development',
    summary: 'Agency site. The domain did not resolve on the last check.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/alloperations.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'assignment-writing-provider',
    title: 'Assignment Writing Provider',
    category: 'WordPress & CMS',
    status: 'down',
    role: 'WordPress development',
    summary: 'Service site. The domain did not resolve on the last check.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/assignmentwritingprovider.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'american-branding-experts',
    title: 'American Branding Experts',
    category: 'WordPress & CMS',
    status: 'down',
    role: 'WordPress development',
    summary: 'Branding agency site. The domain did not resolve on the last check.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/americanbrandingexperts.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'dr-makki',
    title: 'Dr. Makki',
    category: 'WordPress & CMS',
    status: 'down',
    role: 'WordPress development',
    summary: 'Clinic site. The domain did not resolve on the last check.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/drmakki.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'the-designic',
    title: 'The Designic',
    category: 'WordPress & CMS',
    status: 'down',
    role: 'WordPress development',
    summary: 'Design studio site. The domain did not resolve on the last check.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/thedesignic.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'great-feast-ballroom',
    title: 'The Great Feast Ballroom',
    category: 'WordPress & CMS',
    status: 'down',
    role: 'WordPress development',
    summary: 'Events venue site. The domain did not resolve on the last check.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/thegreatfeastballroom.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'tehreemart-store',
    title: 'Tehreemart Store',
    category: 'WordPress & CMS',
    status: 'down',
    role: 'WordPress development',
    summary: 'E-commerce storefront. The domain has expired and now redirects to a registrar parking page.',
    tech: ['WordPress', 'WooCommerce'],
    image: 'assets/images/tehreemartstore.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'pursuit-athletic-performance',
    title: 'Pursuit Athletic Performance',
    category: 'WordPress & CMS',
    status: 'down',
    role: 'WordPress development',
    summary: 'Athletic training site. The domain now redirects to a host returning a server error.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/pursuitathleticperformance.webp',
    link: '',
    linkLabel: ''
  },

  // ── Added 2026-11-01 from the CV and the DATA folder (screenshots captured that day) ──
  {
    id: 'chef-academy-booking',
    verified: '2026-11-01',
    title: 'Chef Academy Course Booking Plugin',
    subtitle: 'Intakes, waitlists and enrolment — v4.3.2',
    category: 'WordPress & CMS',
    status: 'local',
    role: 'Custom plugin development',
    summary: 'A 2,600-line custom WordPress plugin that runs course intake dates, waitlists for fully booked dates and a full enrolment application form, with admin notifications and SMTP settings.',
    highlights: [
      'Waitlist flow with a threshold alert once 5 entries are pending',
      'Direct enrolment saved to custom tables with admin email notifications',
      'Settings screen for SMTP delivery and booking rules'
    ],
    tech: ['WordPress', 'PHP', 'MySQL', 'Custom tables', 'SMTP'],
    image: 'assets/images/chef-academy-booking.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'employee-management-plugin',
    verified: '2026-11-01',
    title: 'Employee Management Plugin',
    category: 'WordPress & CMS',
    status: 'local',
    role: 'Custom plugin development',
    summary: 'A WordPress plugin that stores staff records as a custom post type and exposes a searchable employee directory through the [employee-search] shortcode.',
    tech: ['WordPress', 'PHP', 'JavaScript', 'Shortcodes'],
    image: 'assets/images/employee-management-plugin.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'custom-certificate-plugin',
    verified: '2026-11-01',
    title: 'Custom Certificate Generator Plugin',
    category: 'WordPress & CMS',
    status: 'local',
    role: 'Custom plugin development',
    summary: 'Admin pages to create and list certificates, rendered on the front end through the [display_certificate] shortcode with a printable template. Used at BrandSoft for staff achievement certificates.',
    tech: ['WordPress', 'PHP', 'Admin UI', 'Shortcodes'],
    image: 'assets/images/custom-certificate-plugin.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'page-locker-plugin',
    verified: '2026-11-01',
    title: 'WordPress Page Locker',
    category: 'WordPress & CMS',
    status: 'local',
    role: 'Custom plugin development',
    summary: 'An admin tool that locks every page, or a single page by ID, behind an unlock prompt using post-meta flags.',
    tech: ['WordPress', 'PHP'],
    image: 'assets/images/page-locker-plugin.webp',
    link: '',
    linkLabel: ''
  },
  {
    id: 'snugglebug',
    title: 'Snugglebug',
    category: 'Shopify & E-Commerce',
    status: 'live',
    verified: '2026-12-20',
    role: 'Shopify development (Codencoder)',
    summary: 'Baby clothing storefront on Shopify with seasonal collections and sale campaigns.',
    tech: ['Shopify', 'Liquid', 'CSS'],
    image: 'assets/images/snugglebug.webp',
    link: 'https://snugglebug.co/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'copa-system',
    title: 'Copa System',
    category: 'Full-Stack & Apps',
    status: 'live',
    verified: '2026-12-20',
    role: 'Web development (Codencoders)',
    summary: 'Medical AV integration company site with service pages and a lead-capture quote form.',
    tech: ['Custom build', 'HTML', 'CSS', 'JavaScript', 'PHP'],
    image: 'assets/images/copa-system.webp',
    link: 'https://copasystem.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'accretive-wm',
    title: 'Accretive Wealth Management',
    category: 'Full-Stack & Apps',
    status: 'live',
    verified: '2026-12-20',
    role: 'Web development (Codencoders)',
    summary: 'Canary Wharf wealth management firm — regulated financial services site with consultation booking.',
    tech: ['Custom build', 'HTML', 'CSS', 'JavaScript', 'PHP'],
    image: 'assets/images/accretive-wm.webp',
    link: 'https://www.accretive-wm.co.uk/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'whoopba',
    title: 'Whoopba',
    category: 'WordPress & CMS',
    status: 'live',
    verified: '2026-12-20',
    role: 'WordPress development (Codencoder)',
    summary: 'Marketing site for a white-label staffing and recruitment app platform, with product tours and demo booking.',
    tech: ['WordPress', 'PHP', 'JavaScript'],
    image: 'assets/images/whoopba.webp',
    link: 'https://www.whoopba.com/',
    linkLabel: 'Visit live site'
  },
  {
    id: 'airavizone',
    title: 'Air Avizone',
    category: 'Full-Stack & Apps',
    status: 'live',
    verified: '2026-12-20',
    role: 'Web development (Codencoders)',
    summary: 'Corporate jet charter and aviation services site with service catalogue and enquiry flow.',
    tech: ['Custom build', 'HTML', 'CSS', 'JavaScript', 'PHP'],
    image: 'assets/images/airavizone.webp',
    link: 'https://airavizone.com/',
    linkLabel: 'Visit live site'
  }
];

// Full technical stack (from the CV). Used by the skills bento.
export const stack = [
  { title: 'CMS & E-Commerce', icon: 'cms', tags: ['WordPress core & plugins', 'WooCommerce', 'Shopify / Liquid', 'ACF Pro', 'Elementor Pro', 'Kadence', 'Polylang Pro', 'WP Rocket', 'Rank Math', 'Joomla → WP migration'] },
  { title: 'AI & Automation', icon: 'ai', tags: ['n8n', 'Make.com', 'Ollama / Llama 3.2', 'OpenAI GPT-4o', 'Claude API', 'Gemini API', 'AI agents', 'Prompt engineering'] },
  { title: 'Backend & Languages', icon: 'code', tags: ['PHP', 'JavaScript ES6+', 'Python', 'Node.js', 'Express', 'Laravel', 'REST', 'GraphQL', 'WebSockets', 'Webhooks'] },
  { title: 'Scraping & Data', icon: 'data', tags: ['Playwright', 'Puppeteer', 'Cheerio', 'Apify', 'DataForSEO', 'Data cleaning'] },
  { title: 'Databases & Cloud', icon: 'cloud', tags: ['MySQL', 'PostgreSQL / Supabase', 'MongoDB', 'Vector DBs', 'NocoDB', 'Docker', 'DigitalOcean', 'Cloudways', 'cPanel'] },
  { title: 'Integrations & Tools', icon: 'tools', tags: ['Stripe', 'Meta Graph API', 'Google Workspace APIs', 'Brevo', 'HubSpot', 'Git / GitHub', 'Jira', 'ClickUp', 'Slack'] }
];

// Certifications (official images from the issuers; dates as printed on each certificate).
export const certifications = [
  { title: "HTML, CSS & Bootstrap — Certification Course for Beginners", issuer: "Udemy", date: '2023-02-16', credentialId: 'UC-46819960-3af4-4e1d-b78e-5178374527b7', url: 'https://www.udemy.com/certificate/UC-46819960-3af4-4e1d-b78e-5178374527b7/', image: 'assets/images/certs/udemy-html-css-bootstrap.webp', thumb: 'assets/images/certs/udemy-html-css-bootstrap-thumb.webp', skills: ["HTML5","CSS3","Bootstrap"] },
  { title: "HTML, CSS, and JavaScript for Web Developers", issuer: "Johns Hopkins University · Coursera", date: '2025-01-01', credentialId: '5L3TTS7YY14A', url: 'https://www.coursera.org/account/accomplishments/verify/5L3TTS7YY14A', image: 'assets/images/certs/jhu-html-css-js.webp', thumb: 'assets/images/certs/jhu-html-css-js-thumb.webp', skills: ["HTML","CSS","JavaScript"] },
  { title: "Introduction to Web Development", issuer: "University of California, Davis · Coursera", date: '2025-01-01', credentialId: 'Q5PZN7EYLJRX', url: 'https://www.coursera.org/account/accomplishments/verify/Q5PZN7EYLJRX', image: 'assets/images/certs/ucdavis-web-dev.webp', thumb: 'assets/images/certs/ucdavis-web-dev-thumb.webp', skills: ["HTML","CSS","Web development"] },
  { title: "Build a Full Website using WordPress", issuer: "Coursera Project Network", date: '2025-01-01', credentialId: 'XPQP2S9GZB0K', url: 'https://www.coursera.org/account/accomplishments/verify/XPQP2S9GZB0K', image: 'assets/images/certs/coursera-wordpress.webp', thumb: 'assets/images/certs/coursera-wordpress-thumb.webp', skills: ["WordPress","PHP","HTML"] },
  { title: "Building Web Applications in PHP", issuer: "University of Michigan · Coursera", date: '2025-02-01', credentialId: '4HVBIOSDLLRH', url: 'https://www.coursera.org/account/accomplishments/verify/4HVBIOSDLLRH', image: 'assets/images/certs/umich-php.webp', thumb: 'assets/images/certs/umich-php-thumb.webp', skills: ["PHP","HTML5","CSS"] },
  { title: "Python Basics", issuer: "University of Michigan · Coursera", date: '2025-06-01', credentialId: 'M8KWDA8FYFXH', url: 'https://www.coursera.org/account/accomplishments/verify/M8KWDA8FYFXH', image: 'assets/images/certs/umich-python.webp', thumb: 'assets/images/certs/umich-python-thumb.webp', skills: ["Python"] },
  { title: "React.js AI Chatbot built with ChatGPT, Gemini and DeepSeek", issuer: "Udemy", date: '2025-06-27', credentialId: 'UC-91a46a00-4bee-48fb-b4c1-46772dc331cc', url: 'https://www.udemy.com/certificate/UC-91a46a00-4bee-48fb-b4c1-46772dc331cc/', image: 'assets/images/certs/udemy-react-ai-chatbot.webp', thumb: 'assets/images/certs/udemy-react-ai-chatbot-thumb.webp', skills: ["React","Vite","AI APIs"] },
  { title: "Git, GitHub & Markdown Crash Course", issuer: "Udemy", date: '2025-07-06', credentialId: 'UC-0021e75c-e501-4c60-9a97-26c693efa7dc', url: 'https://www.udemy.com/certificate/UC-0021e75c-e501-4c60-9a97-26c693efa7dc/', image: 'assets/images/certs/udemy-git-github.webp', thumb: 'assets/images/certs/udemy-git-github-thumb.webp', skills: ["Git","GitHub","Markdown"] }
];

// Education and languages (from the CV, 2026-10-23).
export const education = [
  { degree: 'BS Computer Science', school: 'Karachi Institute of Economics & Technology (KIET)', period: '2022 – 2026', note: 'CGPA 3.23 / 4.00 · Software Engineering, DSA, Databases, Web, AI, OOP' },
  { degree: 'HSC — Pre-Engineering', school: 'Fazaia Degree College, Karachi', period: '2018 – 2019', note: '' }
];

export const languages = [
  { name: 'English', level: 'Professional (C1)' },
  { name: 'Urdu', level: 'Native' }
];

export const categories = [
  'WordPress & CMS',
  'Shopify & E-Commerce',
  'AI & Automation',
  'Full-Stack & Apps',
  'Frontend Practice'
];

export const categoryShort = {
  'WordPress & CMS': 'WordPress',
  'Shopify & E-Commerce': 'Shopify',
  'AI & Automation': 'AI & n8n',
  'Full-Stack & Apps': 'Full-stack',
  'Frontend Practice': 'Front-end'
};

export const projectStats = {
  total: projects.length,
  live: projects.filter(p => p.status === 'live').length,
  // Practice builds are not client work — never let them inflate the headline number.
  clientSites: projects.filter(p => p.status === 'live' && p.category !== 'Frontend Practice').length,
  staging: projects.filter(p => p.status === 'staging').length,
  local: projects.filter(p => p.status === 'local').length,
  archive: projects.filter(p => p.status === 'archive').length,
  preview: projects.filter(p => p.status === 'preview').length,
  down: projects.filter(p => p.status === 'down').length
};
