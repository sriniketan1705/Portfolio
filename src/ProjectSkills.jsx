import React, { useEffect, useState } from "react";
import "./ProjectSkills.css";

export function Projects({ projects }) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <>
      <div className="ps-grid">
        {projects.map((project, i) => (
          <button
            className="ps-card"
            key={i}
            onClick={() => setActive(project)}
          >
            <span className="ps-number">
              {String(i + 1).padStart(2, "0")}
            </span>

            <h3>{project.title || project.name}</h3>

            <p>{project.description}</p>

            <span className="ps-explore">
              Explore project ↗
            </span>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="ps-overlay"
          onClick={() => setActive(null)}
        >
          <div
            className="ps-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="ps-close"
              onClick={() => setActive(null)}
            >
              ×
            </button>

            <span className="ps-tag">
              PROJECT SPOTLIGHT
            </span>

            <h2>{active.title || active.name}</h2>

            <p>{active.description}</p>

            <div className="ps-tech">
              {(active.tech || active.technologies || []).map(
                (item) => (
                  <span key={item}>{item}</span>
                )
              )}
            </div>

            <div className="ps-actions">
              {(active.github || active.code) && (
                <a
                  href={active.github || active.code}
                  target="_blank"
                  rel="noreferrer"
                  className="ps-btn"
                >
                  View GitHub Code ↗
                </a>
              )}

              {(active.demo || active.live) && (
                <a
                  href={active.demo || active.live}
                  target="_blank"
                  rel="noreferrer"
                  className="ps-btn primary"
                >
                  Live Demo ↗
                </a>
              )}

              {!(
                active.github ||
                active.code ||
                active.demo ||
                active.live
              ) && (
                <span className="ps-muted">
                  Links coming soon
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function Skills({ skills }) {
  const [active, setActive] = useState(null);

  const normalizeSkill = (skill) =>
    typeof skill === "string"
      ? { name: skill, category: "Technical Skill" }
      : skill;

  return (
    <>
      <div className="ps-skills">
        {skills.map((item, i) => {
          const skill = normalizeSkill(item);

          return (
            <button
              key={i}
              className="ps-skill"
              onClick={() => setActive(skill)}
            >
              <span>{skill.icon || "✦"}</span>
              {skill.name}
              <span>↗</span>
            </button>
          );
        })}
      </div>

      {active && (
        <div
          className="ps-overlay"
          onClick={() => setActive(null)}
        >
          <div
            className="ps-modal ps-skill-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="ps-close"
              onClick={() => setActive(null)}
            >
              ×
            </button>

            <div className="ps-skill-icon">
              {active.icon || "✦"}
            </div>

            <span className="ps-tag">
              {active.category || "Technical Skill"}
            </span>

            <h2>{active.name}</h2>

            <p>
              {active.description ||
                `Explore my capabilities and experience with ${active.name}.`}
            </p>

            {active.level && (
              <div className="ps-level">
                <div>
                  <span>Proficiency</span>
                  <strong>{active.level}%</strong>
                </div>

                <div className="ps-track">
                  <span
                    style={{ width: `${active.level}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}