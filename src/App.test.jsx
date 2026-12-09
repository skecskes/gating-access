import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import App from './App';

test('renders the connect wallet button', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: /connect wallet/i })).toBeInTheDocument();
});
