/**
 * ANUSHKA SHINDE - INTERACTIVE RETRO TERMINAL (HOME PAGE WIDGET)
 * Supports interactive typing, command parsing, cute easter eggs & ASCII art.
 */

document.addEventListener('DOMContentLoaded', () => {
  const terminalBody = document.getElementById('terminalOutput');
  const terminalInput = document.getElementById('terminalInput');
  const suggestionChips = document.querySelectorAll('.terminal-suggestion-chip');

  if (!terminalBody || !terminalInput) return;

  const COMMANDS = {
    help: () => `
<span style="color:var(--accent-yellow); font-weight:bold;">AVAILABLE COMMANDS:</span>
  • <span style="color:#FFF;">skills</span>        - View AI/ML, databases, cloud & full-stack toolkit
  • <span style="color:#FFF;">projects</span>      - List of production AI & full-stack GitHub projects
  • <span style="color:#FFF;">education</span>     - Anushka's academic track record (MCA / BCA / HSC / SSC)
  • <span style="color:#FFF;">experience</span>    - Internship experience at Wind Hans & AICTE TechSaksham
  • <span style="color:#FFF;">achievements</span>  - IRJMETS research paper, hackathon leadership & wins
  • <span style="color:#FFF;">certifications</span>- Verified credentials (AWS, Deloitte, Google, TechSaksham)
  • <span style="color:#FFF;">contact</span>       - Phone, email, GitHub, LinkedIn & coordinates
  • <span style="color:#FFF;">cat resume.txt</span>- Display full developer summary card
  • <span style="color:#FFF;">cat</span>           - Summon a cute ASCII kitten
  • <span style="color:#FFF;">joke</span>          - Fetch a random AI/dev joke
  • <span style="color:#FFF;">whoami</span>        - Inspect your current visitor session
  • <span style="color:#FFF;">clear</span>         - Clear the terminal console
`,

    skills: () => `
<span style="color:var(--accent-mint); font-weight:bold;">[ANUSHKA'S TECH ARSENAL]</span>
  ├── Prog &amp; DBs    : <span style="color:#FFF;">Python, SQL (MySQL, PostgreSQL), ChromaDB</span>
  ├── AI &amp; ML       : <span style="color:#FFF;">LangChain, LangGraph, RAG, Semantic Search, Vector Embeddings (Hugging Face)</span>
  ├── Frameworks    : <span style="color:#FFF;">FastAPI, Pydantic, AsyncIO, Streamlit, Pandas, NumPy, React, Node.js</span>
  └── Cloud &amp; Tools : <span style="color:#FFF;">AWS (Kinesis, Lambda, DynamoDB, S3, Athena, SNS), DigitalOcean, Git, GitHub, Swagger, Postman</span>
`,

    projects: () => `
<span style="color:var(--accent-cyan); font-weight:bold;">[FEATURED AI &amp; SOFTWARE PROJECTS]</span>
  1. <span style="color:var(--accent-yellow); font-weight:bold;">Production-Grade RAG Chatbot</span> [Generative AI]
     • Stack: Python, LangChain, DeepSeek API, Hugging Face (BAAI/bge-m3), ChromaDB, Streamlit, PyPDF
     • Repo : <a href="https://github.com/anushkashinde7188/production-rag-chatbot" target="_blank" rel="noopener noreferrer" style="color:var(--accent-pink); text-decoration:underline;">github.com/anushkashinde7188/production-rag-chatbot</a>

  2. <span style="color:var(--accent-yellow); font-weight:bold;">AI Multi-Agent Research System</span> [Multi-Agent + FastAPI]
     • Stack: Python, FastAPI, LangGraph, LangChain, Streamlit, OpenRouter API, Tavily API, Pydantic, AsyncIO
     • Repo : <a href="https://github.com/anushkashinde7188/AI-Multi-Agent-Research-System" target="_blank" rel="noopener noreferrer" style="color:var(--accent-pink); text-decoration:underline;">github.com/anushkashinde7188/AI-Multi-Agent-Research-System</a>

  3. <span style="color:var(--accent-yellow); font-weight:bold;">Brain Tumor Detection (MRI) &amp; RupeeGo Payment API</span>
     • Check out all 6 featured repositories on <a href="projects.html" style="color:var(--accent-mint); text-decoration:underline;">/projects.html</a>!
`,

    education: () => `
<span style="color:var(--accent-purple); font-weight:bold;">[ACADEMIC BACKGROUND]</span>
  🎓 <span style="color:#FFF; font-weight:bold;">Master of Computer Applications (MCA)</span> | 2025 - 2027
     K.K. Wagh College of Engineering and Research, Nashik

  🎓 <span style="color:#FFF; font-weight:bold;">Bachelor of Computer Applications (BCA)</span> | 2022 - 2025
     Sandip University, Nashik | <span style="color:var(--accent-mint);">CGPA: 8.32</span>

  🏫 HSC (2022) - K.K. Wagh Arts, Science and Commerce College | 77%
  🏫 SSC (2020) - SNJB English Medium School | 87%
`,

    experience: () => `
<span style="color:var(--accent-orange); font-weight:bold;">[WORK &amp; INTERNSHIPS]</span>
  💼 <span style="color:#FFF; font-weight:bold;">Full Stack Developer Intern</span> | Wind Hans Technology, Nashik (Jan 2026 · 6 Months)
     • Worked on web development tasks across the stack and built responsive UI components.
     • Gained hands-on experience with real-time team workflows and iterative delivery.

  🤖 <span style="color:#FFF; font-weight:bold;">AI Intern</span> | AICTE TechSaksham (Remote · Dec 2025 · 1 Month)
     • Worked on AI/ML fundamentals and applied Python and data analysis basics to problem-solving tasks.
`,

    achievements: () => `
<span style="color:var(--accent-yellow); font-weight:bold;">[ACHIEVEMENTS &amp; PUBLICATION]</span>
  📄 Research Paper (IRJMETS): Integrated Machine Learning Approach for Real-Time Cardiovascular Health and Blood Flow Anomaly Detection
  🏆 2x Winner - Poster Presentation Competition (Sandip University)
  🥈 Runner-Up - Web Development Competition &amp; Tech Trek Competition (Sandip University)
  🎖️ Head - ASCEND 2K26 Mini Hackathon
  🚀 NASA Space Apps Challenge (2022, 2024, 2025), InitHacks 2023 &amp; SunHacks 2024
`,

    certifications: () => `
<span style="color:var(--accent-mint); font-weight:bold;">[VERIFIED CERTIFICATIONS]</span>
  • Business Analytics with Excel — Simplilearn (Sep 2026)
  • 30 Days Power BI Micro Course — SkillCourse (Sep 2026)
  • Getting Started with AWS — Simplilearn (Aug 2026)
  • Data Analytics Job Simulation — Deloitte (May 2026)
  • Data Analysis with Python — TechSaksham (Mar 2024)
  • Google UI/UX Design — Coursera (Feb 2024)
  • Data Science and Machine Learning — YBI Foundation (Dec 2023)
`,

    contact: () => `
<span style="color:var(--accent-pink); font-weight:bold;">[DISPATCH COORDINATES]</span>
  📧 Email   : <a href="mailto:anushkashinde1504@gmail.com" style="color:#FFF; text-decoration:underline;">anushkashinde1504@gmail.com</a>
  📱 Phone   : <a href="tel:+917666010247" style="color:#FFF; text-decoration:underline;">+91 7666010247</a>
  📍 Location: Nashik, Maharashtra, India [20.00°N, 73.78°E]
  💼 LinkedIn: <a href="https://www.linkedin.com/in/anushkashinde15/" target="_blank" rel="noopener noreferrer" style="color:var(--accent-cyan);">linkedin.com/in/anushkashinde15</a>
  🐙 GitHub  : <a href="https://github.com/anushkashinde7188" target="_blank" rel="noopener noreferrer" style="color:var(--accent-yellow);">github.com/anushkashinde7188</a>
`,

    'cat resume.txt': () => `
<span style="color:var(--accent-yellow); font-weight:bold;">================= RESUME.TXT =================</span>
NAME: Anushka Shinde
ROLE: AI/ML &amp; Full-Stack Developer
STATUS: Seeking entry-level AI or Software Development roles
DEGREE: MCA @ K.K. Wagh (2025-2027) | BCA @ Sandip Univ (8.32 CGPA)
CORE: Python, LangChain, LangGraph, RAG, FastAPI, Streamlit, SQL, ChromaDB, AWS
SUMMARY: MCA student with hands-on experience in AI/ML. Built a production-ready
RAG chatbot and a multi-agent AI research platform using Python, LangChain,
LangGraph, and FastAPI. Published IRJMETS researcher and hackathon leader.
<span style="color:var(--accent-yellow); font-weight:bold;">==============================================</span>
`,

    cat: () => `
<pre style="color:var(--accent-pink); line-height: 1.2; font-family: monospace;">
    /\\_____/\\
   /  o   o  \\
  ( ==  ^  == )    meow! thanks for visiting Anushka's site!
   )         (     ( ˘ ³˘)♥
  (           )
  ( (  )   (  ) )
  (__(__)___(__)__)
</pre>
`,

    joke: () => {
      const jokes = [
        "Why did the RAG chatbot pass every open-book exam? Because it always cites its ChromaDB sources! 📚",
        "There are 10 types of people: those who understand binary and those who don't.",
        "!false — It's funny because it's true.",
        "A SQL query walks into a bar, walks up to two tables and asks: 'Can I join you?' 🍺",
        "Why did the multi-agent system finish early? Because the Supervisor delegated cleanly!"
      ];
      return `<span style="color:var(--accent-yellow);">😄 ${jokes[Math.floor(Math.random() * jokes.length)]}</span>`;
    },

    whoami: () => `
<span style="color:#FFF;">You are: A distinguished visitor, hiring manager, or fellow engineer!</span>
<span style="color:var(--accent-mint);">Status: Authorized to inspect AI architectures, GitHub repos, and schedule an interview.</span>
`,

    clear: () => {
      terminalBody.innerHTML = '';
      return null;
    }
  };

  // Aliases
  COMMANDS['help'] = COMMANDS.help;
  COMMANDS['resume'] = COMMANDS['cat resume.txt'];
  COMMANDS['hire'] = COMMANDS.contact;
  COMMANDS['certs'] = COMMANDS.certifications;

  function executeCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    // Create entry in terminal
    const userLine = document.createElement('div');
    userLine.className = 'terminal-prompt-line';
    userLine.innerHTML = `<span class="terminal-prompt-user">anushka@portfolio:~$</span> <span style="color:#FFF;">${escapeHtml(rawCmd)}</span>`;
    terminalBody.appendChild(userLine);

    if (COMMANDS[cmd]) {
      const response = COMMANDS[cmd]();
      if (response !== null) {
        const respEl = document.createElement('div');
        respEl.style.marginTop = '6px';
        respEl.style.marginBottom = '14px';
        respEl.innerHTML = response;
        terminalBody.appendChild(respEl);
      }
    } else {
      const errEl = document.createElement('div');
      errEl.style.marginTop = '6px';
      errEl.style.marginBottom = '14px';
      errEl.style.color = 'var(--accent-pink)';
      errEl.innerHTML = `command not found: "${escapeHtml(rawCmd)}". Type <span style="color:var(--accent-yellow); font-weight:bold;">help</span> to see available commands.`;
      terminalBody.appendChild(errEl);
    }

    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = terminalInput.value;
      terminalInput.value = '';
      executeCommand(val);
    }
  });

  suggestionChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) {
        executeCommand(cmd);
      }
    });
  });
});
