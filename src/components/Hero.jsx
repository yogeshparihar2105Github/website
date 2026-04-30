import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content animate-fade-in">
        <h2 className="greeting">Hello, I'm</h2>
        <h1 className="name">Aanchal Parihar</h1>
        <h3 className="title">Video Editor & Visual Storyteller</h3>
        <p className="description">
          I craft compelling visual narratives with precision and creativity. 
          Specializing in dynamic editing, color grading, and motion graphics 
          that bring stories to life.
        </p>
        <div className="cta-buttons">
          <a href="#portfolio" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-secondary">Contact Me</a>
        </div>
      </div>
      <div className="hero-visuals animate-fade-in" style={{animationDelay: '0.2s'}}>
        <div className="abstract-shape shape-1"></div>
        <div className="abstract-shape shape-2"></div>
        <div className="glass-panel">
          <div className="timeline-mockup">
            <div className="track"></div>
            <div className="track clip-1"></div>
            <div className="track clip-2"></div>
            <div className="track clip-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
