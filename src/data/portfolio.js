import { PROFILE_CONFIG } from '../config/profile.js';

export const portfolioData = {
  profile: PROFILE_CONFIG,
  projects: [
    {
      id: 'dynamic-QR',
      slug: 'dynamic-nfc-qr-platform',
      repoName: 'dynamic-QR',
      title: 'Dynamic NFC & QR Platform',
      category: 'fullstack',
      problem:
        'Printed QR codes and physical NFC tags normally break whenever a campaign URL or destination changes, forcing businesses to reprint cards, packaging, or table stands. Teams also lack simple visibility into when and where tags are scanned.',
      architecture:
        'Built with a Next.js frontend and a Node.js + Express REST API that separates each immutable short tag identifier from its editable target destination. Scan requests resolve at the edge via Vercel, record timestamped scan metrics asynchronously, and forward the visitor cleanly without noticeable delay.',
      summary:
        'Enterprise platform for permanent physical NFC tags and smart QR codes with dynamic cloud-controlled destinations. Features backend routing adapters, sub-30ms redirect latency, live scan metrics, and Vercel edge deployment.',
      highlights: [
        'Permanent physical NFC tags & smart QR codes with dynamic cloud-controlled destinations',
        'Backend routing adapters delivering sub-30ms redirect latency',
        'Live scan metrics and Vercel edge deployment',
      ],
      stack: ['Node.js', 'Express', 'Next.js', 'NFC / QR', 'REST API', 'Vercel'],
      language: 'JavaScript',
      htmlUrl: '',
      homepage: 'https://dynamic-qr-nu-five.vercel.app',
      year: '2026',
    },
    {
      id: 1,
      slug: 'jagdamb-juice-bar',
      repoName: 'JAGDAMB_RESTUARANT_WEBSITE',
      title: 'Jagdamb Juice Bar',
      category: 'web',
      problem:
        'Local hospitality menus hosted as heavy multi-megabyte PDFs or bloated template sites load slowly over mobile data networks and force customers to pinch and pan awkwardly while ordering at a table.',
      architecture:
        'Engineered as a lightweight React and Vite single-page experience with zero external UI libraries or external font payloads. Menu photography is compressed into WebP images paired with inline SVGs so visitors can open the digital menu card smoothly on low-bandwidth mobile connections.',
      summary:
        'Mobile landing page and borderless menu viewer I built for Jagdamb Juice Bar—no external CSS/font bloat, pure SVGs, and WebP images.',
      highlights: [
        'Zero external CDN or font dependencies so it opens fast on slow mobile data',
        'Edge-to-edge pinch-to-zoom menu viewer',
        '5 focused components backed by one data file',
      ],
      stack: ['React', 'Vite', 'JavaScript', 'CSS3', 'HTML5', 'WebP'],
      language: 'JavaScript',
      htmlUrl: 'https://github.com/mishrasatyam01473-ai/JAGDAMB_RESTUARANT_WEBSITE',
      homepage: 'https://jagdambjuicebar.vercel.app',
      year: '2026',
    },
    {
      id: 2,
      slug: 'xyz-hotel-guest-portal',
      repoName: 'brotocol_demo',
      title: 'XYZ Hotel · Guest Portal',
      category: 'web',
      problem:
        'Hotel guests often struggle to locate dining menus, in-room Wi-Fi credentials, and direct front-desk support quickly from their phones without downloading a separate hospitality app or dialing extensions.',
      architecture:
        'Built with React, Vite, semantic HTML5, and modern CSS3 utilities alongside browser Clipboard APIs. Guests can browse dining and cocktail items immediately, copy Wi-Fi credentials with a single tap, and launch pre-filled WhatsApp or telephone concierge links with zero layout shift.',
      summary:
        'Mobile concierge and digital hospitality guest portal built for BROTOCOL demo workflows—instant menu access, 1-tap Wi-Fi copy, and direct WhatsApp reception links.',
      highlights: [
        'Pre-loaded dining and cocktail menu view',
        '1-tap Wi-Fi password copy and direct WhatsApp/phone concierge',
        'Zero cumulative layout shift on mobile',
      ],
      stack: ['React', 'Vite', 'JavaScript', 'CSS3', 'HTML5'],
      language: 'JavaScript',
      htmlUrl: 'https://github.com/mishrasatyam01473-ai/brotocol_demo',
      homepage: 'https://brotocol-demo.vercel.app',
      year: '2026',
    },
    {
      id: 3,
      slug: 'crowdfunding-platform',
      repoName: 'crowd-funding-app',
      title: 'CrowdFunding Platform',
      category: 'fullstack',
      problem:
        'Small campaign organizers and community fundraisers need a straightforward fundraising flow combining payment verification, donor visibility, and inquiry logging without complex enterprise setup or heavy third-party SaaS overhead.',
      architecture:
        'Implemented with a React, React Router, and Vite frontend backed by a Node.js + Express REST API, MongoDB (Mongoose), Razorpay payment integration, and XLSX spreadsheet export workflows. Creators authenticate to monitor contribution totals while supporters complete verified Razorpay transactions.',
      summary:
        'Full-stack fundraising app where creators launch campaigns, supporters donate through Razorpay, and inquiries are logged automatically.',
      highlights: [
        'Razorpay payment gateway integration with instant verification',
        'Creator signup/login and personal contribution dashboard',
        'Automated spreadsheet logging for inquiries and transactions',
      ],
      stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Razorpay API', 'React Router', 'Vite', 'XLSX', 'JavaScript', 'CSS3'],
      language: 'JavaScript',
      htmlUrl: 'https://github.com/mishrasatyam01473-ai/crowd-funding-app',
      homepage: '',
      year: '2026',
    },
    {
      id: 4,
      slug: 'daily-task-habit-tracker',
      repoName: 'ToDoApp',
      title: 'Daily To-Do & Habit Tracker',
      category: 'fullstack',
      problem:
        'Many task and habit trackers require mandatory cloud accounts, subscriptions, and constant internet connectivity even when users simply want a private personal checklist locked on their own phone.',
      architecture:
        'Developed in React Native with Expo using local Expo SQLite persistence and React Navigation rather than external servers. User passcodes are persisted safely via Expo SecureStore, while daily task completion and streak progress update live inside a custom React Native SVG circular dial.',
      summary:
        'Offline-first React Native + Expo app for daily tasks and streaks, locked with Expo SecureStore and a circular progress dial.',
      highlights: [
        '100% offline-first storage with Expo SecureStore passcode gate',
        'Circular SVG progress dial with pending and overdue counts',
        'Historical daily habit tracking',
      ],
      stack: ['React Native', 'Expo', 'SQLite', 'Expo SecureStore', 'React Navigation', 'JavaScript', 'React Native SVG'],
      language: 'JavaScript',
      htmlUrl: 'https://github.com/mishrasatyam01473-ai/ToDoApp',
      homepage: '',
      year: '2026',
    },
    {
      id: 5,
      slug: 'ai-background-remover',
      repoName: 'AI-Background-remover',
      title: 'AI Background Remover',
      category: 'ai',
      problem:
        'Removing image backgrounds quickly for profile photos, thumbnails, or web UI assets often pushes users toward watermarked online editors or heavyweight desktop graphics software.',
      architecture:
        'Powered by a Python image-processing pipeline using rembg and Pillow (PIL) wrapped in a clean Streamlit interface. After a user uploads an image, the backend isolates the subject mask, renders an interactive before-and-after preview right in the browser, and outputs a ready-to-download transparent PNG.',
      summary:
        'Small Python & Streamlit tool that strips image backgrounds and lets you preview and export a clean transparent PNG.',
      highlights: [
        'Automatic foreground isolation in Python',
        'Simple before/after preview in Streamlit',
        'One-click transparent PNG export',
      ],
      stack: ['Python', 'Streamlit', 'rembg', 'Pillow (PIL)'],
      language: 'Python',
      htmlUrl: 'https://github.com/mishrasatyam01473-ai/AI-Background-remover',
      homepage: '',
      year: '2026',
    },
    {
      id: 6,
      slug: 'smartkidz-hub',
      repoName: 'SmartKidz-HuB',
      title: 'SmartKidz Hub',
      category: 'ai',
      problem:
        'Parents often lack lightweight browser-based tools to limit distracting screen time on shared devices while keeping children engaged with age-appropriate educational exercises and quick reasoning challenges.',
      architecture:
        'Built with HTML5, Tailwind CSS, custom CSS3, and vanilla JavaScript integrated with external REST APIs for interactive quiz generation. Focus timer controls track study intervals, screen-freeze overlays discourage distraction during study windows, and quiz modules adapt dynamically per session.',
      summary:
        'API-backed parental control web app to help kids reduce phone addiction with focus timers, screen-freeze controls, and AI-driven IQ quizzes.',
      highlights: [
        'Screen-freeze control to lock distractions during study time',
        'IQ quiz sessions with AI-driven questions',
        'Focus timer mode for kids and parents',
      ],
      stack: ['HTML5', 'Tailwind CSS', 'CSS3', 'JavaScript', 'REST API'],
      language: 'HTML',
      htmlUrl: 'https://github.com/mishrasatyam01473-ai/SmartKidz-HuB',
      homepage: '',
      year: '2025',
    },
    {
      id: 7,
      slug: 'interest-tax-calculator',
      repoName: 'Intrest-Calculator',
      title: 'Interest & Tax Calculator',
      category: 'web',
      problem:
        'Individuals comparing savings returns, loan amortization, and income tax slabs frequently jump between multiple cluttered ad-heavy finance websites and static spreadsheets to double-check basic estimates.',
      architecture:
        'Constructed purely with vanilla JavaScript, semantic HTML5 inputs, and clean CSS3 responsive grids so every calculation executes instantaneously on the client side without network round-trips, allowing users to test savings horizons, loan obligations, and tax brackets side by side.',
      summary:
        'Calculator for investment returns, loan payables, and income tax slab estimates in one place.',
      highlights: [
        'Computes returns across different investment modes',
        'Taxation slab guide and payable tax breakdown',
        'Loan and borrowing comparison helper',
      ],
      stack: ['JavaScript', 'HTML5', 'CSS3'],
      language: 'HTML',
      htmlUrl: 'https://github.com/mishrasatyam01473-ai/Intrest-Calculator',
      homepage: '',
      year: '2026',
    },
    {
      id: 8,
      slug: 'citizen-helpdesk',
      repoName: 'Ctitizen-HelpDesk',
      title: 'Citizen HelpDesk',
      category: 'web',
      problem:
        'Applicants preparing civic paperwork and government applications regularly face preventable rejection or delays because required supporting document checklists are scattered across inconsistent PDF circulars.',
      architecture:
        'Designed as a fast static HTML5, CSS3, and JavaScript reference application structured around clear document categories. Each application entry pairs a concise checklist of mandatory identity, address, and supporting proofs with clear notes on where and how submissions are handled.',
      summary:
        'Reference site listing required citizen documents, supporting paperwork checklists, and where to apply.',
      highlights: [
        'Clear checklist of supporting documents for each form',
        'Guidance on where and how to submit applications',
        'Fast static lookup organized by document type',
      ],
      stack: ['JavaScript', 'HTML5', 'CSS3'],
      language: 'HTML',
      htmlUrl: 'https://github.com/mishrasatyam01473-ai/Ctitizen-HelpDesk',
      homepage: '',
      year: '2026',
    },
    {
      id: 9,
      slug: 'text-file-to-speech',
      repoName: 'text-file-to-speech',
      title: 'Text & File to Speech',
      category: 'ai',
      problem:
        'Students and readers who want to listen to plain notes, study guides, or local text files aloud often hesitate to upload private study material to remote servers or install bulky screen-reader suites.',
      architecture:
        'Built directly on the native browser Web Speech API (SpeechSynthesis) paired with HTML5 FileReader and vanilla JavaScript. Users can type notes directly or load local `.txt` files for immediate voice playback while every byte of text remains strictly inside the local browser session.',
      summary:
        'Browser utility that reads typed text or uploaded text files out loud using the Web Speech API.',
      highlights: [
        'Supports direct text input and local file uploads',
        'Runs right in the browser with zero setup',
        'Client-side synthesis powered by the browser Web Speech API',
      ],
      stack: ['JavaScript', 'Web Speech API', 'FileReader API', 'HTML5'],
      language: 'HTML',
      htmlUrl: 'https://github.com/mishrasatyam01473-ai/text-file-to-speech',
      homepage: '',
      year: '2026',
    },
    {
      id: 10,
      slug: 'portfolio-v1',
      repoName: 'portfolio-website',
      title: 'Portfolio v1',
      category: 'web',
      problem:
        'Needed a lightweight, zero-framework personal portfolio site to present early frontend builds, contact details, and resume links before migrating to React and Vite.',
      architecture:
        'Built from scratch with semantic HTML5, responsive CSS3 layouts, vanilla JavaScript DOM interactions, and an HTML5 Canvas background.',
      summary: 'My first personal portfolio written in plain HTML, CSS, and JavaScript.',
      highlights: ['Early vanilla HTML/CSS/JS build kept as an archive'],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'HTML5 Canvas'],
      language: 'HTML',
      htmlUrl: 'https://github.com/mishrasatyam01473-ai/portfolio-website',
      homepage: '',
      year: '2026',
    },
  ],
  skills: [
    {
      group: 'Frontend',
      items: ['React.js', 'Next.js', 'Vite', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3', 'React Native', 'Expo'],
    },
    {
      group: 'Backend & APIs',
      items: ['Node.js', 'Express.js', 'REST API Design', 'System Design', 'Python', 'Django (Basics)', 'Razorpay API'],
    },
    {
      group: 'Databases & AI',
      items: ['MongoDB', 'Mongoose', 'MySQL', 'Oracle SQL', 'SQL', 'AI Integration', 'NumPy', 'Pandas', 'Streamlit', 'Data Analytics'],
    },
    {
      group: 'Core CS & Languages',
      items: ['OOP', 'Data Structures & Algorithms', 'C', 'C++', 'Java', 'Python'],
    },
    {
      group: 'Tools',
      items: ['Git & GitHub', 'VS Code', 'Vercel', 'Netlify', 'Canva'],
    },
  ],
  education: [
    {
      period: 'June 2024 – Mar 2027',
      degree: 'B.Sc. in Information Technology',
      institution: 'Annasaheb Vartak College (AVC College), Vasai (W) · University of Mumbai',
      detail: '9.42 / 10.0 CGPA · Won 1st Prize at AI Chaos Control (Vartak College) · Core IT coursework covering software development, testing, deployment, and maintenance.',
    },
    {
      period: 'June 2022 – Mar 2024',
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Maharashtra State Board',
      detail: '90% aggregate with focus on Mathematics and Information Technology.',
    },
  ],
  experience: [
    {
      role: 'Developer',
      company: 'BROTOCOL',
      companyUrl: 'https://www.brotocol.co.in/',
      period: '2026 – Present',
      summary:
        'Web engineer building NFC review cards, QR dining workflows, and custom business automation tools across Maharashtra with React and Node.js.',
      highlights: [
        'Align modern software strategy with client goals across Smart, Hospitality ordering, and Systems units using clean REST APIs.',
        'Delivered fast Vite and JavaScript guest portals, including the XYZ Hotel concierge demo, focused on speed and reliability.',
      ],
    },
    {
      role: 'Product Developer',
      company: 'Quasar Innovative Solutions (Qinso)',
      period: 'Sept 2026 – Present',
      summary:
        'Product Developer building full-stack web platforms, React interfaces, and Node.js REST APIs, improving workflow efficiency by +35% under company NDA.',
      projects: [
        {
          name: 'EBilling and GeoMapping Software',
          description:
            'Enterprise billing and location-aware web modules built with React and Node.js for structured invoicing and field visibility (proprietary logic omitted under NDA).',
        },
        {
          name: 'Qinso Billing Admin Dashboard',
          description:
            'Centralized React and Node.js administrative dashboard for role-based access control (RBAC), invoice oversight, and team workflows.',
        },
      ],
    },
    {
      role: 'Maths & Science Teacher',
      company: 'MEHS Classes',
      period: 'July 2024 – Sept 2026',
      summary:
        'Taught Mathematics and Science for over two years—turning tough topics into simple, structured problem-solving sessions.',
      highlights: [
        'Created weekly lesson plans, problem sets, and assessments to strengthen analytical basics.',
        'Worked 1-on-1 with students to improve logical reasoning and exam confidence.',
      ],
    },
  ],
  faqs: [
    {
      id: 'faq-who-is-satyam',
      question: 'Who is Satyam Mishra?',
      answer:
        'Satyam Mishra is a Full-Stack MERN and React.js Developer from Vasai-Virar in Mumbai, India. He studies B.Sc. IT at Annasaheb Vartak College with a 9.42 CGPA. Alongside college, he builds web software as a Product Developer at Qinso and contributes as a Developer at BROTOCOL.',
    },
    {
      id: 'faq-tech-stack',
      question: 'What technologies does Satyam Mishra specialize in?',
      answer:
        'Satyam Mishra works primarily with React.js, Next.js, Vite, JavaScript, and Tailwind CSS on the frontend. For backend systems, he uses Node.js, Express.js, MongoDB, Java, and Python to build fast REST APIs. He also writes automated browser tests with Selenium WebDriver, TestNG, JUnit, and Maven.',
    },
    {
      id: 'faq-featured-projects',
      question: 'What projects has Satyam Mishra built?',
      answer:
        'Satyam Mishra has shipped eleven public web and mobile projects on GitHub and Vercel. Key builds include a dynamic NFC and QR routing platform, a MERN CrowdFunding web app with Razorpay checkout, Jagdamb Juice Bar, an offline ToDoApp, and Python tools like AI Background Remover.',
    },
    {
      id: 'faq-brotocol-role',
      question: 'What is Satyam Mishra’s role at BROTOCOL?',
      answer:
        'Satyam Mishra works as a Developer at BROTOCOL, a Maharashtra software agency building smart NFC review cards, QR ordering systems, and custom automation tools. He collaborates with founder Chaitanya Toraskar, COO Arjun Mishra, and marketing lead Vaibhav Vivek Singh to deliver fast web solutions.',
    },
    {
      id: 'faq-contact',
      question: 'How can recruiters or clients contact Satyam Mishra?',
      answer:
        'Recruiters and clients can reach Satyam Mishra for full-stack developer roles, React projects, or freelance collaborations in Mumbai and remotely. Use the contact form at the bottom of this portfolio, email mishrasatyam01473@gmail.com directly, or message him through his GitHub and LinkedIn profiles.',
    },
  ],
};
