import { filters } from '../search';

function SearchBar({ query, onType, filter, onFilter }) {
  return (
    <search>
      <label className="searchbar">
        <svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" aria-hidden="true">
          <circle cx="14" cy="14" r="10" />
          <path d="M22 22l9 9" />
        </svg>
        <span className="visually-hidden">Search projects, skills and services</span>
        <input
          type="text"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          placeholder="Try trucking or React"
          value={query}
          onChange={(event) => onType(event.target.value)}
        />
      </label>
      <div className="filters">
        {filters.map((name) => (
          <button key={name} type="button" aria-pressed={name === filter} onClick={() => onFilter(name)}>
            {name}
          </button>
        ))}
      </div>
    </search>
  );
}

export default SearchBar;
