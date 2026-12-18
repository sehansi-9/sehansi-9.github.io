const PROJECTS = [
  {
    title: "OpenGIN Bot",
    org: "Lanka Data Foundation",
    date: "Dec 2025 – May 2026",
    category: "ai",
    icon: "bot",
    color: "#6366f1",
    desc: "An LLM-powered agent for querying the OpenGIN government-data platform in natural language. Implemented LangGraph-based orchestration, parallel tool execution, topic-shift detection, entity caching, fact distillation, sliding-context memory, and automatic context pruning, engineered specifically to reduce token usage without losing conversational accuracy.",
    tags: ["LangGraph", "Next.js", "Agent Orchestration", "Fast API"],
    links: [{ label: "View repository ↗", url: "https://github.com/sehansi-9/research/tree/opengin-bot/opengin-bot" }],
    detail: {
      problem: "The OpenGIN platform exposes Sri Lanka's government data as a temporal graph database, which is a rich but highly technical structure that most users can't query directly. The challenge was building a conversational interface capable of understanding natural language, translating it into multi-step graph querying API endpoints, and doing so within strict token and cost constraints without sacrificing accuracy across multi-turn conversations.",
      approach: [
        { heading: "LangGraph Agent Orchestration", body: "Designed a multi-node LangGraph pipeline where each step in the reasoning process is a distinct node. This made the agent's behaviour transparent and predictable." },
        { heading: "Topic Shift Detection", body: "Integrated a secondary lightweight 8B LLM as a 'topic skeptic' that compares each new user question against the current knowledge pool to determine whether the conversation is continuing or pivoting. On a pivot, a hard state purge fires, wiping stale facts and entity caches." },
        { heading: "Fact Distillation & Entity Cache", body: "Raw JSON tool results are compressed into concise, structured 'facts' by a Fact-Clerk LLM. A separate entity cache maps internal graph IDs to human-readable names, preventing the primary LLM from ever having to re-resolve the same entity twice." },
        { heading: "Tiered Truncation & Sliding Context", body: "Older tool results are progressively downgraded in fidelity, where recent results receive 1000-character summaries and older ones receive 300-character thumbnails. The active conversation window is capped at the 10 most recent messages. Together, these mechanisms keep every prompt well within token limits." },
        { heading: "Auto-Healing & Resilience", body: "A heal_json utility fixes malformed LLM tool call arguments (trailing quotes, stray backticks) before they reach the tool layer. A retry loop with up to 3 attempts handles rate-limit (429) errors with a 5-second backoff, and context-overflow (400/413) errors with an emergency context wipe." },
        { heading: "Parallel Tool Execution", body: "Entity, relation, and attribute searches can be dispatched in parallel batches via LangGraph's ToolNode, significantly cutting latency for queries that require data from multiple graph endpoints simultaneously." }
      ],
      highlights: [
        "Multi-model architecture: 120B primary reasoning LLM + two 8B specialist LLMs for topic detection and fact distillation",
        "Dual-layer state sync: LangGraph-managed persistent state for message history, plus local-only truncated copies for context assembly",
        "Zero-redundancy entity resolution via a session-scoped ID-to-name lookup table",
        "Fact pool capped at 15 most recent distilled facts to bound token growth across long sessions",
        "Emergency context recovery: if the assembled prompt overflows, the agent falls back to facts-only context and retries"
      ],
      stack: {
        backend: ["FastAPI", "LangGraph", "Pydantic", "Python", "Groq API"],
        frontend: ["Next.js (App Router)", "TypeScript", "Tailwind CSS"]
      },
      snapshots: [
        { src: "https://drive.google.com/thumbnail?id=18VtLLeFPw1GKG7EMp7WF7sKe44IwN-Vl&sz=w1600", alt: "LangGraph Architecture" },
        { src: "https://drive.google.com/thumbnail?id=19cMFlLPIOU_8HeU84dh3bT0tdFFIVRQL&sz=w1600", alt: "Org structure query example" },
        { src: "https://drive.google.com/thumbnail?id=1pePXNb4PLKrHAccD7aZ2AS4mV3eMDTir&sz=w1600", alt: "Data query example" },
      ],
      sdgs: [
        {
          id: 16,
          title: "SDG 16: Peace, Justice & Strong Institutions",
          desc: "Promotes public access to information and government data transparency by converting complex temporal graph queries into natural language.",
          img: "https://www.logos.aiesec.org/_next/image?url=https%3A%2F%2Faiesec-logos.s3.eu-west-1.amazonaws.com%2FTGG_Icon_Color_16.png&w=640&q=75"
        },
        {
          id: 9,
          title: "SDG 9: Industry, Innovation & Infrastructure",
          desc: "Promotes efficient agentic AI orchestration for digital public data infrastructure.",
          img: "https://www.logos.aiesec.org/_next/image?url=https%3A%2F%2Faiesec-logos.s3.eu-west-1.amazonaws.com%2FTGG_Icon_Color_09.png&w=640&q=75"
        }
      ]
    }
  },
  {
    title: "OpenGINXplore",
    org: "Lanka Data Foundation",
    date: "May 2025 – May 2026",
    category: "data",
    icon: "globe",
    color: "#059669",
    desc: "A temporal public and government data visualisation platform for Sri Lanka, built as part of an open-government initiative, tracing how the country's administrative structure has shifted over time.",
    tags: ["Data Visualization", "React", "Backend-for-Frontend Architecture"],
    links: [
      { label: "View Repository ↗", url: "https://github.com/LDFLK/openginxplore" },
      { label: "View Live Site ↗", url: "https://openginxplore.opendata.lk/" },
      { label: "Read More ↗", url: "https://medium.com/@sehansi/openginxplore-inside-the-journey-of-building-a-time-aware-map-of-sri-lankan-government-7972bf3c44c6" }
    ],
    detail: {
      problem: "Sri Lanka's government is a complex, constantly shifting ecosystem of ministries, departments, and public institutions. Administrative structures, reporting lines, and cabinet portfolios change frequently across gazette publications and presidential tenures. Most public data platforms present only static snapshots, making it nearly impossible for researchers, journalists, and citizens to trace institutional evolution, accountability, or past chains of command over time.",
      approach: [
        {
          heading: "Temporal Gazette Timeline & Range Selector",
          body: "Designed a time-aware data visualization architecture indexed by gazette publication timestamps. Integrated a multifaceted date range selector that allows users to travel back and forth in time, isolating specific presidential tenures or viewing government snapshots at any precise point in history."
        },
        {
          heading: "Dual 3D Network & Hierarchical Views",
          body: "Implemented two complementary visualization modes for interconnected data: an interactive 3D network graph for exploring complex structural relationships and a structured hierarchical tree view for clear chain-of-command analysis. Visual indicators highlight new entity transitions, additions, and cumulative changes per snapshot."
        },
        {
          heading: "Tracing Entity Histories & Profiles",
          body: "Built a historical entity profiling system that tracks past relationships and institutional roles across time. Users can inspect the full historical timeline of any department or person, showing how responsibilities shifted across cabinet reassignments and structural reorganizations."
        },
        {
          heading: "Entity-Associated Statistical Visualization",
          body: "Created a customizable plotting tool to visualize node-associated numerical metrics across time. Users can select data types and dynamically generate bar charts and line graphs to compare trends across multiple timestamps."
        },
        {
          heading: "Open Data Export & Shareable Snapshots",
          body: "Supported public research by integrating a multi-format export engine (CSV, JSON, XLSX, PDF) and a state serialization URL generator. Users can share exact temporal views and active filter states via a single deep link to promote open-government collaboration."
        }
      ],
      highlights: [
        "Time-aware government architecture mapping Sri Lanka's administrative evolutions across gazette timestamps",
        "Interactive 3D network graph and traditional hierarchy tree views for multi-perspective exploration",
        "Granular entity history timelines tracing past organizational roles and ministerial reassignments",
        "Customizable statistical chart generator (bar, line, pie) for cross-timestamp comparative analysis",
        "Deep-link state serialization and multi-format data exports (CSV, JSON, XLSX, PDF) for public research transparency",
        "Manage caches and sync server data across the client using TanStack Query"
      ],
      stack: {
        frontend: ["React", "TanStack Query", "Data Visualization", "3D Network Graphs", "Recharts", "Tailwind CSS"],
        platform: ["Temporal Graph API", "Open Government Data", "Backend-for-Frontend Architecture"]
      },
      snapshots: [
        { src: "https://miro.medium.com/v2/resize:fit:1200/1*kYRDmonDLdDe0x2hM8Py9w.png", alt: "Gazette Timeline and Range Selector" },
        { src: "https://miro.medium.com/v2/resize:fit:1100/format:webp/1*VecS2jEs2t4N0ihV4CkORA.png", alt: "3D Network View" },
        { src: "https://miro.medium.com/v2/resize:fit:1100/format:webp/1*bGNFaCo-G2ZPPBeCp0fayw.png", alt: "Statistics Expolatory View" }
      ],
      sdgs: [
        {
          id: 16,
          title: "SDG 16: Peace, Justice & Strong Institutions",
          desc: "Tracks Sri Lanka's administrative history, cabinet shifts, and gazettes to ensure public institutional accountability and open government transparency.",
          img: "https://www.logos.aiesec.org/_next/image?url=https%3A%2F%2Faiesec-logos.s3.eu-west-1.amazonaws.com%2FTGG_Icon_Color_16.png&w=640&q=75"
        },
        {
          id: 9,
          title: "SDG 9: Industry, Innovation & Infrastructure",
          desc: "Builds time-aware 3D network visualizations and interactive tools for exploring public government datasets.",
          img: "https://www.logos.aiesec.org/_next/image?url=https%3A%2F%2Faiesec-logos.s3.eu-west-1.amazonaws.com%2FTGG_Icon_Color_09.png&w=640&q=75"
        },
        {
          id: 17,
          title: "SDG 17: Partnerships for the Goals",
          desc: "Facilitates multi-stakeholder open-data collaboration and public research through shareable snapshot deep links and data exports.",
          img: "https://www.logos.aiesec.org/_next/image?url=https%3A%2F%2Faiesec-logos.s3.eu-west-1.amazonaws.com%2FTGG_Icon_Color_17.png&w=640&q=75"
        }
      ]
    }
  },
  {
    title: "Resilify",
    org: "University of Westminster · Group Project",
    date: "Oct 2024 – May 2025",
    category: "health",
    icon: "heart",
    color: "#fd92a2ff",
    desc: "An AI-powered, gamified OCD therapy assistant, built with mental health professionals to improve therapy adherence. Selected for the Cutting Edge '25 exhibition and Top 15 of the TEDxColombo × John Keells IT Pitch-a-Thon.",
    tags: ["Flutter", "Rive Animations", "Python"],
    links: [
      { label: "View Social Platform ↗", url: "https://www.instagram.com/resilify_/" },
      { label: "View Repository ↗", url: "https://github.com/Resilify" },
      { label: "View on SDGP.LK ↗", url: "https://www.sdgp.lk/project/a97414c0-50d4-4db5-ad2e-f19c0c5859c1" }
    ],
    detail: {
      problem: "Loop Tape Exposure & Response Prevention (ERP) is a technique where OCD patients record an intrusive thought out loud and listen to it on repeat until anxiety naturally habituates. Practicing ERP alone is emotionally taxing, tedious, and prone to high drop-out rates. Resilify transforms this clinical exercise into a gamified, supportive experience that keeps patients motivated, tracks therapy adherence accurately, and rewards session persistence.",
      approach: [
        {
          heading: "Loop Tape Exposure & Response Prevention (ERP)",
          body: "The patient records their anxiety-inducing intrusive thought via the in-app voice recorder. A custom duration picker sets the session time. Once triggered, it continuously loops the audio playback with pitch modulation (to mimic the Resilify mascot) while a Timer visually tracks exposure progress, keeping the patient in the therapy loop until anxiety subsides."
        },
        {
          heading: "Active Presence Balloon Mechanic",
          body: "To prevent patients from tuning out or resorting to avoidance behaviors, a floating balloon appears randomly. The patient must tap to pop it within a 10-second window. Missing a balloon ends the session and routes the patient according to progress, awarding 3 stars and a Halfway Victory badge if past 50% duration, or triggering a comforting Game Over if under halfway."
        },
        {
          heading: "Rive Animation & Mascot Integration",
          body: "Every UI interaction is animated with Rive. A friendly mascot dynamically toggles a 'talking' animation synced with audio stream state updates. The microphone control widget orchestrates 5 separate Rive animation controllers (idle, start record, recording, end record, delete) for smooth state transitions."
        },
        {
          heading: "Cross-Platform Audio Architecture",
          body: "Handles dual runtime environments: native Android uses the record package with path_provider for filesystem storage and permission_handler for mic access, while Web uses the microphone package with blob URLs."
        },
        {
          heading: "Streak System & Hive Data Persistence",
          body: "Session metrics (timestamp, duration, stars earned) are saved to Hive local storage upon session completion. The StreakService evaluates Firebase user credentials to trigger an animated flame scene (Rive) and a smooth AnimatedFlipCounter day-streak increment before routing back home."
        }
      ],
      highlights: [
        "Built in collaboration with mental health professionals to ensure clinical validity for ERP therapy",
        "Gamified exposure: balloon pop challenges ensures active patient focus without clinical fatigue",
        "Tiered rewards: 5 stars for full completion, 3 stars + Halfway Victory badge for >50% duration, encouraging partial progress over total abandonment",
        "Multi-layered Rive animations: Mascot lip-syncing, 5-state mic transitions, balloon popping, and day-streak flame animations",
        "Exhibition Winner & Finalist: Selected for Cutting Edge '25 exhibition and Top 15 of TEDxColombo × John Keells IT Pitch-a-Thon"
      ],
      stack: {
        mobile: ["Flutter", "Dart", "Rive Animations", "Hive Storage"],
        backend: ["Python", "Firebase Auth"]
      },
      snapshots: [
        {
          src: "https://drive.google.com/thumbnail?id=15drB0F-ygj7lmYolHv7kxHoYrgrAs4Vk&sz=w1600",
          alt: "ERP Loop flow"
        },
        {
          type: "embed",
          src: "https://drive.google.com/file/d/1m8WbFTK1d2nasEJKBAphGcLMpf7Gos7s/preview",
          alt: "ERP Loop Video Demo"
        },
        {
          type: "embed",
          src: "https://drive.google.com/file/d/1YiuAZ6utuutimqUGHL9EHTA5ptkBKA0Q/preview",
          alt: "Rive animations in the making"
        },
      ],
      sdgs: [
        {
          id: 3,
          title: "SDG 3: Good Health & Well-being",
          desc: "Supports mental health care adherence by gamifying OCD Exposure & Response Prevention (ERP) therapy alongside clinical professionals.",
          img: "https://www.logos.aiesec.org/_next/image?url=https%3A%2F%2Faiesec-logos.s3.eu-west-1.amazonaws.com%2FTGG_Icon_Color_03.png&w=640&q=75"
        },
        {
          id: 9,
          title: "SDG 9: Industry, Innovation & Infrastructure",
          desc: "Combines real-time state animations, cross-platform audio pipelines, and mobile health technology.",
          img: "https://www.logos.aiesec.org/_next/image?url=https%3A%2F%2Faiesec-logos.s3.eu-west-1.amazonaws.com%2FTGG_Icon_Color_09.png&w=640&q=75"
        }
      ]
    }
  },
  {
    title: "RTI Tracker Internal Tool",
    org: "Lanka Data Foundation",
    date: "Mar 2026 – May 2026",
    category: "tools",
    icon: "status-tracker",
    color: "#8bcfc4ff",
    desc: "Contributed to a full-stack internal governance tool for managing Right to Information requests. Developed a reusable template manager with drag-and-drop recipient variables, document formatting and Markdown-to-PDF generation, frontend integrations, and Playwright-based end-to-end testing.",
    tags: ["React", "Python", "TypeScript", "TanStack Query", "Playwright"],
    links: [
      {
        label: "View Repository ↗",
        url: "https://github.com/LDFLK/RTI-Tracker/"
      }
    ],
    detail: {
      problem: "Lanka Data Foundation relies on Right to Information (RTI) requests to obtain government data used to inform citizens about governance. Managing request generation, approvals, incoming information, re-requests, appeals, and acknowledgements requires a structured workflow for the Governance and Policy team. The RTI Tracker supports this process through a React-based interface and a data ingestion and read architecture.",
      approach: [
        {
          heading: "Template Manager System",
          body: "Developed a template management system that allows the Policy Team to configure reusable RTI request templates through a word-editor-like interface. Implemented drag-and-drop variable placeholders for recipient details so that similar requests can be prepared for multiple government bodies using reusable templates."
        },
        {
          heading: "Document Formatting & PDF Generation",
          body: "Integrated document-formatting tools and a Markdown-to-PDF generation system to support the preparation of structured RTI request documents."
        },
        {
          heading: "RTI Status Management APIs",
          body: "Developed backend APIs for managing RTI request statuses, contributing to the tracking of requests throughout the administrative workflow."
        },
        {
          heading: "Frontend & Backend Integration",
          body: "Contributed to frontend wireups and full-stack integrations."
        },
        {
          heading: "End-to-End Testing",
          body: "Introduced Playwright-based end-to-end testing workflows for frontend modules, gaining practical experience with API mocking, testing strategies, and validating integrated application workflows."
        },
      ],
      highlights: [
        "Built a reusable RTI template manager with configurable document structures and drag-and-drop recipient variables",
        "Integrated document formatting and Markdown-to-PDF generation",
        "Developed backend APIs for RTI request status management",
        "Contributed to frontend integrations in a React-based application",
        "Introduced Playwright end-to-end testing workflows for frontend modules",
        "Worked with authentication flows, API mocking, and full-stack integration",
        "Contributed to an internal tool supporting governance data collection and RTI request workflows"
      ],
      stack: {
        backend: ["Python", "Fast APIs"],
        frontend: ["React", "TypeScript", "Playwright", "Drag-and-Drop"]
      },
      snapshots: [
        { src: "https://drive.google.com/thumbnail?id=1neCI3hN48C_fC17j-uoB-1wVqF3baLXS&sz=w1600", alt: "RTI Template Manager" },
        { src: "https://drive.google.com/thumbnail?id=1OpQNcJx7hEExU9poUbHkAnCC8DPMCgnT&sz=w1600", alt: "RTI Template Editor Mechanism" },
        { src: "https://drive.google.com/thumbnail?id=1xf5hlfuqTv9gcFlGQzzzhbESZEGuPYzl&sz=w1600", alt: "RTI Status Manager" }
      ]
    }
  },
  {
    title: "Concurrent Ticket Management System",
    date: "Nov 2024 – Dec 2024",
    category: "tools",
    icon: "cpu",
    color: "#f0c38bff",
    desc: "Full-stack ticketing system simulating synchronised multi-threaded ticket allocation between customers and vendors, a Java CLI for bulk configuration, real-time WebSocket updates, and transaction logging for debugging concurrent operations.",
    tags: ["Java", "Spring Boot", "WebSockets", "Angular"],
    links: [{ label: "View Repository ↗", url: "https://github.com/sehansi-9/Ticketing_System" }],
    detail: {
      problem: "Real-world ticket sales requires managing concurrent, synchronized interactions between multiple vendors releasing tickets and multiple customers attempting to buy them simultaneously. The challenge was preventing race conditions, over-allocation, and deadlocks in a multi-threaded pool while streaming real-time status updates across a full-stack Java/Angular application.",
      approach: [
        {
          heading: "Multi-Threaded Synchronized Ticket Pool",
          body: "Engineered a thread-safe ticket pool buffer in Java with synchronized locks and Producer-Consumer thread coordination. Vendor threads continuously release tickets up to max pool capacity at configured rates, while Customer threads retrieve tickets at designated buying rates without causing race conditions or deadlocks."
        },
        {
          heading: "Java CLI for Bulk Setup & Configuration",
          body: "Built a standalone Java CLI tool that allows administrators to perform bulk configuration of ticket pool parameters (capacity, release rate, retrieval rate, vendor/customer counts). Saved configurations to a shared config.json file and recorded raw transaction logs to local text files for offline auditability."
        },
        {
          heading: "Spring Boot Backend & WebSockets",
          body: "Developed a Spring Boot REST & WebSocket server that loads CLI configurations, manages active simulation threads, and handles dynamic Start/Stop controls. Integrated WebSocket messaging to broadcast live transaction events directly to connected client browsers."
        },
        {
          heading: "Angular Real-Time Dashboard",
          body: "Created an interactive Angular frontend displaying dynamic ticket pool statistics, real-time activity logs streamed via WebSockets, and controls to add individual customers/vendors on-the-fly and initiate or halt active background threads."
        },
        {
          heading: "Persistent Audit & Transaction Logging",
          body: "Implemented dual-layer transaction logging across both the CLI and Spring Boot backend. Every ticket release and purchase action is saved to timestamped text files in root directories for precise debugging, concurrency verification, and monitoring."
        }
      ],
      highlights: [
        "Synchronized Producer-Consumer architecture in Java ensuring thread safety during concurrent ticket transactions",
        "Dual-component workflow: Java CLI for bulk setup & persistent JSON configuration + Spring Boot WebApp",
        "Real-time WebSocket event streaming pushing live vendor/customer actions to the Angular dashboard",
        "Dynamic simulation controls allowing on-the-fly thread initialization, individual user additions, and thread interruption",
        "Timestamped file transaction logging for auditing multi-threaded race condition safety"
      ],
      stack: {
        backend: ["Java", "Spring Boot", "WebSockets"],
        frontend: ["Angular", "TypeScript", "RxJS", "WebSockets"]
      },
      snapshots: [
        { src: "https://drive.google.com/thumbnail?id=14oQDUwd8GVYvsNAz88XyNEFpgykgZbia&sz=w1600", alt: "Angular Realtime Dashboard" },
        { src: "https://drive.google.com/thumbnail?id=1m2-X3iSMwfBjYRwsLDsA7gfIXqy_xfzN&sz=w1600", alt: "Sequence Diagram" },
        { src: "https://drive.google.com/thumbnail?id=1aUa7-ZkMyNsG0-pQRe6fZ_YUKCizB6jR&sz=w1600", alt: "Transaction Logs" }
      ]
    }
  },
  {
    title: "Automated Serverless Guestbook & PR Workflow",
    date: "Oct 2026",
    category: "tools",
    icon: "git-pull-request",
    color: "#80c9dfff",
    desc: "Built a serverless guestbook submission pipeline integrating Cloudflare Workers, Turnstile bot verification, and GitHub Actions to validate JSON changes, automatically create pull requests, and merge qualifying submissions while keeping portfolio changes under manual review.",
    tags: ["Cloudflare Workers", "GitHub Actions", "GitHub API", "JavaScript", "CI/CD"],
    links: [
      { label: "View Repository ↗", url: "https://github.com/sehansi-9/sehansi-9.github.io" }
    ],
    detail: {
      problem: "A public portfolio guestbook needs to accept visitor submissions without exposing repository credentials or allowing arbitrary changes to stored entries. The challenge was building a lightweight, database-free workflow that automates submissions while preserving existing data and keeping unrelated portfolio changes under manual review.",
      approach: [
        {
          heading: "Serverless Submission API",
          body: "Implemented a Cloudflare Worker to process guestbook submissions, validate input fields and allowed display options, enforce request-origin restrictions, and keep repository credentials in server-side secrets rather than exposing them to the browser."
        },
        {
          heading: "Bot Verification with Turnstile",
          body: "Integrated Cloudflare Turnstile server-side verification before accepting submissions, adding a bot-protection layer to the public guestbook endpoint."
        },
        {
          heading: "Automated GitHub Pull Request Creation",
          body: "Integrated the GitHub REST API to retrieve the current guestbook data, append one new entry, create a uniquely named guestbook branch, commit the updated JSON file, and open a pull request automatically."
        },
        {
          heading: "Append-Only Data Validation",
          body: "Built a GitHub Actions validation workflow that restricts guestbook pull requests to data/guestbook.json, validates the JSON structure and entry fields, and verifies that all existing entries remain unchanged while exactly one new entry is appended."
        },
        {
          heading: "Conditional Automatic Merging",
          body: "Configured a separate GitHub Actions job to automatically squash-merge qualifying guestbook pull requests after validation succeeds, while keeping ordinary portfolio pull requests outside the guestbook auto-merge flow."
        },
        {
          heading: "Frontend Integration",
          body: "Connected the portfolio guestbook interface to the Worker endpoint and verified the complete submission-to-merge workflow, including the new entry appearing on the frontend after refreshing."
        }
      ],
      highlights: [
        "End-to-end serverless submission pipeline without a dedicated database service",
        "Server-side Turnstile verification and secret-based GitHub API authentication",
        "Automated branch creation, JSON commits, and pull request creation",
        "Append-only validation designed to prevent deletion or modification of existing entries through qualifying guestbook PRs",
        "Conditional CI-driven auto-merging for guestbook submissions",
        "Separate handling of automated guestbook changes and manually reviewed portfolio updates"
      ],
      stack: {
        backend: ["Cloudflare Workers", "JavaScript", "GitHub REST API"],
        automation: ["GitHub Actions", "Git", "CI/CD"],
        security: ["Cloudflare Turnstile", "Server-side secrets"],
        frontend: ["HTML", "CSS", "JavaScript", "JSON"]
      },
      snapshots: [
        { src: "https://drive.google.com/thumbnail?id=1iV2SUV_yKL0fJMA3ZetnC4IhfM20nHXK&sz=w1600", alt: "Bot Verification with Turnstile" },
        { src: "https://drive.google.com/thumbnail?id=1vf7c3zvQguwzZFY8Yu7eVuJ-XkX5uBlF&sz=w1600", alt: "Pipeline Architecture" },
        { src: "https://drive.google.com/thumbnail?id=1PhAFcSrHzB-jzcZk6Z-XHDhOtD32T8xN&sz=w1600", alt: "Pipeline with Cloudflare" },
        { src: "https://drive.google.com/thumbnail?id=1rmUUT9gQvw6YwD8C26yyav84ZiYBZJgJ&sz=w1600", alt: "GitHub Actions" },
      ]
    }
  },
  {
    title: "Catstagram",
    date: "May 2024 – Jul 2024",
    category: "apps",
    icon: "cat",
    color: "#ec4899",
    desc: "A social platform exclusively for cat lovers, using TensorFlow's COCO-SSD image recognition model to enforce cat-only uploads, with JWT auth and a full MERN social feed.",
    tags: ["MERN", "JWT", "TensorFlow"],
    links: [{ label: "View Repository ↗", url: "https://github.com/sehansi-9/catstagram" }],
    detail: {
      problem: "Niche social communities often suffer from off-topic media posts and spam that degrade the user experience. Catstagram solves this by combining a full MERN social network with client-side AI image recognition, ensuring that only verified cat photos can be uploaded to the platform.",
      approach: [
        {
          heading: "TensorFlow COCO-SSD Content Filtering",
          body: "Integrated TensorFlow's COCO-SSD pre-trained object detection model directly into the upload workflow. Before any post is accepted, the image is analyzed client-side to verify the presence of a cat class, automatically rejecting non-feline uploads to keep the feed 100% purr-fect."
        },
        {
          heading: "Full MERN Architecture & REST API",
          body: "Architected a full-stack MERN (MongoDB, Express.js, React.js, Node.js) application. Designed RESTful API endpoints for post creation, comment threads, like toggles, user follow/unfollow relationships, and profile updates."
        },
        {
          heading: "Secure JWT Session Management",
          body: "Implemented JSON Web Token (JWT) authentication with password hashing to secure user login sessions, protect private user endpoints, and maintain stateful client sessions across page reloads."
        },
        {
          heading: "Modular Frontend & Interactive Feeds",
          body: "Built a responsive, component-based frontend using React.js and Materialize CSS. Created dynamic feeds with real-time comment threads, active like counts, user profiles, and customized social feeds for cat enthusiasts."
        }
      ],
      highlights: [
        "Client-side AI image filtering using TensorFlow.js COCO-SSD to enforce cat-only media uploads",
        "Full MERN stack implementation supporting posts, likes, comments, and follow/unfollow interactions",
        "Secure user authentication pipeline built with JWTs and encrypted password storage",
        "Modular React frontend styled with Materialize CSS for responsive cross-device usability"
      ],
      stack: {
        frontend: ["React.js", "Materialize CSS", "TensorFlow.js (COCO-SSD)"],
        backend: ["Node.js", "Express.js", "MongoDB", "JWT Auth"]
      },
      snapshots: [
        { src: "https://drive.google.com/thumbnail?id=11VeonuzeYNYX3UGlvurMOXmFw32ah_3g&sz=w1600", alt: "Catstagram Social Feed" },
        { src: "https://drive.google.com/thumbnail?id=1HLGBJz4KwS6Zs30Yiz4nExtYdTUDYrrd&sz=w1600", alt: "TensorFlow COCO-SSD Cat Detector" },
        { src: "https://drive.google.com/thumbnail?id=1yhfkrCXZx0hVn7-N2gJpZG8XYzWgt7aL&sz=w1600", alt: "User Profile View" }
      ]
    }
  },
  {
    title: "Digital Art Portfolio",
    date: "since May 2020",
    category: "art",
    icon: "palette",
    color: "#8b5cf6",
    desc: "Making illustrations using MS Powerpoint",
    tags: ["PowerPoint Art"],
    links: [{ label: "View Portfolio ↗", url: "https://www.instagram.com/sp_pptart/" }]
  }
];

const EXPERIENCE = [
  {
    title: "Software Engineer Intern · Lanka Data Foundation",
    role: "Software Engineer Intern",
    company: "Lanka Data Foundation",
    period: "May 2025 – May 2026",
    location: "Colombo, Sri Lanka",
    type: "Full-time",
    highlights: [
      "Collaborated on research-driven projects involving open data, graph databases, and AI-assisted systems, contributing to full-stack development across multiple open-source platforms.",
      "Built agentic AI workflows with LangGraph, LLM orchestration, context management, multi-model support, and natural language querying over graph data, with a deliberate focus on reducing token usage.",
      "Took part in the full development lifecycle: code reviews, documentation, dataset validation, bug investigation, performance optimisation, and open-source releases."
    ]
  }
];

const EDUCATION = [
  {
    title: "BSc (Hons) Computer Science · University of Westminster, UK",
    degree: "BSc (Hons) Computer Science",
    institution: "University of Westminster, UK",
    affiliation: "via Informatics Institute of Technology (IIT), Sri Lanka",
    period: "Sep 2023 – Sep 2027",
    sections: [
      {
        label: "Societies:",
        tags: ["IEEE Computer Society", "IEEE Robotics & Automation Society"]
      }
    ]
  },
  {
    title: "G.C.E A/L in Physical Science - Musaeus College, Colombo-07",
    degree: "G.C.E A/L in Physical Science",
    institution: "Musaeus College, Colombo-07",
    period: "Jan 2009 – Aug 2022",
    details: "Subjects - Pure & Applied Mathematics, Physics, Chemistry",
    sections: [
      {
        label: "Activities:",
        tags: ["Quiz Combine", "23rd Colombo Girl Guide", "Junior Dancing Troupe", "Orchestra (Violin)"]
      },
      {
        label: "Positions:",
        tags: [
          "Vice Treasurer, Senior Mathematics Society (2021/2022)",
          "Junior Prefect (2016)",
          "Primary Prefect (2013)",
          "Patrol Vice-Leader, 23rd Colombo Girl Scouts (2017/2018)"
        ]
      }
    ]
  }
];

const CERTIFICATIONS = [
  {
    title: "Article of the Month — May 2024",
    issuer: "IEEE Computer Society Student Branch, IIT",
    date: "Jun 2024",
    url: "https://www.linkedin.com/posts/ieee-computer-society-student-chapter-of-iit_ieeecs-iit-mediumblog-activity-7207326822491967488-ERb1?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEbEKwIBN9ML2adM_2MpvZTPPboCVmNrumM",
    badge: "Winner",
    extraLink: { label: "Read Article ↗", url: "https://medium.com/@ieeecomputersocietyiit/from-sci-fi-to-reality-how-ibms-influence-keeps-humanity-closer-to-the-future-of-space-travel-3ecd70bf43fe" }
  },
  {
    title: "Artificial Intelligence",
    issuer: "American Institute of Innovation",
    date: "Sep 2023",
    url: "https://drive.google.com/file/d/1Y-WBJjwmuETHgHMAJYQ7LRkGmN0pmZkt/view?usp=drive_link"
  },
  {
    title: "Webspire Front-End Development Workshop",
    issuer: "IEEE Computer Society Student Branch, IIT",
    date: "Feb 2024",
    url: "https://drive.google.com/file/d/1KsbptcBX5Yr7ZQpr08YTIDoPEXKO1eQw/view?usp=drive_link"
  },
  {
    title: "All Island Virtual Wesak STEM Competition 2020 (Solo)",
    issuer: "Dialog Axiata PLC",
    date: "May 2020",
    url: "https://drive.google.com/file/d/1Q1Hy3mQ39Zk23SETVqG4jO6zrCEy7sEw/view?usp=drive_link",
    badge: "Winner, Senior Category"
  },
  {
    title: "Inter-School English Essay Competition 2018",
    issuer: "National Institute of Business Management",
    date: "Sep 2018",
    url: "https://drive.google.com/file/d/1MJqAo5WaX3ZdQxC42itSfILxSwIxjVs1/view?usp=drive_link",
    badge: "3rd Place, Under-19"
  }
];

const FUN_FACTS = [
  {
    title: "Yes, I actually make art using Powerpoint",
    desc: "Started as a fun hobby, somehow it evolved into me winning 1st place in the Senior Category (Solo) at the All-Island Virtual Wesak Competition 2020 organized by Dialog Axiata PLC. Also animated the mascot of Project Resilify and designed the mascot of Lanka Data Foundation :)"
  },
  {
    title: "J-Rock keeps me going",
    desc: "Big fan of Japanese rock band BUMP OF CHICKEN (like, HUGE). Also listen to RADWIMPS, SPYAIR, ONE OK ROCK, Hitsujibungaku, [Alexandros], Spitz, Sakanaction, the pillows and many more."
  },
  {
    title: "Violinist & Traditional Dancer",
    desc: "Was a violinist in the Musaeus College Arts Day Orchestra and was a part of the school's Junior Traditional Kandyan Dancing troupe for zonal (winners-2016) and national level dancing competitions."
  },
  {
    title: "Self studying Japanese",
    desc: "Want to get hit by that Nihongo jouzu desu ne at least once in my life, kidding, actually wanted to understand the lyrics of my beloved J-Rock songs",
  }
];

if (typeof window !== 'undefined') {
  window.FUN_FACTS = FUN_FACTS;
}

const EVENTS = [
  {
    src: "https://drive.google.com/thumbnail?id=1pjWqsPbdQvAJTqNYpjElDKO7nIdAw6n3&sz=w1600",
    alt: "SWE intern @ LDF",
    title: "Software Engineer Intern at Lanka Data Foundation - 2025/2026",
    desc: "Contributed to the development of open source software for open government initiative"
  },
  {
    src: "https://drive.google.com/thumbnail?id=1dp9tJGmiwiALf15FCZO3k2DSHB3jt5SP&sz=w1600",
    alt: "WSO2Con Asia 2025",
    title: "WSO2Con Asia - Jul 2025",
    desc: "Got invited to participate at the 3-day tech conference organised by WSO2 in Colombo"
  },
  {
    src: "https://drive.google.com/thumbnail?id=1-M0pcItq2CBYqNwfvCmBfa0aXsH53y_2&sz=w1600",
    alt: "Cutting Edge - Jun 2025",
    title: "Cutting Edge - Jun 2025",
    desc: "Project 'Resilify' was selected to be presented at the annual tech exhibition organised by Informatics Institute of Technology"
  },
  {
    src: "https://drive.google.com/thumbnail?id=1wwaur8CALVNEtM6_XY0_mTYAbeaZI4go&sz=w1600",
    alt: "SLIIT Codefest - DevQuest Hackathon",
    title: "DevQuest - 2024",
    desc: "Participated in the 9 hour online DevQuest Hackathon in SLIIT Codefest"
  },
  {
    src: "https://drive.google.com/thumbnail?id=1FjadNaYhuhC7p-iGoWdztajwwKn3NZJ_&sz=w1600",
    alt: "Cutting Edge 2024 Logistics Team",
    title: "Cutting Edge - Jul 2024",
    desc: "Served as part of the logistics committee for the annual tech exhibition organised by the Informatics Institute of Technology"
  },
  {
    src: "https://drive.google.com/thumbnail?id=1A0urTr7s8QI4nuRRq0RLPqAGEX_Llh0T&sz=w1600",
    alt: "Build with AI Event GDG",
    title: "Build with AI - May 2024",
    desc: 'Selected from an applicant pool of <a href="https://drive.google.com/file/d/1bbPC3qbtgloC-k9-d6KlubdIgMMxkYt5/view?usp=drive_link" target="_blank" rel="noopener"><u>800</u></a> for the Google Developer Groups Sri Lanka Event'
  },
  {
    src: "https://drive.google.com/thumbnail?id=1QUD_XOGsYKmQbWSSJbi84iIRFljusGx3&sz=w1600",
    alt: "Duothon - 2024",
    title: "Duothon - May 2024",
    desc: "Selected for the finals of the inter-university hackathon organised by IEEE CS Chapter of NSBM Green University"
  },
  {
    src: "https://drive.google.com/thumbnail?id=1mo6q5TOROHZHFpzIR0VWVPTiYabSVEEz&sz=w1600",
    alt: "RobotNexus Workshop Series - Apr 2024",
    title: "RobotNexus - Apr 2024",
    desc: "Robotics Workshop organized by the IEEE Robotics and Automation IIT Chapter"
  },
  {
    src: "https://drive.google.com/thumbnail?id=1uxMgxmZr8A7QpTpDBZGDZbEBQ5dzUZ7I&sz=w1600",
    alt: "Awards Day - AII",
    title: "Awards Day at AII Campus - Sep 2023",
    desc: "Successfully completed Introduction to Artificial Intelligence and Machine Learning Course at American Institution of Innovation (first batch)"
  },
  {
    src: "https://drive.google.com/thumbnail?id=18vkFag0sUy2wG0S62XmpN0tNlQLYSCWs&sz=w1600",
    alt: "Senior Science Society",
    title: "Senior Science Society Committee - 2021/2022",
    desc: 'Served as Vice Treasurer of the Senior Mathematics Branch of the Senior Science Society at Musaeus College · Organising committee and part of the judge panel for <a href="https://www.instagram.com/project_insurgence/" target="_blank" rel="noopener"><u>Insurgence \'21</u></a>'
  },
  {
    src: "https://drive.google.com/thumbnail?id=1dvYO6tyt7mO8Lsv114w3zjJIObe71mSn&sz=w1600",
    alt: "Quiz Competitions - Brainstorm",
    title: "Quiz Competitions - Brainstorm (2017 & 2019)",
    desc: "Emerged champions at 2017 Junior Category and 2nd Runner up at 2019 Senior Category at Brainstorm, the annual Table Quiz Competition organized by the Quiz Combine of Musaeus College"
  },
  {
    src: "https://drive.google.com/thumbnail?id=1RAnSWpPw82dY9Sg3bdoKXCaX9TN8wbjg&sz=w1600",
    alt: "Rathnapura Camp - 2018",
    title: "Rathnapura Camp - 2018",
    desc: "3 day camp and hike at Rathnapura organised by the 23rd Colombo Girl Guides",
  }
];

const BLOG = {
  tech: [
    {
      url: "https://medium.com/@sehansi/openginxplore-inside-the-journey-of-building-a-time-aware-map-of-sri-lankan-government-7972bf3c44c6",
      img: "https://miro.medium.com/v2/resize:fit:1200/1*kYRDmonDLdDe0x2hM8Py9w.png",
      date: "Feb 2026",
      meta: "Feb 2026 · 5 min read",
      title: "OpenGINXplore: Inside the Journey of Building a Time-Aware Map of Sri Lankan Government",
      desc: "On the design decisions behind visualising a government structure that keeps changing; timelines, 3D networks, and tracing entity histories across time."
    },
    {
      url: "https://medium.com/@ieeecomputersocietyiit/from-sci-fi-to-reality-how-ibms-influence-keeps-humanity-closer-to-the-future-of-space-travel-3ecd70bf43fe",
      img: "https://miro.medium.com/v2/resize:fit:975/1*SED2hZEJbBY1n60cyOYvUQ.png",
      date: "May 2024",
      meta: "May 2024 · 3 min read · IEEE Computer Society SBC of IIT",
      title: "From Sci-Fi to Reality: How IBM's Influence Keeps Humanity Closer to the Future of Space Travel",
      desc: "A look at IBM's quieter role in space exploration; from Apollo-era computing to CIMON, its AI companion aboard the ISS, and edge computing in orbit."
    }
  ],
  life: [
    {
      url: "https://medium.com/@sehansi/identifying-the-strawman-the-lifebuoy-of-media-illiteracy-f13a12c2262e?sharedUserId=sehansi",
      img: "https://cdn-images-1.medium.com/max/1024/0*eULl79mXf1qYDbBR",
      date: "Nov 2026",
      meta: "Nov 2026 · 3 min read",
      title: "Identifying the Strawman: The Lifebuoy of Media Illiteracy",
      desc: "How the strawman fallacy shapes modern discourse, swaying public opinion in online spaces, and why spotting it is essential for digital media literacy."
    },
    {
      url: "https://medium.com/@sehansi/the-nepal-i-remember-a-journey-from-ten-years-ago-feae653bcd89?sharedUserId=sehansi",
      img: "https://miro.medium.com/v2/resize:fit:1100/format:webp/1*DubyHiPRI4n6Fgz0fgebEg.png",
      date: "Nov 2026",
      meta: "Nov 2026 · 12 min read",
      title: "The Nepal I Remember: A Journey from Ten Years Ago",
      desc: "Memories and reflections from a first trip outside Sri Lanka in 2016"
    },
    {
      url: "https://medium.com/@sehansi/exiting-the-singularity-of-samsara-d20ae5000c83",
      img: "https://miro.medium.com/v2/resize:fit:1100/format:webp/0*e8jArH-FvaPpOBcW",
      date: "September 2026",
      meta: "September 2026 · 6 min read",
      title: "Exiting the Singularity of ‘Samsara’: A Conceptual Mathematical Mapping of Theravada Buddhist Metaphysics",
      desc: "A thought experiment connecting Buddhist cosmology, infinity, information theory, and the mathematics of escape."
    }
  ]
};

const WATCHED = {
  scifi: [
    {
      img: "https://m.media-amazon.com/images/M/MV5BMDdkYWZiZWYtMzA0Yi00NzNlLThkODktY2Q3N2NjN2ExZmMwXkEyXkFqcGc@._V1_.jpg",
      year: "2024",
      type: "TV Series",
      title: "3 Body Problem",
      category: "Sci-Fi / Mystery"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BMTExMzU0ODcxNDheQTJeQWpwZ15BbWU4MDE1OTI4MzAy._V1_FMjpg_UX1000_.jpg",
      year: "2016",
      type: "Film",
      title: "Arrival",
      category: "Sci-Fi / Mystery"
    },
    {
      img: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
      year: "2014",
      type: "Film",
      title: "Interstellar",
      category: "Sci-Fi / Adventure"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BYjZmNWFjMjUtM2FmZC00NjgzLTg0MDctZDczMjBhZGZlZTU3XkEyXkFqcGc@._V1_.jpg",
      year: "2015",
      type: "Film",
      title: "The Martian",
      category: "Sci-Fi / Survival"
    },
    {
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReqAbvtofPA9Lks4-SMgTIzURBLW_VDl-7ggTznUvJ6ncZEiREVdvdVetO&s=10",
      year: "2020",
      type: "Japanese Drama",
      title: "Alice in Borderland",
      category: "Sci-Fi / Survival"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BMjUyNTA3MTAyM15BMl5BanBnXkFtZTgwOTEyMTkyMjE@._V1_FMjpg_UX1000_.jpg",
      year: "2014",
      type: "Film",
      title: "The Maze Runner",
      category: "Sci-Fi / Dystopian"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BOWY0YzViYzgtMzM5YS00YzI1LTk5MTQtZjdiZjUyZjQ5ZGMwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      year: "2022",
      type: "Film",
      title: "Moonfall",
      category: "Sci-Fi / Disaster"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BZDZiNDdhY2UtNDU2Zi00OTIwLTg3MDItZjNkNmM1ZDFiNTNiXkEyXkFqcGc@._V1_.jpg",
      year: "2009",
      type: "Film",
      title: "Knowing",
      category: "Sci-Fi / Mystery"
    },
    {
      img: "https://upload.wikimedia.org/wikipedia/en/4/42/HungerGamesPoster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
      year: "2012",
      type: "Film",
      title: "The Hunger Games",
      category: "Sci-Fi / Dystopian"
    }
  ],

  psychological: [
    {
      img: "https://upload.wikimedia.org/wikipedia/en/2/2a/Perfectblueposter.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
      year: "1997",
      type: "Anime Film",
      title: "Perfect Blue",
      category: "Psycho / Thriller"
    },
    {
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvlyrKszsCFXYLey8Lql2c2Zi3P8d_PqnY_rpwDND5Rwsnq5NXYkKKE_3T&s=10",
      year: "2004",
      type: "Anime Series",
      title: "Paranoia Agent",
      category: "Psycho / Mystery"
    },
    {
      img: "https://m.media-amazon.com/images/S/pv-target-images/16eb4a75eab8caefc8759ae5f546f1550f56eb7886d3d0089beb557340aefe54.jpg",
      year: "2006",
      type: "Film",
      title: "Like Minds",
      category: "Psycho / Mystery"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BZjZkNGQ2NDAtZjVkNC00ZTU3LWJkZDctNjU1OWEyNjZiMmFhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      year: "2019",
      type: "K-Drama",
      title: "Strangers from Hell",
      category: "Psycho / Thriller"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BOGZmNjNiY2MtNWE0YS00Y2MxLWJlNzEtMjIyMzZjODE5NGMwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      year: "2014",
      type: "Anime Series",
      title: "Terror in Resonance",
      category: "Psycho / Thriller"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BOTdlMmFkYTgtOTU5NC00ZGNjLTg1MjMtOWEzMjBjZDk0MDM3XkEyXkFqcGc@._V1_.jpg",
      year: "2018",
      type: "Film",
      title: "Level 16",
      category: "Psycho / Thriller"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BYmY0YzZiY2QtMjcxYi00MzkwLWFiMGEtMDBiMDdjNTVkMjM2XkEyXkFqcGc@._V1_.jpg",
      year: "2003",
      type: "Japanese Film",
      title: "Blue Light",
      category: "Psycho / Crime"
    },
    {
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5c3dOTyPRyNl8BOK7DPk9Cg3CQwmXVLlIYXAHdx3dxQE9D01NRgJKji8&s=10",
      year: "2019",
      type: "Film",
      title: "Parasite",
      category: "Psycho / Social"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BOGQ5NDNjOTktMGE1MS00OGIyLTk2ZTEtYWUwNDg2ODAxZTNjXkEyXkFqcGc@._V1_.jpg",
      year: "2024",
      type: "Film",
      title: "The Substance",
      category: "Psycho / Horror"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BYmZjYjAxMDEtOTE2My00MmM5LTkyYjctOWRjMjgyM2JhMDI0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      year: "2022",
      type: "Film",
      title: "Fall",
      category: "Psycho / Survival"
    }
  ],
  tech: [
    {
      img: "https://m.media-amazon.com/images/M/MV5BMjlkNTE5ZTUtNGEwNy00MGVhLThmZjMtZjU1NDE5Zjk1NDZkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      year: "2010",
      type: "Film",
      title: "The Social Network",
      category: "Tech / Drama"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BMjhhYmZjZjgtOTc3Mi00ZmY3LWI3MTUtYzcyOGMxYWFmN2YyXkEyXkFqcGc@._V1_.jpg",
      year: "2014",
      type: "TV Series",
      title: "Silicon Valley",
      category: "Tech / Comedy"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BYjkzZDRiNjgtNDIyNy00NTIxLWE2NTMtMTU4YmU4Mzk1OGU3XkEyXkFqcGc@._V1_.jpg",
      year: "2022",
      type: "Chinese Drama",
      title: "Lighter & Princess",
      category: "Tech / Romance"
    },
  ],
  science: [
    {
      img: "https://m.media-amazon.com/images/M/MV5BYzJkOWMwY2QtZDQ3YS00YzA4LWFjZDYtMWMwYzA4YTU3ODUyXkEyXkFqcGc@._V1_.jpg",
      year: "2019",
      type: "Historical Drama",
      title: "Chernobyl",
      category: "Science / History"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BOTg1NGFkYWQtNDg4Mi00ODYzLWI2MGEtZDc3N2RhZjQ1YjMzXkEyXkFqcGc@._V1_.jpg",
      year: "2014",
      type: "Biographical Film",
      title: "The Theory of Everything",
      category: "Science / Biography"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BNjRmMThlN2EtYTM0Ni00MjBjLWFmZmMtOGYxZWI1MzUzNzJhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      year: "2024",
      type: "Anime Series",
      title: "Orb: On the Movements of the Earth",
      category: "Science / History"
    }
  ],
  mystery: [
    {
      img: "https://gbaike-image.cdn.bcebos.com/43a7d933c895d143c82c526f70f082025aaf0727/43a7d933c895d143c82c526f70f082025aaf0727_3_4?x-bce-process=image/format,f_auto",
      year: "2008",
      type: "Japanese Movie",
      title: "Suspect X",
      category: "Mystery"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BZDRmZWYwNmItZDkxNy00Nzk5LWE2MmQtZWM2MDI1MzM3YjgzXkEyXkFqcGc@._V1_.jpg",
      year: "2016",
      type: "Japanese Drama",
      title: "Criminologist Himura and Mystery Writer Arisugawa",
      category: "Mystery"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BYTgyZDhmMTEtZDFhNi00MTc4LTg3NjUtYWJlNGE5Mzk2NzMxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      year: "2006",
      type: "Anime",
      title: "Death Note",
      category: "Mystery"
    }
  ],

  sliceOfLife: [
    {
      img: "https://m.media-amazon.com/images/M/MV5BMTU4NDg0MzkzNV5BMl5BanBnXkFtZTgwODA3Mzc1MDE@._V1_.jpg",
      year: "2013",
      type: "Anime Film: Studio Ghibli",
      title: "The Wind Rises",
      category: "Historical"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BOWFhN2EyYTItZjVjMi00MzNiLWFkZTItODcwMzFhMjBmZmIzXkEyXkFqcGc@._V1_.jpg",
      year: "1995",
      type: "Anime Film: Studio Ghibli",
      title: "Whisper of the Heart",
      category: "Romance"
    },
    {
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuEWutt3JS7U4ygLGLvs-K2S_gvvRmTOhCgpY-aUFhwCglsqIPEy0YR2Q&s=10",
      year: "1988",
      type: "Anime Film: Studio Ghibli",
      title: "Grave of the Fireflies",
      category: "Historical"
    },
    {
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSpDCCOfYzrFVxUTNzeRAoSGEwURWrvxH1LJYFgSERchMiCZlihNAsSP8&s=10",
      year: "2004",
      type: "Anime Film: Studio Ghibli",
      title: "Howl's Moving Castle",
      category: "Fantasy"
    },
    {
      img: "https://images.justwatch.com/poster/173574304/s718/haikyu.jpg",
      year: "2014",
      type: "Anime Series",
      title: "Haikyuu!!",
      category: "Coming-of-age"
    },
    {
      img: "https://cdng.europosters.eu/pod_public/1300/324147.jpg",
      year: "2016",
      type: "Anime Film",
      title: "Your Name",
      category: "Fantasy"
    },
    {
      img: "https://static.wikia.nocookie.net/makotoshinkai/images/7/7c/Suzume_no_Tojimari_2nd_poster.jpg/revision/latest?cb=20220408234725",
      year: "2022",
      type: "Anime Film",
      title: "Suzume",
      category: "Adventure"
    },

  ],

  music: [
    {
      img: "https://m.media-amazon.com/images/I/91Fdn--vgML._AC_UF894,1000_QL80_.jpg",
      year: "2014",
      type: "Tour Documentary",
      title: "BUMP OF CHICKEN WILLPOLIS 2014",
      category: "Music & Live"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BYmJlMzYzOTQtZTA1NC00MjgyLTlmNTMtYzI0YjFkNjUzMDA4XkEyXkFqcGc@._V1_.jpg",
      year: "2010",
      type: "Coming-of-age Drama",
      title: "BECK: Mongolian Chop Squad",
      category: "Music & Live"
    },
    {
      img: "https://m.media-amazon.com/images/M/MV5BYjBmOGJjZmEtMDIxYy00NTFiLThiMTgtZGNlN2QxZjQ4ZGQyXkEyXkFqcGc@._V1_.jpg",
      year: "2025",
      type: "Japanese Drama",
      title: "Glass Heart",
      category: "Music & Live"
    }
  ],
};

