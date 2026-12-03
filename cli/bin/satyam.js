#!/usr/bin/env node

const coral = '\x1b[38;2;241;106;75m';
const gold = '\x1b[38;2;240;196;138m';
const white = '\x1b[97m';
const muted = '\x1b[90m';
const green = '\x1b[92m';
const bold = '\x1b[1m';
const reset = '\x1b[0m';

const rows = [
  ['Role', `${white}Product Developer @ ${gold}Qinso${muted} (Sept 2026 - Present)${reset}`],
  ['Education', `${white}B.Sc. IT · AVC College, University of Mumbai${reset}`],
  ['Location', `${white}Mumbai, India${reset}`],
  ['Email', `${coral}mishrasatyam01473@gmail.com${reset}`],
  ['GitHub', `${white}https://github.com/mishrasatyam01473-ai${reset}`],
  ['Instagram', `${white}https://instagram.com/satyam.mishra_9${reset}`],
  ['Stack', `${white}React, Node.js, Express, MongoDB, Python, AI${reset}`],
];

const line = `${muted}${'─'.repeat(62)}${reset}`;

console.log('');
console.log(`  ${coral}✦${reset}  ${bold}${white}SATYAM MISHRA${reset}  ${muted}(@mishrasatyam01473-ai)${reset}`);
console.log(`  ${green}●${reset}  ${muted}Open to collaborations, freelance & full-stack builds${reset}`);
console.log(`  ${line}`);

for (const [label, value] of rows) {
  const padded = label.padEnd(11, ' ');
  console.log(`  ${gold}${padded}${reset} ${value}`);
}

console.log(`  ${line}`);
console.log(`  ${muted}Featured:${reset} ${white}Qinso E-Billing & GeoMapping · Qinso Admin Dashboard${reset}`);
console.log(`  ${muted}Live Web:${reset} ${white}Jagdamb Juice Bar · XYZ Hotel Guest Portal${reset}`);
console.log('');
