import { useEffect, useState } from "react";
import QuoteView from "./QuoteView/QuoteView";
import "./App.css";

const fetchAdvice = async (setQuote) => {
  try {
    const response = await fetch("https://api.adviceslip.com/advice");

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    setQuote(data);
  } catch (error) {
    console.error("Fetch failed:", error);
  }
};

function App() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    fetchAdvice(setQuote);
  }, []);

  return (
    <>
      <QuoteView quote={quote} onFetchAdvice={() => fetchAdvice(setQuote)} />
    </>
  );
}

export default App;
