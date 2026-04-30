import React from 'react';
import './Skills.css';

const skillsData = [
  { name: 'Adobe Premiere Pro', level: 95 },
  { name: 'Adobe After Effects', level: 90 },
  { name: 'DaVinci Resolve', level: 85 },
  { name: 'Color Grading', level: 88 },
  { name: 'Motion Graphics', level: 82 },
  { name: 'Sound Design', level: 75 },
];

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <h2 className="section-title">Tools & Expertise</h2>
      <div className="skills-container">
        {skillsData.map((skill, index) => (
          <div key={index} className="skill-item">
            <div className="skill-info">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-percentage">{skill.level}%</span>
            </div>
            <div className="progress-bar glass">
              <div 
                className="progress-fill" 
                style={{ width: `${skill.level}%`, animationDelay: `${index * 0.1}s` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
