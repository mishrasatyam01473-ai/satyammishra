#!/usr/bin/env node

const coral = '\x1b[38;2;241;106;75m';
const gold = '\x1b[38;2;240;196;138m';
const white = '\x1b[97m';
const muted = '\x1b[90m';
const green = '\x1b[92m';
const bold = '\x1b[1m';
const reset = '\x1b[0m';

const rows = [
  ['Name', `${white}Satyam Mishra${reset}`],
  ['Role', `${white}Developer @ ${gold}BROTOCOL${white} & Product Developer @ ${gold}Qinso${muted} (2026 - Present)${reset}`],
  ['Work', `${white}NFC/QR & Hospitality Systems (BROTOCOL) · EBilling & GeoMapping (NDA)${reset}`],
  ['Agency', `${coral}https://www.brotocol.co.in/${reset}`],
  ['Previous', `${white}Maths & Science Teacher @ MEHS Classes (2+ yrs)${reset}`],
  ['Education', `${white}B.Sc. IT (9.42/10.0 CGPA) - AVC College, Univ. of Mumbai${reset}`],
  ['Stack', `${white}React, Next.js, Node.js, Express, MongoDB, Python${reset}`],
  ['Projects', `${white}Dynamic NFC & QR, Jagdamb Juice Bar, CrowdFunding, AI BG Remover${reset}`],
  ['Location', `${white}Mumbai, India${reset}`],
  ['Website', `${coral}https://mishrasatyam.vercel.app${reset}`],
  ['Email', `${coral}mishrasatyam01473@gmail.com${reset}`],
  ['GitHub', `${white}https://github.com/mishrasatyam01473-ai${reset}`],
  ['LinkedIn', `${white}https://www.linkedin.com/in/mishrasatyam3${reset}`],
  ['ORCID', `${white}https://orcid.org/0009-0007-7471-5489${reset}`],
];

const line = `${muted}${'-'.repeat(68)}${reset}`;

console.log('');
console.log(`  ${coral}*${reset}  ${bold}${white}SATYAM MISHRA${reset}  ${muted}- React & Full-Stack Developer${reset}`);
console.log(`  ${green}*${reset}  ${muted}Open to full-stack roles, collaborations & product builds${reset}`);
console.log(`  ${line}`);

for (const [label, value] of rows) {
  const padded = label.padEnd(11, ' ');
  console.log(`  ${gold}${padded}${reset} ${value}`);
}

console.log(`  ${line}`);
console.log(`  ${white}Thanks for stopping by my terminal card! Always happy to connect,${reset}`);
console.log(`  ${white}collaborate, or talk engineering. Reach out anytime:${reset}`);
console.log(`  ${coral}https://mishrasatyam.vercel.app/#contact${reset}`);
console.log('');
