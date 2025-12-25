import React from 'react';
import { Link } from 'react-router-dom';

function ProjectCard({ project }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '20px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      transition: 'all 0.3s ease'
    }}>
      <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{project.title}</h3>
      <p style={{ color: '#666', marginBottom: '15px' }}>{project.description}</p>
      <Link 
        to={`/project/${project.id}`}
        style={{
          backgroundColor: '#007bff',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '4px',
          textDecoration: 'none',
          display: 'inline-block',
          transition: 'background-color 0.3s ease'
        }}
      >
        Voir les détails
      </Link>
    </div>
  );
}

export default ProjectCard;