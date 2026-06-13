export const personal = {
  name: "Avishi Agrawal",
  role: "Backend / ML Engineer",
  email: "avishiagrawal0309@gmail.com",
  phone: "+91-7340321480",
  github: "https://github.com/Avishi03",
  githubHandle: "Avishi03",
  linkedin: "https://www.linkedin.com/in/avishi-agrawal-abb539316/",
  leetcode: "https://leetcode.com/",
  school: "IIIT Dharwad",
  cgpa: "9.52 / 10",
  location: "India",
};

export type Experience = {
  id: string; company: string; role: string; period: string; bullets: string[]; stack: string;
};

export const experiences: Experience[] = [
  {
    id: "iitm", company: "IIT Madras", role: "Summer Research Intern", period: "May 2026 — Present",
    bullets: [
      "Implemented **GPT and BERT from scratch** in PyTorch — studied autoregressive and masked language modelling objectives, analyzed attention patterns and training dynamics across model scales.",
      "Built and benchmarked an **MNIST classification simulator**; tracked experiments using Weights & Biases, logging loss curves, gradient histograms, and hyperparameter sweeps.",
      "Studying emergent behaviour in scaled transformer models and differences in fine-tuning behaviour across architectures.",
    ],
    stack: "Python · PyTorch · WandB · Transformers",
  },
  {
    id: "vocab", company: "Vocab.ai", role: "AI & ML Intern", period: "Dec 2025 — May 2026",
    bullets: [
      "Developed **FastAPI backend services** to integrate ML models into production and evaluation workflows.",
      "Handled request routing, authentication, and response validation across multiple model endpoints.",
      "Built reliable inference pipelines connecting Postgres-backed services with real-time ML responses.",
    ],
    stack: "Python · FastAPI · PostgreSQL · REST APIs",
  },
  {
    id: "iiitdh", company: "IIIT Dharwad", role: "Undergraduate Researcher", period: "Aug 2024 — Present",
    bullets: [
      "Designed end-to-end **voice OTP authentication pipeline** combining speaker identification and spoken digit recognition.",
      "Fine-tuned **ECAPA-TDNN** for speaker classification and **Conformer ASR** for OTP digit recognition on a custom audio dataset.",
      "Achieved **94.23% speaker ID** and **82.58% OTP accuracy** on IITDH DigitUtter; built automated preprocessing pipeline.",
      "Manuscript in preparation: *Voice OTP Authentication using Speaker Verification and ASR*.",
    ],
    stack: "PyTorch · NVIDIA NeMo · Vakyansh Conformer · Librosa",
  },
];

export type Project = {
  tag: string; title: string; description: string; tech: string[]; github: string; live?: string;
  pillIcon: string; pillLabel: string; visualType: "drishti" | "video" | "medichain" | "bert" | "url";
};

export const projects: Project[] = [
  {
    tag: "FEATURED · WINNER",
    title: "DRISHTI — Autonomous Investment Intelligence",
    description: "Multi-agent LLM orchestration system with **cost-efficient model routing**: Claude Sonnet for deep reasoning, Groq llama-3.1-8b for intent/NER, llama-3.3-70b for sentiment — cutting inference cost by **85%** vs single-model baselines. 4-step agentic pipeline with SSE streaming, graceful fallback chains, and autonomous decision logic.\n\n🥉 *2nd Runner-Up, Economic Times GenAI Hackathon 2026 (All India)*",
    tech: ["TypeScript", "Claude API", "Groq", "Python", "Zustand"],
    github: "https://github.com/Avishi03",
    live: "https://bharat-nivesh.vercel.app",
    pillIcon: "🏆", pillLabel: "Hackathon Winner", visualType: "drishti",
  },
  {
    tag: "BACKEND",
    title: "Video Streaming Backend Platform",
    description: "Async pipeline using **S3 event triggers and SQS queues**; debugged consumer failures through structured log analysis. Reduced p99 latency from **240ms → 18ms** via Redis caching. Implemented **ABR streaming via FFmpeg**, deployed on AWS ECS with GitHub Actions CI/CD, secured via CloudFront signed URLs and SHA-256 deduplication.",
    tech: ["FastAPI", "PostgreSQL", "Redis", "AWS S3", "Docker", "FFmpeg"],
    github: "https://github.com/Avishi03",
    pillIcon: "⚡", pillLabel: "Performance", visualType: "video",
  },
  {
    tag: "BLOCKCHAIN",
    title: "MediChain — Pharma Supply Chain Verification",
    description: "Healthcare-domain decentralized application to **detect fake medicines** and verify pharmaceutical supply chains using Ethereum smart contracts. Wrote **30+ tests** covering deployment, role management, batch registration, transfers, verification, recall, and emergency pause — the full V&V lifecycle.",
    tech: ["Solidity", "Python", "Next.js", "Hardhat", "Ethereum"],
    github: "https://github.com/Avishi03",
    pillIcon: "🔗", pillLabel: "Web3", visualType: "medichain",
  },
  {
    tag: "ML / RESEARCH",
    title: "BERT & GPT from Scratch",
    description: "Implemented **masked language modelling (BERT)** and **autoregressive language modelling (GPT)** from scratch in PyTorch. Analyzed attention head patterns, positional encodings, and training dynamics across model scales. Studied emergent behaviour in scaled models.",
    tech: ["PyTorch", "WandB", "Python", "Transformers"],
    github: "https://github.com/Avishi03",
    pillIcon: "🧠", pillLabel: "Research", visualType: "bert",
  },
  {
    tag: "SYSTEMS",
    title: "URL Shortener with Real-Time Analytics",
    description: "Built a **Redis token bucket rate limiter from scratch** (100 req/min/IP, sub-millisecond, zero external dependency). Bloom Filter for O(1) existence checks. Async **Kafka pipeline** for click analytics; Prometheus metrics for real-time defect detection.",
    tech: ["FastAPI", "PostgreSQL", "Redis", "Kafka", "Prometheus", "Docker"],
    github: "https://github.com/Avishi03",
    pillIcon: "📊", pillLabel: "Observability", visualType: "url",
  },
];

export const skillGroups = [
  { title: "Languages", icon: "⚡", tags: ["Python", "Go", "C / C++", "CUDA", "SQL", "TypeScript", "Solidity"] },
  { title: "Backend", icon: "🚀", tags: ["FastAPI", "Django", "SQLAlchemy", "REST APIs", "Microservices", "System Design"] },
  { title: "ML / DL / AI", icon: "🧠", tags: ["PyTorch", "Transformers", "BERT", "GPT", "Conformer ASR", "ECAPA-TDNN", "WandB", "Speech"] },
  { title: "Cloud / Infra", icon: "☁️", tags: ["AWS S3", "SQS", "ECS", "CloudFront", "Cognito", "Docker", "CI/CD", "GitHub Actions"] },
  { title: "Data / Storage", icon: "💾", tags: ["PostgreSQL", "MongoDB", "Redis", "Kafka", "Prometheus"] },
  { title: "Systems", icon: "🛠", tags: ["Linux", "OS", "DBMS", "TCP/IP", "DNS", "Caching", "Sockets", "OOP"] },
];

export const achievements = [
  { icon: "🏆", tag: "HACKATHON · 2026", title: "Economic Times GenAI Hackathon", desc: "2nd Runner-Up, All India. Delivered a production-ready multi-agent system (DRISHTI)." },
  { icon: "🎓", tag: "ACADEMIC · 2023", title: "Reliance Scholarship", desc: "Awarded the Reliance Foundation Undergraduate Scholarship for academic excellence." },
  { icon: "📚", tag: "CURRENT · IIIT DHARWAD", title: "CGPA 9.52 / 10", desc: "B.Tech Data Science & AI. Undergraduate Research Minor track since 2024." },
  { icon: "🚀", tag: "LEADERSHIP", title: "Lead, Entrepreneurship Cell", desc: "Leading a team of 40+ students. Organising incubators, startup events, and speaker sessions." },
  { icon: "💸", tag: "HACK2FUTURE · 2024", title: "₹5+ Lakhs Sponsorship", desc: "Sponsorship Coordinator for IIIT Dharwad's inaugural hackathon." },
  { icon: "🏀", tag: "SPORTS", title: "Inter-IIIT Player", desc: "Basketball and Table Tennis. Former Head of the Dance Club, IIIT Dharwad." },
  { icon: "🧩", tag: "PROBLEM SOLVING", title: "500+ DSA Problems", desc: "Across LeetCode, GeeksforGeeks, and HackerRank." },
  { icon: "🎖", tag: "SCHOOL", title: "Academic Excellence", desc: "97.4% in 10th Board (2nd Rank) · 93.6% in 12th Board · Excellence Award." },
];

export const photos = [
  { src: "/photos/1.jpg", caption: "IIIT Dharwad campus" },
  { src: "/photos/2.jpg", caption: "Hackathon win — Economic Times GenAI 2026" },
  { src: "/photos/3.jpg", caption: "E-Cell event" },
  { src: "/photos/4.jpg", caption: "Inter-IIIT basketball" },
  { src: "/photos/5.jpg", caption: "Dance club performance" },
  { src: "/photos/6.jpg", caption: "Lab work — IIT Madras" },
  { src: "/photos/7.jpg", caption: "Coding session" },
  { src: "/photos/8.jpg", caption: "Travel — somewhere scenic" },
];