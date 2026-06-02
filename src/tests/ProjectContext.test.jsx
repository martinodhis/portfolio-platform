import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ProjectProvider, useProjectContext } from '../context/ProjectContext';

const TestComponent = () => {
  const { projects, addProject } = useProjectContext();
  return (
    <div>
      <span data-testid="project-count">{projects.length}</span>
      <button onClick={() => addProject({ title: 'New', description: 'Desc', imageUrl: '', tags: [] })}>
        Add
      </button>
    </div>
  );
};

describe('ProjectContext', () => {
  it('provides initial projects', () => {
    render(
      <ProjectProvider>
        <TestComponent />
      </ProjectProvider>
    );
    expect(screen.getByTestId('project-count')).toHaveTextContent('2');
  });

  it('adds a new project to the state', () => {
    render(
      <ProjectProvider>
        <TestComponent />
      </ProjectProvider>
    );
    fireEvent.click(screen.getByText('Add'));
    expect(screen.getByTestId('project-count')).toHaveTextContent('3');
  });
});