function Preview({ item }) {
  return (
    <aside className="preview" aria-label="Selected result">
      {item.image ? (
        <img src={item.image} alt={item.alt} />
      ) : (
        <div className="mark" aria-hidden="true">{item.mark}</div>
      )}
      <div className="preview__text">
        <h2>{item.name}</h2>
        <p className="preview__kind">{item.kind}</p>
        {item.about && <p>{item.about}</p>}
        {item.links && (
          <div className="preview__links">
            {item.links.map(({ label, url }) => (
              <a key={url} className="button" href={url}>{label}</a>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}

export default Preview;
