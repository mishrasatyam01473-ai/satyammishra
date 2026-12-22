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
  bio: 'Satyam Mishra is a Full-Stack MERN and React.js Developer in Mumbai, India. He builds fast web apps with React, Next.js, Node.js, Express, and MongoDB, and works as a Developer at BROTOCOL.',
  about:
    'I build fast, accessible web applications and REST APIs using React.js, Next.js, Node.js, Express.js, MongoDB, Java, and Python. Alongside my B.Sc. IT degree at Annasaheb Vartak College in Vasai, I build production tools as a Product Developer at Qinso and contribute as a Developer at BROTOCOL. Earlier, I taught Mathematics and Science for two years in Vasai-Virar.',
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
