import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App Component', () => {
  it('renders the main header', () => {
    render(<App />);
    expect(screen.getByText(/Creative Agency Portfolio/i)).toBeInTheDocument();
  });

  it('renders the search bar', () => {
    render(<App />);
    expect(screen.getByPlaceholderText(/Search projects by title, description, or tags/i)).toBeInTheDocument();
  });

  it('renders the add project form', () => {
    render(<App />);
    expect(screen.getByText(/Add New Project/i)).toBeInTheDocument();
  });
});