export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="36"
      height="36"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="13" fill="#B7F76B" />
      <path
        d="M25.2 25.2a9.1 9.1 0 1 0-5.7 2c1.4 0 2.8-.3 4-.9l5 4.2 3-3.5-5-4.1-3 3.4"
        stroke="#14231B"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function QuizArtwork() {
  return (
    <div className="quiz-art" aria-hidden="true">
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <span className="art-spark spark-one">✦</span>
      <span className="art-spark spark-two">✧</span>
      <div className="art-dot" />
      <div className="floating-chip chip-science">
        <svg width="27" height="27" viewBox="0 0 30 30" fill="none">
          <ellipse
            cx="15"
            cy="15"
            rx="13"
            ry="5"
            stroke="currentColor"
            strokeWidth="1.6"
            transform="rotate(-45 15 15)"
          />
          <ellipse
            cx="15"
            cy="15"
            rx="13"
            ry="5"
            stroke="currentColor"
            strokeWidth="1.6"
            transform="rotate(45 15 15)"
          />
          <circle cx="15" cy="15" r="2" fill="currentColor" />
        </svg>
      </div>
      <div className="art-card card-back" />
      <div className="art-card card-front">
        <span className="art-card-label">A CURIOSIDADE MOVE</span>
        <span className="art-question">?</span>
        <div className="art-card-bottom">
          <span>Quizora</span>
          <span>✦</span>
        </div>
      </div>
      <div className="floating-chip chip-lightning">ϟ</div>
      <div className="art-mini-tag">
        <span>✦</span> Uma ideia de cada vez.
      </div>
    </div>
  );
}
