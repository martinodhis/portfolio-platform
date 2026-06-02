import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from '../components/SearchBar';

describe('SearchBar Component', () => {
  it('renders the search input', () => {
    render(<SearchBar searchQuery="" onSearchChange={jest.fn()} />);
    expect(screen.getByTestId('search-input')).toBeInTheDocument();
  });

  it('calls onSearchChange when input value changes', () => {
    const mockOnSearchChange = jest.fn();
    render(<SearchBar searchQuery="" onSearchChange={mockOnSearchChange} />);
    
    const input = screen.getByTestId('search-input');
    fireEvent.change(input, { target: { value: 'React' } });

    expect(mockOnSearchChange).toHaveBeenCalledTimes(1);
    expect(mockOnSearchChange).toHaveBeenCalledWith('React');
  });
});