import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AddProjectForm from '../components/AddProjectForm';

describe('AddProjectForm Component', () => {
  it('renders form inputs and submit button', () => {
    render(<AddProjectForm onAddProject={jest.fn()} />);
    expect(screen.getByTestId('input-title')).toBeInTheDocument();
    expect(screen.getByTestId('input-description')).toBeInTheDocument();
    expect(screen.getByTestId('submit-button')).toBeInTheDocument();
  });

  it('calls onAddProject with correct data when submitted', () => {
    const mockAddProject = jest.fn();
    render(<AddProjectForm onAddProject={mockAddProject} />);

    fireEvent.change(screen.getByTestId('input-title'), { target: { value: 'Test Project' } });
    fireEvent.change(screen.getByTestId('input-description'), { target: { value: 'This is a test description.' } });
    fireEvent.change(screen.getByTestId('input-tags'), { target: { value: 'React, Testing' } });
    
    fireEvent.click(screen.getByTestId('submit-button'));

    expect(mockAddProject).toHaveBeenCalledTimes(1);
    expect(mockAddProject).toHaveBeenCalledWith({
      title: 'Test Project',
      description: 'This is a test description.',
      imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop&q=60',
      tags: ['React', 'Testing']
    });
  });
});