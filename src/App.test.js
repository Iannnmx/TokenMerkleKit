// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TokenMerkleKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/TokenMerkleKit/i);
    expect(titleElement).toBeInTheDocument();
});
