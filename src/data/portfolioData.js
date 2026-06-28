export const portfolioData = {
  profile: {
    name: "Kasthuri Manoj",
    title: "AI Researcher & Software Engineer",
    tagline: "Building intelligent systems and robust software architectures.",
    bio: "I am a passionate software engineer and researcher specializing in Artificial Intelligence, Machine Learning, and Web Technologies. My work focuses on bridging the gap between cutting-edge research and scalable production systems. I design and implement efficient algorithms, build interactive web platforms, and explore advanced paradigms in LLM routing and retrieval-augmented generation.",
    email: "manoj.kasthuri@example.com",
    github: "https://github.com/kasthurimanoj7-stack",
    linkedin: "https://linkedin.com/in/kasthuri-manoj",
    scholar: "https://scholar.google.com",
    cvLink: "#",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300",
    interests: ["Natural Language Processing", "Retrieval-Augmented Generation", "LLM Evaluation", "Full-Stack Web Dev"]
  },
  
  skills: [
    { name: "Python / PyTorch", level: 90, category: "AI/ML" },
    { name: "JavaScript / TypeScript", level: 85, category: "Web Dev" },
    { name: "React.js / Next.js", level: 85, category: "Web Dev" },
    { name: "Node.js / Express", level: 80, category: "Web Dev" },
    { name: "LangChain / LlamaIndex", level: 85, category: "AI/ML" },
    { name: "SQL / NoSQL (MongoDB, PostgreSQL)", level: 80, category: "Systems" },
    { name: "Docker / Kubernetes / Git", level: 78, category: "Systems" }
  ],
  
  timeline: [
    {
      year: "2024 - Present",
      role: "Graduate Research Assistant",
      company: "AI Systems Lab",
      description: "Leading research on optimizing retrieval models and evaluation metrics for Retrieval-Augmented Generation (RAG) pipelines. Developed custom LLM routers that reduce latency by 35%."
    },
    {
      year: "2022 - 2024",
      role: "Software Engineer II",
      company: "Tech Solutions Corp",
      description: "Designed and implemented microservice architectures in Python and Go. Led the migration of a legacy search engine to a vector-based semantic search platform."
    },
    {
      year: "2018 - 2022",
      role: "B.Tech in Computer Science",
      company: "Technical University",
      description: "Graduated with honors. Specialized in Intelligent Systems. Completed capstone thesis on neural machine translation for low-resource languages."
    }
  ],

  projects: [
    {
      id: "polyengine-crag",
      title: "PolyEngine-CRAG",
      description: "An advanced Corrective Retrieval-Augmented Generation (CRAG) router that dynamically evaluates query complexity and dispatches retrieval queries to the most cost-effective search and reasoning models.",
      tags: ["Python", "LangChain", "LLMs", "RAG", "VectorDB"],
      githubLink: "https://github.com/kasthurimanoj7-stack/kasthuri-manoj",
      liveLink: "",
      category: "AI/ML",
      featured: true
    },
    {
      id: "dev-canvas",
      title: "DevCanvas - Collaborative Design",
      description: "A collaborative real-time digital whiteboard application designed for developers. Supports diagramming, live drawing, schema mapping, and markdown sharing with offline-first synchronization.",
      tags: ["React.js", "WebSockets", "CSS Modules", "Node.js"],
      githubLink: "https://github.com/kasthurimanoj7-stack/kasthuri-manoj",
      liveLink: "",
      category: "Web Dev",
      featured: true
    },
    {
      id: "hyper-cache",
      title: "HyperCache - Distributed Key-Value Store",
      description: "A lightweight, high-performance distributed in-memory key-value cache database built in Rust, featuring a custom implementation of the Raft consensus protocol for high availability.",
      tags: ["Rust", "Raft", "Distributed Systems", "gRPC"],
      githubLink: "https://github.com/kasthurimanoj7-stack/kasthuri-manoj",
      liveLink: "",
      category: "Systems",
      featured: false
    }
  ],

  publications: [
    {
      id: "pub-crag-evaluation",
      title: "Corrective Retrieval-Augmented Generation via Dynamic Adaptive Routing",
      authors: "Manoj Kasthuri, S. Sharma, A. Gupta",
      venue: "International Conference on Machine Learning (ICML)",
      year: "2025",
      abstract: "Retrieval-Augmented Generation (RAG) models often suffer from performance degradation when retrieved documents contain outdated or irrelevant information. In this paper, we propose a Corrective RAG (CRAG) framework integrated with a dynamic, adaptive routing mechanism. Our router evaluates queries dynamically to determine retrieval confidence and corrects erroneous documents on-the-fly. Experimental results show an improvement of 18% in factual correctness and a 25% reduction in hallucination rates compared to standard RAG architectures.",
      pdfLink: "#",
      codeLink: "https://github.com/kasthurimanoj7-stack/kasthuri-manoj",
      publisherLink: "#",
      citation: "M. Kasthuri, et al. 'Corrective Retrieval-Augmented Generation via Dynamic Adaptive Routing.' ICML, 2025.",
      featured: true
    },
    {
      id: "pub-low-resource-nmt",
      title: "Neural Machine Translation for Low-Resource Languages using Cross-Lingual Pre-training",
      authors: "Manoj Kasthuri, K. Patel",
      venue: "IEEE Transactions on Neural Networks and Learning Systems",
      year: "2023",
      abstract: "Training neural machine translation systems for low-resource languages is challenging due to the scarcity of parallel bilingual corpora. We introduce a novel cross-lingual pre-training methodology that transfers syntax and semantic representations from high-resource languages to low-resource target pairs. By leveraging shared vocabulary layouts and structured bilingual anchors, our model beats existing baselines by 4.2 BLEU points.",
      pdfLink: "#",
      codeLink: "",
      publisherLink: "#",
      citation: "M. Kasthuri and K. Patel. 'Neural Machine Translation for Low-Resource Languages using Cross-Lingual Pre-training.' IEEE TNNLS, 2023.",
      featured: false
    }
  ]
};
