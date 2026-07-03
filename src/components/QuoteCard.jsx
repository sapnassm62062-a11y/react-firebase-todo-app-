import "../styles/QuoteCard.css";

function QuoteCard() {
  return (
    <div className="quote-card">

      <div className="quote-left">

        <h2>
          Plan your work <br />
          and work your plan.
        </h2>

        <p>
          Stay focused, stay productive and complete
          your goals one task at a time.
        </p>

        <h4>~ Sapna</h4>

      </div>

      <div className="quote-right">

        <div className="circle"></div>

      </div>

    </div>
  );
}

export default QuoteCard;