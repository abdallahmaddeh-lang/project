import React from 'react';
import { useParams, useNavigate, Navigate } from 'react-router-dom';

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Simulated project data - in a real app, this would come from an API or database
  const projectsData = {
    1: {
      title: 'Portfolio React',
      description: 'Un portfolio moderne développé avec React et React Router',
      technologies: ['React', 'React Router', 'CSS3', 'JavaScript ES6+'],
      features: [
        'Authentification utilisateur',
        'Navigation réactive',
        'Design responsive',
        'Composants réutilisables'
      ],
      imageUrl: 'https://via.placeholder.com/600x400'
    },
    2: {
      title: 'E-commerce',
      description: 'Une plateforme de commerce électronique complète',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
      features: [
        'Panier d\'achat',
        'Paiement sécurisé',
        'Gestion des commandes',
        'Interface administrateur'
      ],
      imageUrl: 'https://via.placeholder.com/600x400'
    },
    3: {
      title: 'Application Météo',
      description: 'Application météo en temps réel avec API externe',
      technologies: ['React', 'OpenWeather API', 'Axios', 'CSS Modules'],
      features: [
        'Prévisions en temps réel',
        'Géolocalisation',
        'Recherche par ville',
        'Affichage des détails météo'
      ],
      imageUrl: 'https://via.placeholder.com/600x400'
    }
  };

  const project = projectsData[id];

  if (!project) {
    return <Navigate to="/projects" />;
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <button 
        onClick={() => navigate('/projects')}
        style={{ 
          marginBottom: '20px', 
          padding: '8px 16px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        ← Retour aux projets
      </button>
      
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '8px',
        padding: '2rem',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ color: '#333', marginBottom: '1rem' }}>{project.title}</h1>
        <img 
          src={project.imageUrl} 
          alt={project.title}
          style={{
            width: '100%',
            height: 'auto',
            borderRadius: '4px',
            marginBottom: '2rem'
          }}
        />
        
        <h2 style={{ color: '#444', marginBottom: '1rem' }}>Description</h2>
        <p style={{ color: '#666', marginBottom: '2rem' }}>{project.description}</p>
        
        <h2 style={{ color: '#444', marginBottom: '1rem' }}>Technologies utilisées</h2>
        <div style={{ 
          display: 'flex', 
          gap: '10px', 
          flexWrap: 'wrap',
          marginBottom: '2rem'
        }}>
          {project.technologies.map((tech, index) => (
            <span 
              key={index}
              style={{
                backgroundColor: '#e9ecef',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '0.9rem'
              }}
            >
              {tech}
            </span>
          ))}
        </div>
        
        <h2 style={{ color: '#444', marginBottom: '1rem' }}>Fonctionnalités</h2>
        <ul style={{ paddingLeft: '20px', color: '#666' }}>
          {project.features.map((feature, index) => (
            <li key={index} style={{ marginBottom: '0.5rem' }}>{feature}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ProjectDetail;
