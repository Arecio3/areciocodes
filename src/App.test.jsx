import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { items } from './data';
import { filters, search } from './search';

const names = (query, filter) => search(items, query, filter).map((item) => item.name);

test('images outside buttons have alt text and every link has a name', () => {
  render(<App />);
  for (const image of document.querySelectorAll('img')) {
    // A result's thumbnail is decorative: its button already says the name.
    if (!image.closest('button')) expect(image.alt.trim(), image.src).not.toBe('');
  }
  for (const link of screen.getAllByRole('link')) {
    const name = link.getAttribute('aria-label') || link.textContent;
    expect(name.trim(), link.outerHTML).not.toBe('');
  }
});

test('visitors see the projects first', () => {
  expect(names('')).toEqual(['Searchy', 'Documaker', 'Hummingbird', 'Value Haulers', 'Popnado', 'Halo']);
});

test('search finds work by plain words, in any order and case', () => {
  expect(names('trucking')).toEqual(['Value Haulers']);
  expect(names('  WEBSITE lawn ')).toEqual(['Hummingbird']);
  expect(names('react')[0]).toBe('React');
  expect(names('hire')).toEqual(['Resume', 'Contact']);
  expect(names('zzz')).toEqual([]);
});

test('every filter has results', () => {
  for (const filter of filters) expect(names('', filter), filter).not.toEqual([]);
});

test('typing updates the list and the preview, and a filter clears the search', () => {
  render(<App />);
  const box = screen.getByRole('textbox');
  fireEvent.change(box, { target: { value: 'volcano' } });
  expect(screen.getByRole('status').textContent).toBe('1 result');
  expect(screen.getByRole('heading', { name: 'Popnado' })).toBeTruthy();

  fireEvent.change(box, { target: { value: 'zzz' } });
  expect(screen.getByText(/Nothing here for that yet/)).toBeTruthy();

  fireEvent.click(screen.getByRole('button', { name: 'Client work' }));
  expect(box.value).toBe('');
  expect(screen.getByRole('status').textContent).toBe('2 results');
});
