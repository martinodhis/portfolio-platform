import React, { useState, useMemo } from 'react';
import { ProjectProvider, useProjectContext } from './context/ProjectContext';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import AddProjectForm from './components/AddProjectForm';
import ProjectList from './components/ProjectList';

const AppContent = () => {
  const { projects, addProject } = useProjectContext();
  const [searchQuery, setSearchQuery] = useState('');

  // Optimized filtering using useMemo
  const filteredProjects = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return projects.filter(project => 
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }, [projects, searchQuery]);

  return (
    <div className="min-h-screen pb-12">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <AddProjectForm onAddProject={addProject} />
        <section>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Projects</h2>
          <ProjectList projects={filteredProjects} />
        </section>
      </main>
    </div>
  );
};

const App = () => {
  return (
    <ProjectProvider>
      <AppContent />
    </ProjectProvider>
  );
};

export default App;