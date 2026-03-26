async function getQuote() {
  const quoteEl = document.getElementById("quote");
  const authorEl = document.getElementById("author");

  quoteEl.innerText = "Loading...";
  authorEl.innerText = "";

  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    const data = await response.json();

    quoteEl.innerText = data.quote;
    authorEl.innerText = "- " + data.author;
  } catch (error) {
    quoteEl.innerText = "Failed to fetch quote";
    console.error(error);
  }
}