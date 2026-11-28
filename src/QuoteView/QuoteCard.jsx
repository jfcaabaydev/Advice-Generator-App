import patternDivider from "../assets/pattern-divider-desktop.svg";
import diceIcon from "../assets/icon-dice.svg";
import './QuoteCard.css';

function QuoteCard({ quote, onFetchAdvice }) {
  if (!quote) {
    return <div className="quote-card">Loading Advice...</div>;
  }
 
  return (
    <div className="quote-card">
      <h2 className="quote-id">ADVICE #{quote.slip.id}</h2>
      <p className="quote-advice">"{quote.slip.advice}"</p>
      <img className="pattern-divider-img" src={patternDivider} alt="Pattern Divider" />
      <button
        className="quote-btn"
        onClick={onFetchAdvice}
        aria-label="Generate new advice"
      >
        <img className="dice-icon-img" src={diceIcon} alt="Dice Icon" />
      </button>
    </div>
  );
}

export default QuoteCard;
