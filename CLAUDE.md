# AI Security Engineer — notes for Claude

- Follow study-notebook-design/GUIDELINES.md (Rishal's design advice). Built from `starter/`.
- A Gradient AI Labs course, served at gradlabs.in/learn/ai-security/ (listed, like Build an AI Agent).
- Learner: someone with an IT background (networks, servers, users and groups), new to security and ML.
- Scope (Rishal, 1 Dec 2026): Azure / Microsoft stack only; AI red-teaming, not a full pentesting track.
  Use the 2026 OWASP Top 10 for LLM apps and the OWASP Top 10 for Agentic Applications.
- Certification roadmap (home page, `CERT_STAGES` in assets/sec.js): Security+, AZ-500, SC-200 during the course;
  SecAI+, AI-102, SC-300, CKS, ISO 42001 at the end; SC-100 and HTB COAE (optional) next; CISSP then AAISM after ~5 years.
  Each lesson lists its exams in `certs` in course.js. Practice questions are our own, from the published
  objectives; never copied exam material.
- 38 lessons (1 Dec 2026), shaped by a review of ~15 real job ads: API security, data protection and shadow AI,
  Copilot / Copilot Studio / AI gateways, AI incident response, and a build-it lab (Lesson 22) were added.
  Most ads ask for 3–8 years: the career lesson explains the route via a cloud security or DevSecOps job.
- Activities: `.sort` rows and `.prob` practice problems come from assets/sec.js. Lesson-only activities sit
  in a script at the end of each lesson. Toy chatbots are labelled as toys written for the page.
- course.js `test:` numbers count every page, practice pages included.
- Check every page in light, dark and a phone width (no sideways scrolling) before pushing.
- 🤔 doubts: `.say { position: relative }` in sec.css anchors each 🤔 to its paragraph. Without it they sit off-screen.
