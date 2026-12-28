import React, {
  useState,
  useEffect,
  useRef
} from "react";

import {
  projects,
  skills,
  getSkillDescription,
  github,
  email
} from "./data";

import Contact from "./Contact";
import { About, Experience, Education, Certifications } from "./ProfileSections";


// ========================================
// AI ASSISTANT RESPONSES
// ========================================

function getAssistantReply(question) {
  const text = question.toLowerCase();

  if (/^(hi|hey|hello)\b/.test(text)) {
    return "Hey! 👋 I'm the portfolio assistant. You can ask me about projects, skills, experience or contact details.";
  }

  if (
    text.includes("contact") ||
    text.includes("email") ||
    text.includes("hire")
  ) {
    return `You can contact me at ${email}. You can also explore my GitHub projects at ${github}.`;
  }

  if (
    text.includes("github") ||
    text.includes("repository")
  ) {
    return `Here is my GitHub profile: ${github}. Each project also has a View Code button.`;
  }

  const matchedProject = projects.find((project) =>
    project.name
      .toLowerCase()
      .split(/\s+/)
      .some(
        (word) =>
          word.length > 3 &&
          text.includes(word)
      )
  );

  if (matchedProject) {
    return (
      `${matchedProject.name}: ` +
      `${matchedProject.desc} ` +
      `It uses ${matchedProject.stack.join(", ")}. ` +
      `Features include ${matchedProject.details.join(" ")}`
    );
  }

  if (
    text.includes("project") ||
    text.includes("built") ||
    text.includes("work")
  ) {
    return (
      "My portfolio includes " +
      projects.map((project) => project.name).join(", ") +
      ". Which project would you like to explore?"
    );
  }

  if (
    text.includes("skill") ||
    text.includes("technology") ||
    text.includes("stack")
  ) {
    return (
      "My toolkit includes React, JavaScript, TypeScript, Node.js, Express, MongoDB, MySQL, Python, AI APIs, Git, GitHub, Vercel and more. You can click any skill in the Toolkit section to explore it."
    );
  }

  if (
    text.includes("experience") ||
    text.includes("about")
  ) {
    return (
      "I'm a developer interested in full-stack development, intelligent applications and practical software solutions. My work covers frontend interfaces, backend APIs, databases and AI integrations."
    );
  }

  if (
    text.includes("ai") ||
    text.includes("machine learning")
  ) {
    return (
      "My AI-related projects include Document Intelligence, Network Intrusion Detection and Feedback & Bug Reporting. I also work with OCR, Gemini API, Claude API and LLM integration."
    );
  }

  if (
    text.includes("resume") ||
    text.includes("cv")
  ) {
    return `You can explore my projects and technical skills here, or contact me at ${email} for further information.`;
  }

  return (
    "I can help you explore my portfolio. Try asking about my projects, skills, AI experience, GitHub or contact details!"
  );
}


// ========================================
// SKILL ICONS
// ========================================

const skillIcons = {
  "React.js": "⚛",
  Redux: "◈",
  "Next.js": "▲",
  JavaScript: "JS",
  TypeScript: "TS",
  HTML5: "5",
  CSS3: "#",
  "Responsive Design": "▣",

  "Node.js": "⬡",
  "Express.js": "EX",
  "REST APIs": "{}",
  "JWT Authentication": "🔐",
  "API Integration": "↔",
  "Error Handling": "!",

  MongoDB: "◉",
  MySQL: "DB",
  "SQL Queries": "SQL",
  "Schema Design": "◇",
  "CRUD Operations": "+",

  "Gemini API": "✦",
  "Claude API": "✳",
  "LLM Integration": "AI",
  OCR: "⌕",
  Python: "Py",

  Git: "◇",
  GitHub: "⌘",
  "VS Code": "⌁",
  JIRA: "J",
  Cursor: "↗",
  "GitHub Copilot": "✧",
  Vercel: "▲",
  Render: "R"
};


// ========================================
// MAIN APP
// ========================================

export default function App() {

  const [activePopup, setActivePopup] =
    useState(null);

  const [chatOpen, setChatOpen] =
    useState(false);

  const [showWelcome, setShowWelcome] =
    useState(false);

  const [input, setInput] =
    useState("");

  const [messages, setMessages] =
    useState([
      {
        role: "assistant",
        text: "Hey! 👋 I'm your portfolio assistant. Ask me anything about my projects, skills or experience."
      }
    ]);

  const [reply, setReply] =
    useState("");

  const [typedText, setTypedText] =
    useState("");

  const [typing, setTyping] =
    useState(false);

  const chatBodyRef = useRef(null);
  const chatInputRef = useRef(null);
  const closeButtonRef = useRef(null);

  const previousFocus = useRef(null);


  // ======================================
  // WEBSITE OPENING ANIMATION
  // ======================================

  useEffect(() => {

    const showTimer = setTimeout(() => {
      setShowWelcome(true);
    }, 1500);

    const hideTimer = setTimeout(() => {
      setShowWelcome(false);
    }, 9000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };

  }, []);


  // ======================================
  // AI REALISTIC TYPING EFFECT
  // ======================================

  useEffect(() => {

    if (!typing || !reply) return;

    let index = 0;
    let typingInterval;

    const loadingTimer = setTimeout(() => {

      typingInterval = setInterval(() => {

        index++;

        setTypedText(
          reply.slice(0, index)
        );

        if (index >= reply.length) {

          clearInterval(typingInterval);

          setMessages((previous) => [
            ...previous,
            {
              role: "assistant",
              text: reply
            }
          ]);

          setTypedText("");
          setReply("");
          setTyping(false);
        }

      }, 22);

    }, 750);

    return () => {
      clearTimeout(loadingTimer);
      clearInterval(typingInterval);
    };

  }, [typing, reply]);


  // ======================================
  // CHAT AUTO SCROLL
  // ======================================

  useEffect(() => {

    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop =
        chatBodyRef.current.scrollHeight;
    }

  }, [messages, typedText, typing]);


  // ======================================
  // CHAT INPUT FOCUS
  // ======================================

  useEffect(() => {

    if (chatOpen) {
      chatInputRef.current?.focus();
    }

  }, [chatOpen]);


  // ======================================
  // POPUP ESCAPE + FOCUS
  // ======================================

  useEffect(() => {

    if (!activePopup) return;

    previousFocus.current =
      document.activeElement;

    closeButtonRef.current?.focus();

    const oldOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleEscape(event) {
      if (event.key === "Escape") {
        setActivePopup(null);
      }
    }

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {

      document.body.style.overflow =
        oldOverflow;

      window.removeEventListener(
        "keydown",
        handleEscape
      );

      previousFocus.current?.focus();
    };

  }, [activePopup]);


  // ======================================
  // FUNCTIONS
  // ======================================

  function openProject(project) {
    setActivePopup({
      type: "project",
      data: project
    });
  }

  function openSkill(skill, category) {
    setActivePopup({
      type: "skill",
      data: {
        name: skill,
        category
      }
    });
  }

  function closePopup() {
    setActivePopup(null);
  }

  function toggleChat() {
    setChatOpen((previous) => !previous);
    setShowWelcome(false);
  }

  function sendMessage(event, suggestedQuestion = "") {

    event?.preventDefault();

    const question = (suggestedQuestion || input).trim();

    if (!question || typing) return;

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text: question
      }
    ]);

    setInput("");
    setTypedText("");

    setReply(
      getAssistantReply(question)
    );

    setTyping(true);
  }

  function handleCardKeyboard(event, project) {
    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      openProject(project);
    }
  }


  // ======================================
  // WEBSITE UI
  // ======================================

  return (
    <div className="nk-app">

      <style>{portfolioStyles}</style>


      {/* =================================
          NAVBAR
      ================================= */}

      <header className="nk-header">

        <a href="#home" className="nk-logo">
          SN<span>.</span>
        </a>

        <nav className="nk-nav">

          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>

        </nav>

        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="nk-nav-github"
        >
          GitHub ↗
        </a>

      </header>


      <main className="nk-container">


        {/* ================================
            HERO SECTION
        ================================ */}

        <section
          className="nk-hero"
          id="home"
        >

          <div className="nk-hero-content">

            <div className="nk-availability">
              <span />
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <p className="nk-hero-label">
              FULL STACK DEVELOPER
              <span> / </span>
              AI ENTHUSIAST
            </p>

            <h1>
              Building things
              <br />
              that <em>matter.</em>
            </h1>

            <p className="nk-hero-description">
              I design and build intelligent,
              scalable and meaningful digital
              experiences. From interactive
              interfaces to powerful backend
              systems and AI-powered applications.
            </p>

            <div className="nk-hero-buttons">

              <a
                href="#projects"
                className="nk-primary-button"
              >
                Explore my work
                <span>↗</span>
              </a>

              <a
                href="#contact"
                className="nk-secondary-button"
              >
                Let's talk
                <span>→</span>
              </a>

            </div>

          </div>


          <div className="nk-hero-visual">

            <div className="nk-orbit nk-orbit-one" />
            <div className="nk-orbit nk-orbit-two" />
            <div className="nk-orbit nk-orbit-three" />

            <div className="nk-visual-center">
              <span>✳</span>
            </div>

            <div className="nk-floating-tag nk-tag-one">
              <span>⚛</span>
              React
            </div>

            <div className="nk-floating-tag nk-tag-two">
              <span>✦</span>
              AI
            </div>

            <div className="nk-floating-tag nk-tag-three">
              <span>⬡</span>
              Node.js
            </div>

            <div className="nk-floating-tag nk-tag-four">
              <span>Py</span>
              Python
            </div>

          </div>

        </section>


        {/* ================================
            INTRO STRIP
        ================================ */}

        <section className="nk-intro-strip">

          <div>
            <span>01</span>
            <strong>Full Stack Development</strong>
          </div>

          <div>
            <span>02</span>
            <strong>AI Integration</strong>
          </div>

          <div>
            <span>03</span>
            <strong>Interactive Experiences</strong>
          </div>

        </section>


        {/* ================================
            PROJECTS
        ================================ */}

        <About />

        <section
          id="projects"
          className="nk-section"
        >

          <div className="nk-section-heading">

            <div>

              <p className="nk-section-number">
                02 / SELECTED WORK
              </p>

              <h2>
                Things I've built<span>.</span>
              </h2>

            </div>

            <p>
              A collection of projects where
              technology meets practical
              problem-solving. Click any project
              to explore.
            </p>

          </div>


          <div className="nk-project-grid">

            {projects.map((project, index) => (

              <article
                key={project.id}
                className="nk-project-card"
                style={{
                  "--project-color": project.color,
                  "--project-index": index
                }}
                onClick={() => openProject(project)}
                onKeyDown={(event) =>
                  handleCardKeyboard(
                    event,
                    project
                  )
                }
                tabIndex={0}
                role="button"
                aria-label={
                  `Explore ${project.name}`
                }
              >

                <div className="nk-project-top">

                  <span className="nk-project-id">
                    / {project.id}
                  </span>

                  <span className="nk-project-arrow">
                    ↗
                  </span>

                </div>


                <div className="nk-project-art">

                  <div className="nk-project-ring" />

                  <div className="nk-project-ring nk-project-ring-inner" />

                  <span>{project.code}</span>

                </div>


                <div className="nk-project-info">

                  <span className="nk-project-type">
                    {project.type}
                  </span>

                  <h3>{project.name}</h3>

                  <p>{project.desc}</p>

                  <div className="nk-project-stack">

                    {project.stack
                      .slice(0, 4)
                      .map((technology) => (
                        <span key={technology}>
                          {technology}
                        </span>
                      ))}

                  </div>

                  <div className="nk-explore-link">
                    Explore project
                    <span>↗</span>
                  </div>

                </div>

              </article>

            ))}

          </div>

        </section>


        {/* ================================
            SKILLS SECTION
        ================================ */}

        <section
          id="skills"
          className="nk-section"
        >

          <div className="nk-section-heading">

            <div>

              <p className="nk-section-number">
                03 / TOOLKIT
              </p>

              <h2>
                What I work with<span>.</span>
              </h2>

            </div>

            <p>
              Technologies I use to design,
              build and ship. Click any skill
              to explore it.
            </p>

          </div>


          <div className="nk-skills-grid">

            {Object.entries(skills).map(
              ([category, items], index) => (

                <article
                  className="nk-skill-card"
                  key={category}
                  style={{
                    "--skill-index": index
                  }}
                >

                  <div className="nk-skill-top">

                    <h3>{category}</h3>

                    <span>
                      0{index + 1}
                    </span>

                  </div>

                  <div className="nk-skill-list">

                    {items.map((skill) => (

                      <button
                        key={skill}
                        type="button"
                        className="nk-skill-button"
                        onClick={() =>
                          openSkill(
                            skill,
                            category
                          )
                        }
                      >

                        <span className="nk-skill-icon">
                          {skillIcons[skill] || "✦"}
                        </span>

                        <span>{skill}</span>

                        <span className="nk-skill-arrow">
                          ↗
                        </span>

                        <span className="nk-ripple" />

                      </button>

                    ))}

                  </div>

                </article>

              )
            )}

          </div>

        </section>


        {/* ================================
            ABOUT SECTION
        ================================ */}

        <section className="nk-about">

          <div>

            <p className="nk-section-number">
              04 / ABOUT
            </p>

            <h2>
              Always learning<span>.</span>
              <br />
              Always building<span>.</span>
            </h2>

          </div>

          <div>

            <p>
              I'm passionate about creating
              applications that combine thoughtful
              design, reliable engineering and
              intelligent technology.
            </p>

            <p>
              I enjoy exploring new tools,
              solving real-world problems and
              turning ideas into meaningful
              digital experiences.
            </p>

            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="nk-text-link"
            >
              More about my work on GitHub ↗
            </a>

          </div>

        </section>


        {/* ================================
            CONTACT SECTION
        ================================ */}

    
        <Experience />
        <Education />
        <Certifications />
        <Contact />

      </main>

      {/* PROJECT + SKILL POPUP */}


      {/* =================================
          PROJECT + SKILL POPUP
      ================================= */}

      {activePopup && (

        <div
          className="nk-modal-overlay"
          onClick={closePopup}
        >

          <div
            className="nk-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="nk-modal-title"
            onClick={(event) =>
              event.stopPropagation()
            }
            style={{
              "--popup-color":
                activePopup.type === "project"
                  ? activePopup.data.color
                  : "#ae98fa"
            }}
          >

            <button
              ref={closeButtonRef}
              className="nk-modal-close"
              onClick={closePopup}
              aria-label="Close popup"
            >
              ×
            </button>


            <div className="nk-modal-icon">

              {activePopup.type === "project"
                ? "↗"
                : skillIcons[
                    activePopup.data.name
                  ] || "✦"}

            </div>


            <p className="nk-modal-label">

              {activePopup.type === "project"
                ? activePopup.data.type
                : activePopup.data.category}

            </p>


            <h2 id="nk-modal-title">

              {activePopup.data.name}

            </h2>


            {activePopup.type === "project" ? (

              <>

                <p className="nk-modal-description">
                  {activePopup.data.desc}
                </p>

                <h3>Key Features</h3>

                <ul className="nk-modal-features">

                  {activePopup.data.details.map(
                    (detail) => (

                      <li key={detail}>

                        <span>✦</span>

                        {detail}

                      </li>

                    )
                  )}

                </ul>

                <h3>Tech Stack</h3>

                <div className="nk-modal-tags">

                  {activePopup.data.stack.map(
                    (technology) => (

                      <span key={technology}>
                        {technology}
                      </span>

                    )
                  )}

                </div>

                {activePopup.data.repo && (

                  <a
                    href={activePopup.data.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nk-modal-button"
                  >

                    <span>
                      <svg
                        width="21"
                        height="21"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.09.68-.22.68-.49v-1.74c-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.67.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.89v2.65c0 .27.18.59.69.49A10.23 10.23 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
                      </svg>

                      View Code

                    </span>

                    <span>↗</span>

                  </a>

                )}

              </>

            ) : (

              <>

                <p className="nk-modal-description">

                  {getSkillDescription(
                    activePopup.data.name
                  )}

                </p>

                <div className="nk-skill-detail">

                  <span>✦</span>

                  <div>

                    <strong>
                      {activePopup.data.category} Toolkit
                    </strong>

                    <p>
                      A technology in my toolkit
                      for building practical,
                      scalable and interactive
                      software applications.
                    </p>

                  </div>

                </div>

                <h3>Related Projects</h3>

                <div className="nk-related-projects">

                  {projects
                    .filter((project) => {

                      const skillName =
                        activePopup.data.name
                          .toLowerCase()
                          .replace(/\.js$/, "");

                      return project.stack.some(
                        (technology) =>
                          technology
                            .toLowerCase()
                            .includes(skillName)
                      );

                    })
                    .map((project) => (

                      <button
                        key={project.id}
                        onClick={() =>
                          openProject(project)
                        }
                      >
                        {project.name}
                        <span>↗</span>
                      </button>

                    ))}

                </div>

              </>

            )}

          </div>

        </div>

      )}


      {/* =================================
          AI RECRUITER ASSISTANT
      ================================= */}

      <div className="nk-assistant">


        {/* Website opening welcome */}

        {!chatOpen && showWelcome && (

          <button
            className="nk-welcome-bubble"
            onClick={toggleChat}
          >

            <span className="nk-welcome-icon">
              ✦
            </span>

            <div>

              <strong>
                Hey! I'm your assistant
              </strong>

              <small>
                Ask me about my portfolio ✨
              </small>

            </div>

          </button>

        )}


        {/* Chat window */}

        {chatOpen && (

          <div className="nk-chat-window">

            <div className="nk-chat-header">

              <div className="nk-chat-avatar">
                ✦
              </div>

              <div>

                <strong>Ask about me</strong>

                <small>
                  <span className="nk-online-dot" />
                  Portfolio assistant
                </small>

              </div>

              <button
                onClick={toggleChat}
                className="nk-chat-close"
                aria-label="Close assistant"
              >
                ×
              </button>

            </div>


            <div
              className="nk-chat-body"
              ref={chatBodyRef}
              aria-live="polite"
            >

              {messages.map(
                (message, index) => (

                  <div
                    key={index}
                    className={
                      message.role === "user"
                        ? "nk-message nk-user-message"
                        : "nk-message nk-ai-message"
                    }
                  >

                    {message.text}

                  </div>

                )
              )}


              {messages.length === 1 && !typing && (
                <div className="nk-chat-suggestions">
                  <small>Quick questions</small>
                  <div className="nk-chat-suggestion-list">
                    {["Projects?", "Skills?", "Experience?", "AI knowledge?", "Contact?"].map((question) => (
                      <button key={question} type="button" onClick={(event) => sendMessage(event, question)}>
                        <span aria-hidden="true">✦</span>{question}
                      </button>
                    ))}
                  </div>
                </div>
              )}


              {typing && (

                <div className="nk-message nk-ai-message">

                  {typedText ? (

                    <>

                      {typedText}

                      <span className="nk-typing-cursor">
                        |
                      </span>

                    </>

                  ) : (

                    <div className="nk-typing-dots">

                      <span />
                      <span />
                      <span />

                    </div>

                  )}

                </div>

              )}

            </div>


            <form
              className="nk-chat-form"
              onSubmit={sendMessage}
            >

              <input
                ref={chatInputRef}
                value={input}
                onChange={(event) =>
                  setInput(event.target.value)
                }
                placeholder="Ask me anything..."
                aria-label="Ask a question"
              />

              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send message"
              >
                ↑
              </button>

            </form>

            <div className="nk-chat-footer">
              Ask about projects, skills or experience
            </div>

          </div>

        )}


        {/* Floating assistant button */}

        <button
          className="nk-assistant-launch"
          onClick={toggleChat}
          aria-expanded={chatOpen}
        >

          <span className="nk-launch-icon">

            {chatOpen ? "×" : "✳"}

          </span>

          <span>

            {chatOpen
              ? "Close assistant"
              : "Ask about me"}

          </span>

        </button>

      </div>

    </div>
  );
}


// ========================================
// COMPLETE PORTFOLIO CSS
// ========================================

const portfolioStyles = `

/* GLOBAL */

.nk-app {
  --background: #101116;
  --surface: #14151b;
  --surface-light: #1c1d25;
  --border: #292a34;
  --text: #f4f3f7;
  --muted: #a6a4b3;
  --purple: #ae98fa;

  min-height: 100vh;
  background: var(--background);
  color: var(--text);
  font-family: Inter, Arial, sans-serif;
  overflow-x: hidden;
  line-height: 1.5;
}

.nk-app * {
  box-sizing: border-box;
}

.nk-app button,
.nk-app input {
  font-family: inherit;
}

.nk-app a {
  text-decoration: none;
  color: inherit;
}

.nk-app button {
  -webkit-tap-highlight-color: transparent;
}

.nk-app ::selection {
  background: #ae98fa;
  color: #15131c;
}

html {
  scroll-behavior: smooth;
}

.nk-container {
  width: min(86%, 1540px);
  margin: auto;
}

.nk-section {
  padding: 100px 0;
  border-top: 1px solid var(--border);
}


/* NAVBAR */

.nk-header {
  width: min(86%, 1540px);
  min-height: 85px;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.nk-logo {
  font-size: 30px;
  font-weight: 900;
  letter-spacing: -3px;
}

.nk-logo span {
  color: var(--purple);
}

.nk-nav {
  display: flex;
  align-items: center;
  gap: 34px;
}

.nk-nav a,
.nk-nav-github {
  color: var(--muted) !important;
  font-size: 14px;
  transition: color .25s;
}

.nk-nav a:hover,
.nk-nav-github:hover {
  color: var(--purple) !important;
}


/* HERO */

.nk-hero {
  min-height: 670px;
  display: grid;
  grid-template-columns: 1.25fr .75fr;
  align-items: center;
  gap: 35px;
}

.nk-hero-content {
  animation: nk-fade-up .9s both;
}

.nk-availability {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border: 1px solid #373342;
  border-radius: 50px;
  color: #bcb9c9;
  font-size: 10px;
  letter-spacing: 1px;
}

.nk-availability > span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #5eead4;
  animation: nk-pulse 2s infinite;
}

.nk-hero-label {
  margin-top: 35px;
  color: var(--muted);
  font-size: 12px;
  letter-spacing: 2px;
}

.nk-hero-label span {
  color: var(--purple);
}

.nk-hero h1 {
  margin: 18px 0 25px;
  font-size: clamp(50px, 7.2vw, 110px);
  line-height: .98;
  letter-spacing: -.075em;
}

.nk-hero h1 em,
.nk-contact h2 em {
  color: var(--purple);
  font-style: normal;
}

.nk-hero-description {
  max-width: 570px;
  color: var(--muted);
  font-size: 18px;
  line-height: 1.8;
}

.nk-hero-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 35px;
}

.nk-primary-button,
.nk-secondary-button {
  display: inline-flex;
  align-items: center;
  gap: 30px;
  padding: 14px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 700;
  transition: transform .25s, box-shadow .25s;
}

.nk-primary-button {
  background: var(--purple);
  color: #17131f !important;
}

.nk-secondary-button {
  border: 1px solid var(--border);
  color: var(--text);
}

.nk-primary-button:hover,
.nk-secondary-button:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 30px
    rgba(174,152,250,.2);
}


/* HERO ORBIT ANIMATION */

.nk-hero-visual {
  position: relative;
  width: min(100%, 470px);
  aspect-ratio: 1;
  justify-self: center;
  display: grid;
  place-items: center;
  animation: nk-fade-up 1s .25s both;
}

.nk-orbit {
  position: absolute;
  border: 1px solid #302c3c;
  border-radius: 50%;
  animation: nk-orbit 18s linear infinite;
}

.nk-orbit-one {
  width: 90%;
  height: 90%;
}

.nk-orbit-two {
  width: 70%;
  height: 70%;
  border-style: dashed;
  animation-duration: 25s;
  animation-direction: reverse;
}

.nk-orbit-three {
  width: 50%;
  height: 50%;
  border-color: #554875;
  animation-duration: 12s;
}

.nk-visual-center {
  width: 34%;
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  border: 1px solid #7761a8;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    #3b2e57,
    #1b1824 70%
  );
  box-shadow: 0 0 75px
    rgba(174,152,250,.16);
}

.nk-visual-center span {
  color: var(--purple);
  font-size: clamp(45px, 8vw, 90px);
  animation: nk-sparkle 4s infinite;
}

.nk-floating-tag {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 13px;
  border: 1px solid #3a344c;
  border-radius: 8px;
  background: #1c1926;
  color: #ded7ef;
  font-size: 13px;
  animation: nk-float 4s infinite ease-in-out;
}

.nk-floating-tag span {
  color: var(--purple);
  font-weight: 800;
}

.nk-tag-one {
  top: 15%;
  right: 5%;
}

.nk-tag-two {
  bottom: 17%;
  right: 3%;
  animation-delay: .7s;
}

.nk-tag-three {
  top: 23%;
  left: 0;
  animation-delay: 1s;
}

.nk-tag-four {
  bottom: 12%;
  left: 10%;
  animation-delay: 1.5s;
}


/* INTRO STRIP */

.nk-intro-strip {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding: 30px 0;
  border-top: 1px solid var(--border);
}

.nk-intro-strip > div {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #d4d2df;
  font-size: 14px;
}

.nk-intro-strip > div > span {
  color: var(--purple);
  font-size: 11px;
}


/* SECTION HEADING */

.nk-section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 35px;
  margin-bottom: 65px;
}

.nk-section-number {
  margin: 0;
  color: var(--purple);
  font-size: 13px;
  letter-spacing: 2px;
  font-weight: 700;
}

.nk-section-heading h2,
.nk-about h2 {
  margin: 20px 0 0;
  font-size: clamp(40px, 5.2vw, 78px);
  line-height: 1.08;
  letter-spacing: -.065em;
}

.nk-section-heading h2 span,
.nk-about h2 span {
  color: var(--purple);
}

.nk-section-heading > p {
  max-width: 350px;
  margin: 0;
  color: var(--muted);
  font-size: 18px;
  line-height: 1.7;
}


/* PROJECT CARDS */

.nk-project-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.nk-project-card {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 13px;
  background: var(--surface);
  cursor: pointer;
  animation: nk-fade-up .65s both;
  animation-delay: calc(
    var(--project-index) * 100ms
  );
  transition:
    transform .3s,
    border-color .3s,
    box-shadow .3s;
}

.nk-project-card:hover {
  transform: translateY(-8px);
  border-color: var(--project-color);
  box-shadow: 0 15px 45px
    rgba(0,0,0,.3);
}

.nk-project-card:focus-visible {
  outline: 2px solid var(--project-color);
  outline-offset: 4px;
}

.nk-project-top {
  position: absolute;
  z-index: 2;
  top: 15px;
  left: 15px;
  right: 15px;
  display: flex;
  justify-content: space-between;
}

.nk-project-id {
  color: var(--project-color);
  font-size: 12px;
}

.nk-project-arrow {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 50%;
  color: var(--project-color);
  transition: transform .3s;
}

.nk-project-card:hover .nk-project-arrow {
  transform: rotate(12deg) scale(1.15);
}

.nk-project-art {
  position: relative;
  height: 210px;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: #171821;
}

.nk-project-art > span {
  position: relative;
  z-index: 1;
  color: var(--project-color);
  font-size: 25px;
  font-weight: 900;
  letter-spacing: 2px;
}

.nk-project-ring {
  position: absolute;
  width: 165px;
  height: 165px;
  border: 1px solid var(--project-color);
  border-radius: 50%;
  opacity: .2;
  transform: rotateX(55deg) rotateZ(-25deg);
  transition: transform .5s;
}

.nk-project-ring-inner {
  width: 120px;
  height: 120px;
  opacity: .45;
  transform: rotateX(55deg) rotateZ(25deg);
}

.nk-project-card:hover .nk-project-ring {
  transform: rotateX(35deg) rotateZ(90deg) scale(1.2);
}

.nk-project-info {
  padding: 22px;
}

.nk-project-type {
  color: var(--project-color);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.nk-project-info h3 {
  margin: 9px 0;
  font-size: 22px;
  letter-spacing: -.5px;
}

.nk-project-info > p {
  min-height: 72px;
  margin: 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.7;
}

.nk-project-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 16px;
}

.nk-project-stack span {
  padding: 4px 7px;
  border: 1px solid var(--border);
  border-radius: 4px;
  color: #b8b6c3;
  font-size: 11px;
}

.nk-explore-link {
  display: flex;
  justify-content: space-between;
  margin-top: 22px;
  padding-top: 15px;
  border-top: 1px solid var(--border);
  color: var(--project-color);
  font-size: 13px;
  font-weight: 700;
}


/* INTERACTIVE SKILLS */

.nk-skills-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.nk-skill-card {
  min-height: 200px;
  padding: 28px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: rgba(255,255,255,.012);
  animation: nk-fade-up .7s both;
  animation-delay: calc(
    var(--skill-index) * 100ms
  );
  transition:
    transform .3s,
    border-color .3s,
    box-shadow .3s;
}

.nk-skill-card:hover {
  transform: translateY(-5px);
  border-color: #66558c;
  box-shadow: 0 10px 35px
    rgba(174,152,250,.08);
}

.nk-skill-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nk-skill-top h3 {
  margin: 0 0 22px;
  font-size: 23px;
}

.nk-skill-top > span {
  color: var(--purple);
  font-size: 12px;
  opacity: .65;
}

.nk-skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}

.nk-skill-button {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 10px;
  border: 1px solid #35333f;
  border-radius: 7px;
  background: #1b1b24;
  color: #d7d5e1;
  font-size: 13px;
  cursor: pointer;
  transition:
    transform .25s,
    background .25s,
    border-color .25s,
    box-shadow .25s;
}

.nk-skill-icon {
  display: grid;
  place-items: center;
  min-width: 21px;
  height: 21px;
  border-radius: 5px;
  background: #2b263b;
  color: var(--purple);
  font-size: 11px;
  font-weight: 800;
}

.nk-skill-arrow {
  color: var(--purple);
  transition: transform .25s;
}

.nk-skill-button:hover {
  transform: translateY(-4px);
  background: #302645;
  border-color: var(--purple);
  box-shadow: 0 0 18px
    rgba(174,152,250,.25);
}

.nk-skill-button:hover .nk-skill-arrow {
  transform: translate(2px,-2px);
}

.nk-skill-button:active {
  transform: scale(.94);
}

.nk-ripple {
  position: absolute;
  z-index: -1;
  inset: 0;
  border-radius: inherit;
  background: var(--purple);
  opacity: 0;
  transform: scale(0);
}

.nk-skill-button:active .nk-ripple {
  animation: nk-ripple .4s ease-out;
}


/* ABOUT */

.nk-about {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  padding: 90px 0;
  border-top: 1px solid var(--border);
}

.nk-about > div:nth-child(2) {
  align-self: end;
}

.nk-about > div:nth-child(2) p {
  color: var(--muted);
  font-size: 18px;
  line-height: 1.8;
}

.nk-text-link {
  display: inline-block;
  margin-top: 15px;
  color: var(--purple) !important;
}


/* CONTACT */

.nk-contact {
  padding: 100px 0;
  border-top: 1px solid var(--border);
}

.nk-contact h2 {
  margin: 20px 0;
  font-size: clamp(48px, 7vw, 100px);
  line-height: 1;
  letter-spacing: -.07em;
}

.nk-contact > p:not(.nk-section-number) {
  margin-bottom: 30px;
  color: var(--muted);
  font-size: 18px;
}

.nk-footer {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 25px 0 110px;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 13px;
}

.nk-footer > div {
  display: flex;
  gap: 20px;
}

.nk-footer a:hover {
  color: var(--purple);
}


/* PROJECT AND SKILL POPUP */

.nk-modal-overlay {
  position: fixed;
  z-index: 2000;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(0,0,0,.75);
  backdrop-filter: blur(8px);
  animation: nk-overlay-in .3s both;
}

.nk-modal {
  position: relative;
  width: min(100%, 550px);
  max-height: 85vh;
  max-height: 85dvh;
  overflow-y: auto;
  padding: 32px;
  border: 1px solid #554776;
  border-radius: 24px;
  background: #171820;
  color: white;
  box-shadow: 0 25px 100px
    rgba(0,0,0,.6);
  animation: nk-modal-in .4s
    cubic-bezier(.2,.8,.2,1) both;
}

.nk-modal-close {
  position: absolute;
  top: 15px;
  right: 15px;
  width: 40px;
  height: 40px;
  border: 1px solid #35343f;
  border-radius: 50%;
  background: #24252e;
  color: white;
  font-size: 25px;
  cursor: pointer;
  transition: transform .3s;
}

.nk-modal-close:hover {
  transform: rotate(90deg);
}

.nk-modal-icon {
  display: grid;
  place-items: center;
  width: 65px;
  height: 65px;
  margin-bottom: 22px;
  border: 1px solid var(--popup-color);
  border-radius: 16px;
  color: var(--popup-color);
  font-size: 25px;
  font-weight: 800;
  animation: nk-float 3s infinite;
}

.nk-modal-label {
  color: var(--popup-color);
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 12px;
}

.nk-modal h2 {
  margin: 8px 30px 12px 0;
  font-size: 34px;
  line-height: 1.2;
}

.nk-modal h3 {
  margin: 25px 0 10px;
  font-size: 16px;
}

.nk-modal-description {
  color: #aaa9b8;
  line-height: 1.7;
}

.nk-modal-features {
  list-style: none;
  padding: 0;
  color: #aaa9b8;
}

.nk-modal-features li {
  display: flex;
  gap: 10px;
  margin: 10px 0;
}

.nk-modal-features li span {
  color: var(--popup-color);
}

.nk-modal-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.nk-modal-tags span {
  padding: 6px 10px;
  border-radius: 6px;
  background: #272833;
  color: #ddd;
  font-size: 13px;
}

.nk-modal-button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 28px;
  padding: 14px 18px;
  border-radius: 9px;
  background: var(--popup-color);
  color: #17131f !important;
  font-weight: 800;
  transition: transform .25s;
}

.nk-modal-button > span:first-child {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nk-modal-button:hover {
  transform: translateY(-4px);
}

.nk-skill-detail {
  display: flex;
  gap: 15px;
  margin-top: 25px;
  padding: 18px;
  border: 1px solid #34343e;
  border-radius: 12px;
  background: #20212a;
}

.nk-skill-detail > span {
  color: var(--purple);
  font-size: 25px;
}

.nk-skill-detail p {
  margin-bottom: 0;
  color: var(--muted);
}

.nk-related-projects {
  display: grid;
  gap: 8px;
}

.nk-related-projects button {
  display: flex;
  justify-content: space-between;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: #20212a;
  color: white;
  cursor: pointer;
  text-align: left;
}

.nk-related-projects button:hover {
  border-color: var(--purple);
}


/* FLOATING AI ASSISTANT */

.nk-assistant {
  position: fixed;
  z-index: 1500;
  right: 30px;
  bottom: 30px;
}

.nk-assistant-launch {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 25px;
  border: 0;
  border-radius: 50px;
  background: var(--purple);
  color: #17131f;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 8px 35px
    rgba(174,152,250,.3);
  animation: nk-launch-in .6s .4s both;
  transition: transform .25s;
}

.nk-assistant-launch:hover {
  transform: translateY(-4px) scale(1.04);
}

.nk-launch-icon {
  font-size: 24px;
  line-height: 1;
  animation: nk-sparkle 2s infinite;
}

.nk-welcome-bubble {
  position: absolute;
  right: 0;
  bottom: 75px;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 270px;
  padding: 15px;
  border: 1px solid #62517f;
  border-radius: 15px;
  background: #1c1926;
  color: white;
  text-align: left;
  cursor: pointer;
  box-shadow: 0 12px 40px
    rgba(0,0,0,.5);
  animation: nk-modal-in .45s both;
}

.nk-welcome-icon {
  color: var(--purple);
  font-size: 27px;
  animation: nk-sparkle 2s infinite;
}

.nk-welcome-bubble small {
  display: block;
  margin-top: 5px;
  color: var(--muted);
}


/* CHAT WINDOW */

.nk-chat-window {
  position: absolute;
  right: 0;
  bottom: 80px;
  width: min(380px, calc(100vw - 32px));
  height: min(520px, 70vh);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #4a405e;
  border-radius: 22px;
  background: #171820;
  color: white;
  box-shadow: 0 20px 80px
    rgba(0,0,0,.65);
  animation: nk-modal-in .4s
    cubic-bezier(.2,.8,.2,1) both;
}

.nk-chat-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid #292932;
}

.nk-chat-avatar {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 13px;
  background: var(--purple);
  color: #17131f;
  font-size: 24px;
  animation: nk-sparkle 2s infinite;
}

.nk-chat-header small {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  color: var(--muted);
  font-size: 11px;
}

.nk-online-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #5eead4;
  animation: nk-pulse 2s infinite;
}

.nk-chat-close {
  margin-left: auto;
  border: 0;
  background: transparent;
  color: white;
  font-size: 28px;
  cursor: pointer;
}

.nk-chat-body {
  flex: 1;
  overflow-y: auto;
  padding: 18px 14px;
}

.nk-message {
  width: fit-content;
  max-width: 88%;
  margin-bottom: 14px;
  padding: 12px 15px;
  border-radius: 15px;
  font-size: 14px;
  line-height: 1.6;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  animation: nk-fade-up .3s both;
}

.nk-ai-message {
  background: #252630;
  color: #e7e5ef;
  border-bottom-left-radius: 4px;
}

.nk-user-message {
  margin-left: auto;
  background: var(--purple);
  color: #17131f;
  border-bottom-right-radius: 4px;
}

.nk-typing-dots {
  display: flex;
  align-items: center;
  gap: 5px;
  min-height: 20px;
}

.nk-typing-dots span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--purple);
  animation: nk-typing-dot
    1.1s infinite ease-in-out;
}

.nk-typing-dots span:nth-child(2) {
  animation-delay: .15s;
}

.nk-typing-dots span:nth-child(3) {
  animation-delay: .3s;
}

.nk-typing-cursor {
  color: var(--purple);
  animation: nk-pulse .8s infinite;
}

.nk-chat-form {
  display: flex;
  gap: 8px;
  padding: 12px;
  border-top: 1px solid #292932;
}

.nk-chat-form input {
  flex: 1;
  min-width: 0;
  padding: 12px;
  border: 1px solid #353540;
  border-radius: 10px;
  outline: none;
  background: #202129;
  color: white;
  font-size: 14px;
}

.nk-chat-form input:focus {
  border-color: var(--purple);
}

.nk-chat-form button {
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: var(--purple);
  color: #17131f;
  font-size: 23px;
  cursor: pointer;
}

.nk-chat-form button:disabled {
  opacity: .45;
  cursor: not-allowed;
}

.nk-chat-footer {
  padding: 0 10px 10px;
  color: #777685;
  text-align: center;
  font-size: 10px;
}


/* ANIMATIONS */

@keyframes nk-fade-up {
  from {
    opacity: 0;
    transform: translateY(25px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes nk-float {
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-8px);
  }
}

@keyframes nk-orbit {
  from {
    rotate: 0deg;
  }

  to {
    rotate: 360deg;
  }
}

@keyframes nk-sparkle {
  0%, 100% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.12) rotate(8deg);
  }
}

@keyframes nk-pulse {
  0%, 100% {
    opacity: 1;
  }

  50% {
    opacity: .45;
  }
}

@keyframes nk-ripple {
  0% {
    opacity: .45;
    transform: scale(0);
  }

  100% {
    opacity: 0;
    transform: scale(2);
  }
}

@keyframes nk-overlay-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes nk-modal-in {
  from {
    opacity: 0;
    transform: translateY(30px) scale(.85);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes nk-launch-in {
  from {
    opacity: 0;
    transform: translateY(30px) scale(.8);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes nk-typing-dot {
  0%, 100% {
    opacity: .4;
    transform: translateY(0);
  }

  50% {
    opacity: 1;
    transform: translateY(-6px);
  }
}


/* TABLET */

@media (max-width: 1000px) {

  .nk-project-grid,
  .nk-skills-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }

  .nk-hero {
    min-height: 600px;
  }

}


/* MOBILE */

@media (max-width: 700px) {

  .nk-container,
  .nk-header {
    width: 90%;
  }

  .nk-header {
    min-height: 65px;
  }

  .nk-nav {
    gap: 13px;
  }

  .nk-nav a {
    font-size: 11px;
  }

  .nk-nav-github {
    display: none;
  }

  .nk-hero {
    grid-template-columns: 1fr;
    padding: 60px 0 30px;
  }

  .nk-hero h1 {
    font-size: clamp(48px, 11vw, 75px);
  }

  .nk-hero-visual {
    width: min(90%, 380px);
  }

  .nk-intro-strip {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .nk-section {
    padding: 65px 0;
  }

  .nk-section-heading {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
    margin-bottom: 35px;
  }

  .nk-project-grid,
  .nk-skills-grid {
    grid-template-columns: 1fr;
  }

  .nk-project-info > p {
    min-height: auto;
  }

  .nk-skill-card {
    padding: 20px;
  }

  .nk-about {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 65px 0;
  }

  .nk-contact {
    padding: 65px 0;
  }

  .nk-footer {
    flex-direction: column;
  }

  .nk-footer > div {
    flex-wrap: wrap;
  }

  .nk-assistant {
    right: 16px;
    bottom: 16px;
  }

  .nk-assistant-launch {
    padding: 12px 18px;
  }

  .nk-chat-window {
    height: min(500px, 72vh);
  }

  .nk-modal {
    padding: 25px;
  }

  .nk-modal h2 {
    font-size: 28px;
  }

}


/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {

  .nk-app *,
  .nk-app *::before,
  .nk-app *::after {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }

}


.nk-chat-suggestions { margin: 4px 0 20px; }
.nk-chat-suggestions small { display: block; margin-bottom: 10px; color: #b9add9; font-size: 13px; font-weight: 600; }
.nk-chat-suggestion-list { display: flex; flex-wrap: wrap; gap: 7px; }
.nk-chat-suggestion-list button { display: inline-flex; align-items: center; gap: 6px; padding: 7px 11px; border: 1px solid #51436f; border-radius: 20px; background: #1b1926; color: #eeeaf7; font: inherit; font-size: 12px; cursor: pointer; transition: background .2s, transform .2s; }
.nk-chat-suggestion-list button span { color: #a78bfa; }
.nk-chat-suggestion-list button:hover { background: #352755; transform: translateY(-2px); }
.nk-chat-suggestion-list button:focus-visible { outline: 2px solid #a78bfa; outline-offset: 2px; }
`;