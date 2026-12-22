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
  bio: 'Satyam Mishra is a Full-Stack MERN and React.js Developer in Vasai-Virar (Virar East), Mumbai, India, and Developer at BROTOCOL. He builds fast web apps with React, Next.js, Node.js, Express, and MongoDB.',
  about:
    'I build fast, accessible web applications and REST APIs from scratch. My core stack pairs React.js and Next.js interfaces with Node.js, Express.js, MongoDB, Java, and Python backends. Alongside my B.Sc. IT studies at Vartak College (Annasaheb Vartak College, Vasai · University of Mumbai), where I won 1st Prize at AI Chaos Control, I engineer web platforms at Qinso, contribute as a Developer at BROTOCOL (brotocol.co.in), and taught maths and science in Vasai-Virar for two years.',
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
