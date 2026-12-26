import { render, screen } from '@testing-library/react';
import App from './App';

test('every image has alt text and every link has a name', () => {
  render(<App />);
  for (const image of document.querySelectorAll('img')) {
    expect(image.alt.trim(), image.src).not.toBe('');
  }
  for (const link of screen.getAllByRole('link')) {
    const name = link.getAttribute('aria-label') || link.textContent;
    expect(name.trim(), link.outerHTML).not.toBe('');
  }
});
