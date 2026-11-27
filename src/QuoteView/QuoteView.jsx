import QuoteCard from "./QuoteCard";
import './QuoteView.css';

function QuoteView({ quote, onFetchAdvice }) {
  
  return (
    <div className="quote-view">
      <QuoteCard quote={quote} onFetchAdvice={onFetchAdvice} />
    </div>
  );
}

export default QuoteView;