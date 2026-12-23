/**
 * Centralized personal brand identity, canonical URLs, and verified social profile links.
 * Keep all public identity references across UI, metadata, and JSON-LD sourced from here.
 */
export const PROFILE_CONFIG = {
  name: 'Satyam Mishra',
  jobTitle: 'Full Stack Developer',
  headlinePrefix: "Hi, I'm",
  headlineSerif: 'Satyam Mishra',
  headlineSuffix: '— React & Full-Stack Developer',
  location: 'Mumbai, India',
  region: 'Mumbai, Maharashtra, India',
  email: 'mishrasatyam01473@gmail.com',
  portfolioUrl: 'https://mishrasatyam.vercel.app/',
  resumeUrl: '/Satyam_Mishra_Resume.pdf',
  avatar: '/profile.webp',
  avatarHover: '/avatar.webp',
  bio: 'Satyam Mishra is a React.js and Full-Stack MERN Developer in Vasai-Virar, Mumbai, Maharashtra, India. He builds scalable web apps with Next.js, Node.js, Express, and MongoDB, and contributes as a Developer at BROTOCOL.',
  about:
    'I am Satyam Mishra, a Full-Stack Software Engineer and Web Developer in Mumbai and Vasai-Virar, Maharashtra. I build custom React.js, Next.js, Vite, Tailwind CSS, Node.js, Express.js, MongoDB, Java, and Python applications with REST API integration and performance optimization. Alongside my B.Sc. IT studies at Annasaheb Vartak College (University of Mumbai), I work as a Product Developer at Qinso, contribute at BROTOCOL, and taught Mathematics and Science in Vasai.',
  organization: {
    name: 'BROTOCOL',
    role: 'Developer',
    url: 'https://www.brotocol.co.in/',
    description:
      'Maharashtra-based software agency building smart NFC/QR products, hospitality QR ordering systems, and custom business automation.',
  },
  socials: {
    github: 'https://github.com/mishrasatyam01473-ai',
    linkedin: 'https://www.linkedin.com/in/satyam-mishra3',
    x: 'https://x.com/SatyamMish47438',
    instagram: 'https://instagram.com/mishraa.satyam_',
    mastodon: 'https://mastodon.social/@satyam_mishra',
    orcid: 'https://orcid.org/0009-0007-7471-5489',
  },
};

export const VERIFIED_SAME_AS = Object.values(PROFILE_CONFIG.socials).filter(Boolean);
