/* ============================================
   DATA LAYER — All curated museum content
   Extracted from WhatsApp Chat (Jul 2024 – Jul 2026)
   ============================================ */

const MUSEUM_DATA = {

  // ── META ──
  meta: {
    groupName: "AI/ML/GenAI Learners",
    createdDate: "2024-07-01",
    dataAsOf: "2026-07-05",
    totalMessages: 2660,
    totalDays: 735,
    totalMonths: 24,
    creator: "Himanshu Kumar Singh"
  },

  // ── MEMBERS ──
  members: [
    { id: "himanshu", name: "Himanshu Singh", company: "TomTom", location: "Pune", role: "Staff Software Engineer I", yoe: 16, joinDate: "2024-07-01", initials: "HS", color: "#4FC3F7", isFounder: true },
    { id: "sudip", name: "Sudip Patil", company: "TomTom", location: "Pune", role: "Software Engineer 4", yoe: 17, joinDate: "2024-07-01", initials: "SP", color: "#FFB74D", isFounder: false },
    { id: "narendra", name: "Narendra Kalekar", company: "TomTom", location: "Pune", role: "SE III", yoe: 10, joinDate: "2024-07-01", initials: "NK", color: "#CE93D8", isFounder: false },
    { id: "milind", name: "Milind Chawre", company: "TomTom", location: "Pune", role: "SE 3 (DevOps)", yoe: 9, joinDate: "2024-07-01", initials: "MC", color: "#81C784", isFounder: false },
    { id: "abhimanyu", name: "Abhimanyu Prasad", company: "Nvidia", location: "India", role: "Sr. DevOps Engineer", yoe: 16, joinDate: "2024-07-02", initials: "AP", color: "#FF8A80", isFounder: false },
    { id: "ankit", name: "Ankit Dhanuka", company: "BNY", location: "India", role: "Vice President", yoe: 14, joinDate: "2024-07-01", initials: "AD", color: "#4DD0E1", isFounder: false },
    { id: "tushar", name: "Tushar Patidar", company: "CrowdStrike", location: "India", role: "Senior Engineer", yoe: 13, joinDate: "2024-07-02", initials: "TP", color: "#FFF176", isFounder: false },
    { id: "rameez", name: "Rameez Shaikh", company: "Microsoft", location: "India", role: "SE 2", yoe: 13, joinDate: "2024-07-01", initials: "RS", color: "#A5D6A7", isFounder: false },
    { id: "sawan", name: "Sawan Darekar", company: "TomTom", location: "Pune", role: "Software Engineer", yoe: 10, joinDate: "2024-12-22", initials: "SD", color: "#EF9A9A", isFounder: false },
    { id: "bhumendra", name: "Bhumendra Bisen", company: "TomTom", location: "Pune", role: "Software Engineer", yoe: 10, joinDate: "2024-10-03", initials: "BB", color: "#B39DDB", isFounder: false }
  ],

  // ── STATISTICS ──
  statistics: {
    totalMessages: 2660,
    totalLinks: 185,
    totalMedia: 120,
    meetingsHeld: 28,
    coursesEnrolled: 3,
    assignmentsDiscussed: 15,
    companiesRepresented: 6,
    combinedYOE: 128,
    pollsConducted: 2,
    linkedinArticles: 8,
    messagesByMonth: [
      { month: "Jul 2024", count: 340 },
      { month: "Aug 2024", count: 180 },
      { month: "Sep 2024", count: 120 },
      { month: "Oct 2024", count: 200 },
      { month: "Nov 2024", count: 95 },
      { month: "Dec 2024", count: 130 },
      { month: "Jan 2025", count: 320 },
      { month: "Feb 2025", count: 240 },
      { month: "Mar 2025", count: 170 },
      { month: "Apr 2025", count: 150 },
      { month: "May 2025", count: 80 },
      { month: "Jun 2025", count: 60 },
      { month: "Jul 2025", count: 50 },
      { month: "Aug 2025", count: 70 },
      { month: "Sep 2025", count: 40 },
      { month: "Oct 2025", count: 80 },
      { month: "Nov 2025", count: 40 },
      { month: "Dec 2025", count: 55 },
      { month: "Jan 2026", count: 30 },
      { month: "Feb 2026", count: 65 },
      { month: "Mar 2026", count: 20 },
      { month: "Apr 2026", count: 15 },
      { month: "May–Jul 2026", count: 10 }
    ],
    topContributors: [
      { name: "Himanshu Singh", messages: 780 },
      { name: "Milind Chawre", messages: 520 },
      { name: "Sudip Patil", messages: 380 },
      { name: "Abhimanyu Prasad", messages: 250 },
      { name: "Tushar Patidar", messages: 110 },
      { name: "Sawan Darekar", messages: 95 },
      { name: "Ankit Dhanuka", messages: 85 },
      { name: "Narendra Kalekar", messages: 80 },
      { name: "Bhumendra Bisen", messages: 45 },
      { name: "Rameez Shaikh", messages: 35 }
    ],
    resourceCategories: [
      { category: "Articles & Blogs", count: 58 },
      { category: "YouTube Videos", count: 42 },
      { category: "Courses & Platforms", count: 22 },
      { category: "GitHub Repos", count: 18 },
      { category: "Tools & Products", count: 25 },
      { category: "Job Postings", count: 12 },
      { category: "Books", count: 8 }
    ]
  },

  // ── LEARNING PHASES ──
  learningPhases: [
    {
      id: 1,
      title: "Python & Foundations",
      dateRange: "Jul – Aug 2024",
      description: "Started with Python basics. Himanshu watched 42 YouTube videos in one weekend. Group set PCEP/PCAP certification goals. Explored Jupyter Notebooks and Google Colab.",
      tools: ["Python", "PCEP", "PCAP", "Jupyter", "Colab"],
      color: "#4FC3F7",
      achievements: ["Completed Python playlists", "Set certification milestones", "First weekly meetings established"]
    },
    {
      id: 2,
      title: "Exploration & Discovery",
      dateRange: "Aug – Sep 2024",
      description: "Discovered fast.ai deep learning course, explored Kaggle platform, learned about Ollama for local LLMs, and read Andrew Ng's career advice. Narendra shared his BITS Pilani AI projects.",
      tools: ["fast.ai", "Kaggle", "Ollama", "LangChain", "Streamlit"],
      color: "#CE93D8",
      achievements: ["Found fast.ai course", "Explored Kaggle", "Read Andrew Ng's 41-page guide"]
    },
    {
      id: 3,
      title: "ERA V3 — Deep Learning",
      dateRange: "Oct 2024 – May 2025",
      description: "Enrolled in 'The School of AI' ERA V3 course by Rohan Shravan. 30 sessions covering CNNs, DNNs, ResNet-50, Transformers, BPE tokenization. Intense assignments using PyTorch and AWS GPUs.",
      tools: ["PyTorch", "CNN", "ResNet-50", "Transformers", "AWS", "CUDA", "Hugging Face"],
      color: "#FFB74D",
      achievements: ["Completed 28/30 sessions", "Trained models on AWS GPUs", "Published on Hugging Face"]
    },
    {
      id: 4,
      title: "Agentic AI — EAG Course",
      dateRange: "Mar 2025 – Jul 2025",
      description: "Started the EAG (Agentic AI) course. Learned about AI Agents, RAG, MCP protocol, OpenAI Agent SDK. Challenging assignments with complex dependencies.",
      tools: ["AI Agents", "RAG", "MCP", "OpenAI SDK", "LangChain", "Cursor"],
      color: "#81C784",
      achievements: ["Enrolled in EAG course", "Built agentic workflows", "Explored MCP servers"]
    },
    {
      id: 5,
      title: "Reflection & Industry Watch",
      dateRange: "2025 – 2026",
      description: "Group matured into a knowledge-sharing and industry-watching forum. Shared AI news, job market analysis, and philosophical discussions about the future of software engineering.",
      tools: ["DeepSeek", "Grok", "Claude", "GitHub Copilot", "Windsurf", "Trae"],
      color: "#FF8A80",
      achievements: ["Deep industry analysis", "Career strategy discussions", "Continued learning independently"]
    }
  ],

  // ── KEY TIMELINE EVENTS ──
  timeline: [
    { date: "2024-07-01", title: "Group Created", desc: "Himanshu creates the 'AI/ML/GenAI Learners' WhatsApp group", type: "milestone", side: "group" },
    { date: "2024-07-02", title: "Introductions", desc: "Members share backgrounds — combined 128+ years of experience across 6 companies", type: "milestone", side: "group" },
    { date: "2024-07-03", title: "Mission Defined", desc: "7 discussion questions posted to establish group objectives and learning goals", type: "milestone", side: "group" },
    { date: "2024-07-06", title: "First Meeting", desc: "First Google Meet — set milestones for Python certification (PCEP/PCAP)", type: "milestone", side: "group" },
    { date: "2024-07-13", title: "Marathon Learning", desc: "Himanshu watches 32 out of 42 Python videos in a single day", type: "milestone", side: "group" },
    { date: "2024-07-14", title: "Python Complete", desc: "All 42 Python playlist videos completed in 2 days. Started Math & Statistics.", type: "milestone", side: "group" },
    { date: "2024-07-18", title: "Progress Updates", desc: "Multiple members report completing Python courses and starting math", type: "milestone", side: "group" },
    { date: "2024-08-10", title: "Ollama & RAG", desc: "Group explores Ollama for local LLMs, RAG using LangChain, and Streamlit for UIs", type: "milestone", side: "group" },
    { date: "2024-08-17", title: "Andrew Ng Guide", desc: "Read all 41 pages of Andrew Ng's career advice. Key insight: 'start small and succeed'", type: "milestone", side: "group" },
    { date: "2024-08-24", title: "fast.ai Discovery", desc: "Milind discovers fast.ai course. Group agrees to start deep learning path.", type: "milestone", side: "group" },
    { date: "2024-09-28", title: "The School of AI", desc: "Himanshu shares ERA V3 course details. Enrollment begins.", type: "milestone", side: "group" },
    { date: "2024-10-12", title: "ERA V3 Begins", desc: "First session of ERA V3 course. 5/8 members enrolled.", type: "milestone", side: "group" },
    { date: "2024-12-22", title: "Weekly Meetings Restart", desc: "Restarted weekly meetings to revise ERA V3 theoretical concepts", type: "milestone", side: "group" },
    { date: "2025-01-05", title: "Transformers Study", desc: "Group begins studying Transformers from scratch — 'bouncer pe bouncer'", type: "milestone", side: "group" },
    { date: "2025-01-26", title: "Career Strategy Meeting", desc: "Dedicated meeting: 'Should we learn AI?' — concluded AI is essential for 10+ year careers", type: "milestone", side: "group" },
    { date: "2025-02-07", title: "AI Podcast Created", desc: "Himanshu creates podcast using NotebookLM covering AI job market insights", type: "milestone", side: "group" },
    { date: "2025-03-29", title: "MCP Exploration", desc: "Group discusses MCP protocol and OpenAI Agent SDK — future of AI integration", type: "milestone", side: "group" },
    { date: "2025-06-01", title: "Real AI Usage Survey", desc: "Himanshu surveys group on actual LLM usage in their companies — mixed results", type: "milestone", side: "group" },

    // AI Industry events
    { date: "2024-05-13", title: "GPT-4o Released", desc: "OpenAI releases GPT-4o with multimodal capabilities", type: "industry", side: "industry" },
    { date: "2024-06-20", title: "Claude 3.5 Sonnet", desc: "Anthropic launches Claude 3.5 Sonnet — becomes developer favorite", type: "industry", side: "industry" },
    { date: "2024-09-12", title: "OpenAI o1 Model", desc: "OpenAI releases o1 'reasoning' model — a paradigm shift", type: "industry", side: "industry" },
    { date: "2024-10-30", title: "Google: 25% AI Code", desc: "Sundar Pichai reveals 25% of Google's code is AI-generated", type: "industry", side: "industry" },
    { date: "2025-01-20", title: "DeepSeek R1 Disruption", desc: "Chinese lab DeepSeek releases R1 model — rivals GPT-4o for free. AI stocks crash.", type: "industry", side: "industry" },
    { date: "2025-01-28", title: "Nvidia Layoffs", desc: "Reports of Nvidia firing engineers behind innovation that reduces GPU needs", type: "industry", side: "industry" },
    { date: "2025-02-13", title: "70% Job Drop Chart", desc: "LinkedIn data shows software developer jobs dropped ~70% from peak", type: "industry", side: "industry" },
    { date: "2025-02-24", title: "Grok 3 Free Launch", desc: "Grok 3 released free — ranks #1 on LM Arena benchmarks", type: "industry", side: "industry" },
    { date: "2025-03-12", title: "OpenAI Agents SDK", desc: "OpenAI launches SDK for building AI agents with MCP support", type: "industry", side: "industry" },
    { date: "2025-04-06", title: "Llama 4 Announced", desc: "Meta announces Llama 4 Behemoth — 2 trillion parameter model", type: "industry", side: "industry" },
    { date: "2025-06-14", title: "Nobel Prize for AI", desc: "2024 Nobel Chemistry awarded to Google DeepMind's AlphaFold team", type: "industry", side: "industry" },
    { date: "2025-08-06", title: "OpenAI Open Source", desc: "OpenAI drops open-source models GPT-OSS 120B and 20B", type: "industry", side: "industry" },
    { date: "2026-02-05", title: "Anthropic Shocks Market", desc: "Anthropic's new AI tools announcement causes Indian IT stock decline", type: "industry", side: "industry" },
    { date: "2026-02-16", title: "IT Hiring Collapse", desc: "Top 5 Indian IT giants net hires: just 17 people (vs 17,000 prior year)", type: "industry", side: "industry" }
  ],

  // ── MEMORABLE QUOTES ──
  quotes: [
    { text: "To become good at anything, the first step is to suck at it. If you've succeeded at sucking at AI — congratulations, you're on your way!", author: "Andrew Ng (shared by Himanshu)", date: "2024-08-17", category: "motivation" },
    { text: "I am literally feeling like how backbenchers would feel during integration or organic chemistry session in school.", author: "Sudip Patil", date: "2025-01-12", category: "humor" },
    { text: "Machines will learn (ML) and only Machines will earn. Ab yahi nahi samajh raha ki inko payment kaun karega.", author: "Himanshu Singh", date: "2025-01-17", category: "humor" },
    { text: "Service-mesh, Data-mesh, now LLaMa-mesh. Ye sab milkar hamari life mesh 😀", author: "Himanshu Singh", date: "2024-11-17", category: "humor" },
    { text: "After seeing so many posts related to DeepSeek, I am feeling Deep Sick.", author: "Himanshu Singh", date: "2025-01-31", category: "humor" },
    { text: "Happy Raksha Bandhan. Time to tie a rakhi to AI to save jobs.", author: "Himanshu Singh", date: "2025-08-09", category: "humor" },
    { text: "We can't become expert over 1 weekend. Remember ki tum jisme acche ho usme wo level achieve karane main kitana time laga.", author: "Himanshu Singh", date: "2025-01-12", category: "wisdom" },
    { text: "Don't expect to pass B.Tech in first semester only 😀", author: "Himanshu Singh", date: "2025-01-12", category: "wisdom" },
    { text: "Cricket bhi bahut log khelte hai but you know ki kitane ICC level tournament khelte hai. Same will happen to software especially coding industry.", author: "Himanshu Singh", date: "2025-03-13", category: "wisdom" },
    { text: "We adopt what's useful and easy. Not what's loud. If it helps us daily, it stays. If not, no hype can force it.", author: "Himanshu Singh", date: "2025-06-22", category: "wisdom" },
    { text: "Hame nahi samajh me aa raha but editor toh generate kar raha hai 😅", author: "Narendra Kalekar", date: "2025-01-11", category: "anxiety" },
    { text: "Kaise hoga apna aage? Koi ye likhne bolega interview me to mai to uth ke bhag jayunga.", author: "Sudip Patil", date: "2025-01-12", category: "anxiety" },
    { text: "ERAV3 ki saari assignment 'vibe coding' se ki maine 😁", author: "Milind Chawre", date: "2025-02-06", category: "anxiety" },
    { text: "Why should a company hire an engineer who is only good in coding.", author: "Himanshu Singh", date: "2025-02-14", category: "anxiety" },
    { text: "Whatever genai and LLM we are using today will fade away in next 3-5 years. We will enter in era of AI robots.", author: "Yann LeCun (shared by Milind)", date: "2025-01-25", category: "anxiety" },
    { text: "AI ML seekho but thoda religion sociology philosophy psychology bhi seekho.", author: "Himanshu Singh", date: "2025-05-21", category: "wisdom" },
    { text: "Agentic AI wala 1 job create karega and 1 functional team clear kar dega. It could be +1 and -5 ka math.", author: "Himanshu Singh", date: "2025-01-25", category: "anxiety" },
    { text: "Hume wo +1 banana hai.", author: "Sudip Patil", date: "2025-01-25", category: "motivation" }
  ],

  // ── PREDICTIONS VS REALITY ──
  predictions: [
    {
      prediction: "AI will not replace you, but a Software Engineer knowing AI will.",
      author: "Group Discussion",
      date: "2024-07-03",
      outcome: "Increasingly validated — companies now list AI skills in standard SWE job descriptions.",
      accuracy: 85
    },
    {
      prediction: "Every team will hire one AI engineer with RAG and Agentic AI role, like every team has one DevOps.",
      author: "Himanshu Singh",
      date: "2025-01-26",
      outcome: "Emerging trend — some teams now include AI/ML specialists, though not yet universal.",
      accuracy: 60
    },
    {
      prediction: "Big companies won't leave the RAG and Agent opportunity for individuals. They'll build it themselves.",
      author: "Himanshu Singh",
      date: "2025-03-23",
      outcome: "Confirmed — OpenAI, Google, Anthropic all released Agent SDKs and frameworks.",
      accuracy: 90
    },
    {
      prediction: "Stack Overflow is now almost dead.",
      author: "Milind Chawre",
      date: "2025-01-31",
      outcome: "Traffic significantly declined. Stack Overflow pivoted to AI-powered tools.",
      accuracy: 80
    },
    {
      prediction: "Once MCP comes, AI Agents field will standardize across Java, Spring, Go — not just Python.",
      author: "Himanshu Singh",
      date: "2025-04-01",
      outcome: "MCP support expanded to multiple languages. Spring AI module released.",
      accuracy: 75
    },
    {
      prediction: "Programming languages are for humans, not for machines. Prompt engineering is another abstraction layer.",
      author: "Himanshu Singh",
      date: "2026-02-12",
      outcome: "Still evolving. AI-generated code is mainstream but human oversight remains critical.",
      accuracy: 65
    }
  ],

  // ── KEY RESOURCES SHARED ──
  resources: [
    { title: "AI Engineer Roadmap 2024", url: "https://www.youtube.com/watch?v=MhCHrvfAXlc", type: "video", category: "Courses", sharedBy: "Himanshu Singh", date: "2024-07-02" },
    { title: "Python Crash Course (3rd Edition)", url: "#", type: "book", category: "Books", sharedBy: "Group", date: "2024-07-06" },
    { title: "Python Institute — PCEP Certification", url: "https://pythoninstitute.org/pcep", type: "course", category: "Courses", sharedBy: "Himanshu Singh", date: "2024-07-06" },
    { title: "Python Playlist (codebasics)", url: "https://www.youtube.com/playlist?list=PLeo1K3hjS3uv5U-Lmlnucd7gqF-3ehIh0", type: "video", category: "Courses", sharedBy: "Himanshu Singh", date: "2024-07-13" },
    { title: "fast.ai — Practical Deep Learning", url: "https://course.fast.ai/", type: "course", category: "Courses", sharedBy: "Milind Chawre", date: "2024-08-20" },
    { title: "Andrew Ng's deeplearning.ai", url: "https://learn.deeplearning.ai/", type: "course", category: "Courses", sharedBy: "Himanshu Singh", date: "2024-08-17" },
    { title: "Kaggle — ML Competitions", url: "https://www.kaggle.com/", type: "tool", category: "Tools", sharedBy: "Himanshu Singh", date: "2024-08-03" },
    { title: "MachinHack — AI Hackathons", url: "https://machinehack.com/hackathons", type: "tool", category: "Tools", sharedBy: "Himanshu Singh", date: "2024-07-20" },
    { title: "Ollama — Run LLMs Locally", url: "https://ollama.com/", type: "tool", category: "Tools", sharedBy: "Himanshu Singh", date: "2024-08-10" },
    { title: "LangChain Framework", url: "https://www.langchain.com/", type: "tool", category: "Tools", sharedBy: "Himanshu Singh", date: "2024-08-10" },
    { title: "Streamlit — ML App UI", url: "https://streamlit.io/", type: "tool", category: "Tools", sharedBy: "Himanshu Singh", date: "2024-08-10" },
    { title: "The School of AI — ERA V3", url: "https://theschoolof.ai/", type: "course", category: "Courses", sharedBy: "Himanshu Singh", date: "2024-09-28" },
    { title: "Cursor IDE", url: "https://www.cursor.com/", type: "tool", category: "Tools", sharedBy: "Himanshu Singh", date: "2024-10-05" },
    { title: "Microsoft GraphRAG", url: "https://github.com/microsoft/graphrag", type: "repo", category: "GitHub Repos", sharedBy: "Narendra Kalekar", date: "2024-08-17" },
    { title: "Hands-On Large Language Models", url: "https://github.com/HandsOnLLM/Hands-On-Large-Language-Models", type: "repo", category: "GitHub Repos", sharedBy: "Sudip Patil", date: "2025-01-14" },
    { title: "DeepSeek R1 Local Setup", url: "https://www.linkedin.com/pulse/easy-steps-try-deepseek-r1-model-local-machine-himanshu-singh-pl2hf", type: "article", category: "Articles", sharedBy: "Himanshu Singh", date: "2025-01-25" },
    { title: "Hugging Face Agents Course", url: "https://huggingface.co/spaces/agents-course/unit_1_quiz", type: "course", category: "Courses", sharedBy: "Milind Chawre", date: "2025-03-05" },
    { title: "OpenAI Agents Python SDK", url: "https://openai.github.io/openai-agents-python/", type: "tool", category: "Tools", sharedBy: "Himanshu Singh", date: "2025-03-29" },
    { title: "Awesome MCP Servers", url: "https://github.com/punkpeye/awesome-mcp-servers", type: "repo", category: "GitHub Repos", sharedBy: "Himanshu Singh", date: "2025-03-29" },
    { title: "IndicNLP Corpus (Hindi)", url: "https://github.com/AI4Bharat/indicnlp_corpus", type: "repo", category: "GitHub Repos", sharedBy: "Himanshu Singh", date: "2025-01-14" },
    { title: "Windsurf IDE", url: "https://windsurf.com/", type: "tool", category: "Tools", sharedBy: "Himanshu Singh", date: "2025-04-26" },
    { title: "OpenManus (Open-source Manus AI)", url: "https://youtu.be/H1rWVvsjtTQ", type: "video", category: "Tools", sharedBy: "Milind Chawre", date: "2025-03-15" },
    { title: "Suna.so — Open Source AI Agent", url: "https://www.suna.so/", type: "tool", category: "Tools", sharedBy: "Milind Chawre", date: "2025-04-24" },
    { title: "Google GenAI Intensive 2025", url: "https://rsvp.withgoogle.com/events/google-generative-ai-intensive_2025q1", type: "course", category: "Courses", sharedBy: "Himanshu Singh", date: "2025-02-27" }
  ],

  // ── AI EVOLUTION (Industry milestones during group's existence) ──
  aiEvolution: [
    { date: "2024-07", event: "GPT-4o multimodal launched by OpenAI", groupReaction: "Group just starting Python basics" },
    { date: "2024-08", event: "Claude 3.5 Sonnet released by Anthropic", groupReaction: "Exploring fast.ai and Andrew Ng's guides" },
    { date: "2024-09", event: "OpenAI o1 reasoning model released", groupReaction: "Milind shares article: 'final nail in coding's coffin'" },
    { date: "2024-10", event: "Google CEO: 25% of code is AI-generated", groupReaction: "Group enrolls in ERA V3 deep learning course" },
    { date: "2024-11", event: "Nvidia launches NVLM 1.0", groupReaction: "Struggling with CNN/DNN assignments" },
    { date: "2025-01", event: "DeepSeek R1 disrupts AI market; stocks crash", groupReaction: "'Deep Sick' — overwhelmed by DeepSeek news flood" },
    { date: "2025-02", event: "70% drop in software developer job postings", groupReaction: "Career strategy meeting: 'AI is essential for survival'" },
    { date: "2025-03", event: "OpenAI Agents SDK + MCP protocol emerge", groupReaction: "Discussing standardization of AI agent frameworks" },
    { date: "2025-04", event: "Meta announces Llama 4 (2T parameters)", groupReaction: "Calculating: 2T params = 8TB model size" },
    { date: "2025-06", event: "Vibe coding becomes mainstream", groupReaction: "'ERAV3 ki saari assignment vibe coding se ki'" },
    { date: "2025-08", event: "OpenAI drops open-source GPT models", groupReaction: "Discussing Nvidia employee millionaires" },
    { date: "2026-02", event: "Top 5 Indian IT hire only 17 people (vs 17K)", groupReaction: "Group contemplates future of programming languages" }
  ],

  // ── REFLECTIONS (Final hall content) ──
  reflections: [
    "We are not students. We are senior engineers with 128+ years of combined experience who chose to learn.",
    "AI is technically complex, but to become good at anything, the first step is to suck at it.",
    "The group evolved from 'Should we learn AI?' to 'How fast can we learn AI?'",
    "From Python basics to Transformers to Agentic AI — in 24 months.",
    "Real value beats marketing. Tools that become habits win.",
    "We adopted what was useful and easy, not what was loud.",
    "The journey from curiosity to reality is not a sprint — it's a way of life."
  ]
};
