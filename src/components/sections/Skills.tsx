import React from 'react';
import skillsList from '@/data/skills';

export const Skills: React.FC = () => {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-label">02 / SKILLS</div>
        <h2 className="section-title">Tools I work with.</h2>
        <p className="section-subtitle-text">
          A practical toolkit for taking ideas from first sketch to working product.
        </p>

        <div className="skills-ticker">
          <div className="skills-grid">
            {[...skillsList, ...skillsList].map((skill, index) => (
              <div key={index} className="skill-card">
                <span className="card-dot"></span>
                <div className={`skill-icon-badge badge-${skill.color}`}>
                  {skill.badge}
                </div>
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;