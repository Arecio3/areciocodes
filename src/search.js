export const EVERYTHING = 'Everything';
export const filters = [EVERYTHING, 'Client work', 'Live sites', 'Skills', 'Services'];

const searchable = (item) =>
  [item.name, item.kind, item.about, item.keywords, ...item.tags].filter(Boolean).join(' ').toLowerCase();

const score = (item, words) => {
  const name = item.name.toLowerCase();
  return words.some((word) => name.startsWith(word)) ? 0 : words.some((word) => name.includes(word)) ? 1 : 2;
};

// Every word typed has to match. Items whose name matches come first.
// With nothing typed and no filter, visitors see the projects.
export function search(items, query, filter = EVERYTHING) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length && filter === EVERYTHING) {
    return items.filter((item) => item.tags.includes('Projects'));
  }
  return items
    .filter((item) => filter === EVERYTHING || item.tags.includes(filter))
    .filter((item) => words.every((word) => searchable(item).includes(word)))
    .sort((a, b) => score(a, words) - score(b, words));
}
