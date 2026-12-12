export default function Header({ onHome, stars, streak }) {
  return (
    <header className="header">
      <div className="header-inner">
        <button className="brand" onClick={onHome} aria-label="홈으로">
          <span className="brand-logo">SV</span>
          <span className="col">
            <span className="brand-kicker">SCHOLARSVISTA</span>
            <span className="brand-name">Classroom English</span>
          </span>
        </button>
        <div className="row" style={{ gap: 8 }}>
          <span className="badge-stars" title="모은 별">
            <span className="star">★</span>
            <span>{stars}</span>
          </span>
          <span className="badge-streak" title="연속 학습">{`연속 ${streak}일`}</span>
        </div>
      </div>
    </header>
  );
}
