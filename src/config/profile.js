/**
 * Centralized personal brand identity, canonical URLs, and verified social profile links.
 * Keep all public identity references across UI, metadata, and JSON-LD sourced from here.
 */
export const PROFILE_CONFIG = {
  name: 'Satyam Mishra',
  githubUsername: 'mishrasatyam01473-ai',
  jobTitle: 'Full Stack Developer',
  headlinePrefix: "Hi, I'm",
  headlineSerif: 'Satyam Mishra',
  headlineSuffix: '— React & Full-Stack Developer',
  location: 'Mumbai, India',
  region: 'Mumbai, Maharashtra, India',
  email: 'mishrasatyam01473@gmail.com',
  portfolioUrl: 'https://mishrasatyam.vercel.app/',
  preferredDomainNote: 'satyammishra.dev (not yet configured; canonical stays https://mishrasatyam.vercel.app/)',
  resumeUrl: '/Satyam_Mishra_Resume.pdf',
  avatar: '/profile.webp',
  avatarHover: '/avatar.webp',
  bio: "I'm a Full Stack Developer, React Developer, and Software Developer based in Mumbai / Vasai-Virar (Virar East), Maharashtra, India, specializing in React.js, JavaScript, Node.js, Express.js, and MongoDB. I study B.Sc. IT at Annasaheb Vartak College (AVC College), Vasai (University of Mumbai), work as a Product Developer at Quasar Innovative Solutions (Qinso), and spent two years teaching mathematics and science.",
  about:
    'I build fast, accessible web applications, MERN stack platforms, and practical software engineering tools from scratch—pairing clean React.js and Next.js frontend interfaces with reliable Node.js, Express.js, MongoDB, Java, and Python REST API backends. Alongside my B.Sc. IT coursework at Vartak College (Annasaheb Vartak College, Vasai · University of Mumbai), where I won 1st Prize at AI Chaos Control, I engineer full-stack web systems at Quasar Innovative Solutions (Qinso) and previously taught maths and science in Vasai-Virar.',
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
