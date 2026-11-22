import patternDivider from "../assets/pattern-divider-desktop.svg";
import diceIcon from "../assets/icon-dice.svg";

function QuoteCard() {
  
  return (
    <div className="quote-card">
      <h2 className="advice-id"></h2>
      <p className="advice-quote"></p>
      <img src={patternDivider} alt="" />
      <button className="quote-btn">
        <img src={diceIcon} alt="" />
      </button>
    </div>
  );
}

export default QuoteCard;