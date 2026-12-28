export const projects = [
  {
    id: "01",
    name: "Document Intelligence",
    code: "DOC/AI",
    type: "AI",
    stack: [
      "React",
      "Node.js",
      "TypeScript",
      "MongoDB",
      "OCR",
      "Gemini",
      "Claude"
    ],
    desc: "An intelligent workspace that turns unstructured documents into useful information.",
    details: [
      "Upload PDF, image and text files with OCR extraction.",
      "AI summarization, classification and entity extraction.",
      "Background processing, search, tags and dashboard analytics.",
      "JWT authentication and REST APIs."
    ],
    color: "#a78bfa",
    repo: "https://github.com/sriniketan1705/ai-document-processor",
    live: ""
  },
  {
    id: "02",
    name: "Inventory & Order Management",
    code: "STOCK/AI",
    type: "Full Stack",
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "AI APIs"
    ],
    desc: "A connected inventory system for products, suppliers, customers and sales.",
    details: [
      "Automatic stock updates and order processing.",
      "Supplier and customer management.",
      "AI-assisted inventory insights.",
      "Responsive management dashboard."
    ],
    color: "#5eead4",
    repo: "https://github.com/sriniketan1705/velozity-inventory-management",
    live: "https://velozity-inventory-management-lovat.vercel.app"
  },
  {
    id: "03",
    name: "Network Intrusion Detection",
    code: "NET/GUARD",
    type: "Machine Learning",
    stack: [
      "Python",
      "Flask",
      "Scikit-learn",
      "Pandas"
    ],
    desc: "Machine learning that identifies potentially malicious network traffic.",
    details: [
      "Random Forest classifier trained on NSL-KDD data.",
      "Data cleaning and label encoding.",
      "CSV prediction, confidence scoring and dashboard."
    ],
    color: "#60a5fa",
    repo: "https://github.com/sriniketan1705/FINAL-NIDS",
    live: ""
  },
  {
    id: "04",
    name: "Lumen Studio",
    code: "LUMEN.",
    type: "Frontend",
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "UI/UX"
    ],
    desc: "A creative frontend experience exploring modern visual design.",
    details: [
      "Responsive layout and typography.",
      "Clear visual hierarchy and engaging user experience.",
      "Built with standard browser technologies."
    ],
    color: "#fb923c",
    repo: "https://github.com/sriniketan1705/lumen-studio",
    live: ""
  },
  {
    id: "05",
    name: "Feedback & Bug Reporting",
    code: "BUG/FLOW",
    type: "AI",
    stack: [
      "React",
      "Redux",
      "Node.js",
      "MongoDB",
      "Socket.IO",
      "AI APIs"
    ],
    desc: "A real-time platform that takes feedback from submission to resolution.",
    details: [
      "Embeddable feedback widget with screenshot capture.",
      "Issue tracking, team assignments and feature voting.",
      "Real-time notifications with Socket.IO.",
      "AI classification, summaries and duplicate detection."
    ],
    color: "#f472b6",
    repo: "https://github.com/sriniketan1705/feedback-bug-platform",
    live: ""
  }
];

export const skills = {
  Frontend: [
    "React.js",
    "Redux",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "HTML5",
    "CSS3",
    "Responsive Design"
  ],

  Backend: [
    "Node.js",
    "Express.js",
    "REST APIs",
    "JWT Authentication",
    "API Integration",
    "Error Handling"
  ],

  Database: [
    "MongoDB",
    "MySQL",
    "SQL Queries",
    "Schema Design",
    "CRUD Operations"
  ],

  Intelligence: [
    "Gemini API",
    "Claude API",
    "LLM Integration",
    "OCR",
    "Python"
  ],

  Tools: [
    "Git",
    "GitHub",
    "VS Code",
    "JIRA",
    "Cursor",
    "GitHub Copilot",
    "Vercel",
    "Render"
  ]
};

export const skillDescriptions = {
  "React.js":
    "Building reusable components, interactive interfaces and modern web applications.",

  "Redux":
    "Managing predictable application state across complex React interfaces.",

  "Next.js":
    "Developing full-stack React applications with server rendering and routing.",

  "JavaScript":
    "Creating dynamic and interactive web applications.",

  "TypeScript":
    "Building maintainable applications with type-safe JavaScript.",

  "HTML5":
    "Creating semantic and accessible web page structures.",

  "CSS3":
    "Designing responsive layouts, transitions and animations.",

  "Responsive Design":
    "Creating interfaces that adapt across mobile, tablet and desktop screens.",

  "Node.js":
    "Building server-side applications and scalable backend services.",

  "Express.js":
    "Developing RESTful APIs and backend applications.",

  "REST APIs":
    "Connecting frontend applications with backend services through structured APIs.",

  "JWT Authentication":
    "Implementing token-based authentication for protected application resources.",

  "API Integration":
    "Connecting external services and APIs with web applications.",

  "Error Handling":
    "Managing failures and providing reliable application responses.",

  "MongoDB":
    "Working with document-based databases for modern applications.",

  "MySQL":
    "Managing relational databases and structured application data.",

  "SQL Queries":
    "Retrieving and manipulating relational database records.",

  "Schema Design":
    "Designing organized and maintainable database structures.",

  "CRUD Operations":
    "Implementing create, read, update and delete functionality.",

  "Gemini API":
    "Integrating Google's generative AI models into intelligent applications.",

  "Claude API":
    "Integrating Anthropic's language models into AI-powered workflows.",

  "LLM Integration":
    "Connecting large language models with practical software applications.",

  "OCR":
    "Extracting machine-readable text from images and scanned documents.",

  "Python":
    "Developing applications, automation and data-processing solutions.",

  "Git":
    "Managing source code versions and development workflows.",

  "GitHub":
    "Hosting repositories and collaborating on software projects.",

  "VS Code":
    "Developing, debugging and maintaining applications.",

  "JIRA":
    "Tracking development tasks, issues and project workflows.",

  "Cursor":
    "Using AI-assisted development tools to improve coding productivity.",

  "GitHub Copilot":
    "Using AI-assisted coding suggestions during software development.",

  "Vercel":
    "Deploying and hosting frontend and full-stack web applications.",

  "Render":
    "Deploying backend services and web applications."
};

export function getSkillDescription(skill) {
  return (
    skillDescriptions[skill] ||
    `Using ${skill} as part of my technical toolkit to build software applications.`
  );
}

export const github =
  "https://github.com/sriniketan1705";

export const email =
  "sriniketanuk@gmail.com";