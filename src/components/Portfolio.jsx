import React from 'react';
import { Play } from 'lucide-react';
import './Portfolio.css';

const projects = [
  { id: 1, title: 'Neon Nights', category: 'Music Video', image: '/thumbnail.png' },
  { id: 2, title: 'Urban Flow', category: 'Commercial', image: '/thumbnail.png' },
  { id: 3, title: 'Cinematic Echo', category: 'Short Film', image: '/thumbnail.png' },
  { id: 4, title: 'Motion Grid', category: 'Brand Promo', image: '/thumbnail.png' },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="portfolio">
      <h2 className="section-title">Selected Works</h2>
      <div className="portfolio-grid">
        {projects.map(project => (
          <div key={project.id} className="portfolio-card glass">
            <div className="card-image">
              <img src={project.image} alt={project.title} />
              <div className="card-overlay">
                <button className="play-btn"><Play fill="white" size={24} /></button>
              </div>
            </div>
            <div className="card-info">
              <h3>{project.title}</h3>
              <p>{project.category}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
