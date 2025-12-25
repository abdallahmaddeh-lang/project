import React from 'react';
import './Home.css';

function Home() {
  const skills = [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Git',
    'Bootstrap'
  ];

  return (
    <div className="home-container">
      <div className="home-hero">
        <h1>Accueil</h1>
        <p>Bienvenue sur notre site ! Voici un aperçu de mes compétences :</p>
      </div>

      <section className="skills">
        <div className="skills-list">
          {skills.map((s, i) => (
            <span key={i} className="skill">{s}</span>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
