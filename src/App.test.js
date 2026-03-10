import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

// Mock Chart.js to avoid canvas errors in JSDOM
jest.mock('react-chartjs-2', () => ({
  Line: () => <div data-testid="mock-line-chart" />,
}));

test('renders FinTrack title', () => {
  render(<App />);
  const linkElements = screen.getAllByText(/FinTrack/i);
  expect(linkElements[0]).toBeInTheDocument();
});

test('renders total balance card after loading', async () => {
  render(<App />);
  const balanceElement = await waitFor(() => screen.getByText(/Total Balance/i), { timeout: 3000 });
  expect(balanceElement).toBeInTheDocument();
});
