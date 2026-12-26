import { useState } from 'react';
import Contact from './components/Contact';
import Preview from './components/Preview';
import Results from './components/Results';
import SearchBar from './components/SearchBar';
import { items, profiles } from './data';
import { EVERYTHING, search } from './search';

function App() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(EVERYTHING);
  const [selectedName, setSelectedName] = useState('');

  const results = search(items, query, filter);
  const selected = results.find((item) => item.name === selectedName) ?? results[0];
  const browsing = !query.trim() && filter === EVERYTHING;

  // Typing searches everything, and a filter starts a fresh list.
  const type = (text) => {
    setQuery(text);
    setFilter(EVERYTHING);
  };
  const pickFilter = (name) => {
    setFilter(name);
    setQuery('');
  };

  return (
    <>
      <div className="page">
        <header>
          <nav className="nav" aria-label="Main">
            <span className="nav__name">Arecio Canton</span>
            <a href={profiles.github}>GitHub</a>
            <a href={profiles.resume}>Resume</a>
            <a href={profiles.linkedin}>LinkedIn</a>
          </nav>
          <h1>I'm Arecio, a full stack developer. What are you looking for?</h1>
        </header>
        <main>
          <SearchBar query={query} onType={type} filter={filter} onFilter={pickFilter} />
          <div className="finder">
            <div className="finder__list">
              <p className="finder__count" role="status">
                {browsing
                  ? 'Start with the projects, or search for anything'
                  : `${results.length} ${results.length === 1 ? 'result' : 'results'}`}
              </p>
              <Results results={results} selected={selected} onSelect={setSelectedName} />
            </div>
            {selected && <Preview item={selected} />}
          </div>
        </main>
      </div>
      <Contact />
    </>
  );
}

export default App;
