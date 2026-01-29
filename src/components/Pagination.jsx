export default function Pagination({ total, current, onChange }) {
  const pages = [];

  for (let i = 1; i <= total; i++) pages.push(i);

  return (
    <nav>
      <ul className="pagination justify-content-center">
        {pages.map((p) => (
          <li key={p} className={`page-item ${p === current && "active"}`}>
            <button className="page-link" onClick={() => onChange(p)}>
              {p}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
