import QuoteCard from "./QuoteCard";

function QuoteView({ quote, onFetchAdvice }) {
  
  return (
    <div className="quote-view">
      <QuoteCard quote={quote} onFetchAdvice={onFetchAdvice} />
    </div>
  );
}

export default QuoteView;