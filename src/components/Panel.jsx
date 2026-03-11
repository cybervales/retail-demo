export default function Panel({ variant, index, title, subtitle, badge, answer, visible }) {
  return (
    <div className={`panel panel--${variant}`}>
      <div className="panel__head">
        <div className="panel__head-left">
          <span className="panel__index">{index}</span>
          <span className="panel__title">{title}</span>
          <span className="panel__subtitle">{subtitle}</span>
        </div>
        <span className="panel__badge">{badge}</span>
      </div>

      <div className="panel__body">
        {answer && visible ? (
          <div className="panel__answer">
            <p className="panel__answer-text">{answer}</p>
          </div>
        ) : (
          <div className="panel__empty">
            <div className="panel__empty-icon">
              <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <span className="panel__empty-text">Select a scenario above</span>
          </div>
        )}
      </div>
    </div>
  );
}
