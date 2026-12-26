function Results({ results, selected, onSelect }) {
  if (!results.length) {
    return <p className="empty">Nothing here for that yet. Try volcano, Python or landscaping.</p>;
  }
  return (
    <ul className="results">
      {results.map((item) => (
        <li key={item.name}>
          <button
            type="button"
            className="result"
            aria-pressed={item === selected}
            onClick={() => onSelect(item.name)}
            onFocus={() => onSelect(item.name)}
            onMouseEnter={() => onSelect(item.name)}
          >
            {item.thumb ? (
              <img src={item.thumb} alt="" width="264" height="198" />
            ) : (
              <span className="mark" aria-hidden="true">{item.mark}</span>
            )}
            <span>
              <span className="result__name">{item.name}</span>
              <span className="result__kind">{item.kind}</span>
            </span>
          </button>
          {/* Small screens have no preview beside the list, so its details go here. */}
          <div className="result__details">
            {item === selected && item.about && <p>{item.about}</p>}
            {item.links?.map(({ label, url }) => (
              <a key={url} href={url} aria-label={`${label}: ${item.name}`}>{label}</a>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default Results;
