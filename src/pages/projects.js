import React from 'react';
import ProjectCard from '../components/ProjectCard';

function Projects() {
  const projects = [
    { 
      id: 1, 
      title: 'Portfolio React', 
      description: 'Un portfolio moderne développé avec React et React Router'
    },
    { 
      id: 2, 
      title: 'E-commerce', 
      description: 'Une plateforme de commerce électronique complète'
    },
    { 
      id: 3, 
      title: 'Application Météo', 
      description: 'Application météo en temps réel avec API externe'
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ marginBottom: '2rem', color: '#333' }}>Nos Projets</h1>
      <div style={{ 
        display: 'grid', 
        gap: '2rem', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))'
      }}>
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export default Projects;
