# Keyword Strategy & Personal Brand Mapping

**Primary Entity:** Satyam Mishra (`Full Stack Developer`, `Mumbai, Maharashtra, India`)  
**Target Website:** `https://mishrasatyam.vercel.app/`  

*(Note: Reliable third-party monthly search volume and keyword difficulty APIs were not connected in this session, so competition/volume columns qualitatively reflect search-intent type rather than fabricated numeric volumes.)*

---

## Keyword-to-Page Mapping

| Keyword / Query | Intent | Priority | Target Page | Recommended Placement | Competition Note |
|---|---|---|---|---|---|
| `Satyam Mishra` | Navigational / Personal Brand | **Primary** | `/` (Homepage) | `<title>`, `<h1>`, intro bio, `Person` JSON-LD, footer, `alt` text | Name ambiguity with other individuals; disambiguated via developer context + `sameAs` links |
| `Satyam Mishra Developer` | Navigational / Hiring | **Primary** | `/` & `/#about` | `<title>`, `<h1>`, `meta[name="description"]`, GitHub Profile bio | Low-to-moderate once GSC indexes the site and GitHub/LinkedIn cross-link |
| `Satyam Mishra Portfolio` | Navigational / Recruiter | **Primary** | `/` (Homepage) | `<title>`, `og:title`, `WebSite` JSON-LD, GitHub `blog` URL | Low competition; strongly owned by `mishrasatyam.vercel.app/` |
| `Satyam Mishra Full Stack Developer` | Branded Role | **Primary** | `/` & `/#experience` | `<title>`, `<h1>`, intro paragraph, `Person.jobTitle` | Low competition; high relevance |
| `Satyam Mishra React Developer` | Long-Tail Branded | **Long-Tail** | `/` & `/#skills` | `<h1>`, bio, Skills & Projects sections | Low competition |
| `Satyam Mishra GitHub` | Cross-Platform Identity | **Long-Tail** | GitHub Profile + `/` | `SocialLinks`, `Person.sameAs`, GitHub Profile `README.md` | Directly connects portfolio + `github.com/mishrasatyam01473-ai` |
| `Satyam Mishra Developer Portfolio` | Branded Portfolio | **Long-Tail** | `/` | `<title>`, `og:site_name`, `ProfilePage` JSON-LD | Low competition |
| `Satyam Mishra Web Development Projects` | Portfolio Showcase | **Long-Tail** | `/#projects` & `/projects/<slug>` | Featured Projects heading, project summaries | Owned by dedicated project pages |
| `Satyam Mishra JavaScript Projects` | Technical Showcase | **Long-Tail** | `/projects/*` | Project detail pages (`architecture`, `stack` tags) | Owned by pre-rendered project case studies |
| `Satyam Mishra Vasai` / `Satyam Mishra Virar` / `Virar East` / `Mumbai` | Local Brand / Discovery | **Primary** | `/` & `Person` JSON-LD | Hero bio, About section, `Person.homeLocation`, `Person.address` | Low competition regional brand disambiguation |
| `Satyam Mishra Vartak College` / `Annasaheb Vartak College` / `AVC College` | Local Academic Identity | **Primary** | `/#education` & `/#about` | Education section, About section, `Person.alumniOf`, `AI Chaos Control` note | Low competition campus/alumni identity |
| `Satyam Mishra LinkedIn` / `Instagram` / `Profile` | Social Profile Identity | **Long-Tail** | `/` & `#contact` | `SocialLinks` `aria-label`/`title`, `Person.sameAs`, `llms.txt` | High control via verified `sameAs` links |
| `Full Stack Developer in India` | Broad / Informational-Hiring | **Secondary** | `/` & `/#about` | `meta[name="description"]`, About & Bio copy | High competition (national); realistic long-term authority target |
| `React Developer in India` | Broad / Role | **Secondary** | `/` & `/#skills` | Bio, Skills matrix, project case studies | High competition |
| `React and Node.js Developer` | Stack-Specific | **Secondary** | `/projects/crowdfunding-platform` & `/` | Stack tags, CrowdFunding & Dynamic NFC/QR descriptions | High competition |
| `JavaScript Developer` | Stack-Specific | **Secondary** | `/` & project pages | Natural project/architecture descriptions | Very high competition |
| `Web Developer Portfolio` | Discovery | **Secondary** | `/` | Subheadings & project context | High competition |
| `Full Stack Web Development Projects` | Case-Study Discovery | **Secondary** | `/#projects` & `/projects/*` | Project detail pages (`Problem & Purpose`, `Architecture`) | Moderate-to-high competition |

---

## Editorial Rules
- Keep copy natural and accurate to verified work (`Quasar Innovative Solutions (Qinso)`, `MEHS Classes`, `Annasaheb Vartak College (AVC College)`, `Vasai-Virar / Virar East / Mumbai`, shipped projects).
- Do not publish unverified institution names (e.g., `Viva College` requires user confirmation of affiliation or participation before adding to public copy or schema).
- Avoid repeating `"Satyam Mishra"` artificially inside every heading or `alt` attribute.
- Build authority on the broad secondary keywords gradually via project write-ups, technical articles (LinkedIn/Dev.to/Hashnode), and clean GitHub repository documentation.
