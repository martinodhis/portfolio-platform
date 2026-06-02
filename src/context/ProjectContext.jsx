import React, { createContext, useState, useContext } from 'react';

const ProjectContext = createContext();

export const useProjectContext = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjectContext must be used within a ProjectProvider');
  }
  return context;
};

const initialProjects = [
  {
    id: 1,
    title: 'E-Commerce Redesign',
    description: 'A complete overhaul of a major retail brand\'s online presence, improving UX and increasing conversions by 40%.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&auto=format&fit=crop&q=60',
    tags: ['UI/UX', 'React', 'E-Commerce']
  },
  {
    id: 2,
    title: 'Finance Dashboard',
    description: 'Real-time data visualization dashboard for a fintech startup, featuring interactive charts and secure authentication.',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60',
    tags: ['Dashboard', 'Data Viz', 'Security']
  }
];

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState(initialProjects);

  const addProject = (newProject) => {
    const projectWithId = { ...newProject, id: Date.now() };
    setProjects((prevProjects) => [projectWithId, ...prevProjects]);
  };

  return (
    <ProjectContext.Provider value={{ projects, addProject }}>
      {children}
    </ProjectContext.Provider>
  );
};
