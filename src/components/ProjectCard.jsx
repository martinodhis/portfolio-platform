import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300 flex flex-col" data-testid="project-card">
      <div className="h-48 overflow-hidden">
        <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300" data-testid="project-image" />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-2" data-testid="project-title">{project.title}</h3>
        <p className="text-gray-600 mb-4 flex-grow" data-testid="project-description">{project.description}</p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag, index) => (
            <span key={index} className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-semibold rounded-full" data-testid="project-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;