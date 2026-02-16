import React, { useEffect, useState } from 'react';

export default function RandomQuote() {
  const [quote, setQuote] = useState(null);

  function getQuote() {
    fetch('https://dummyjson.com/quotes/random')
      .then(response => response.json())
      .then(data => {
        setQuote({
          id: data.id,
          content: data.quote,
          author: data.author,
        });
      })
      .catch(error => console.error('Error fetching quote:', error));
  }

  function bookmarkQuote() {
    if (!quote) return;

    const saved = JSON.parse(localStorage.getItem('bookmarks')) || [];

    const alreadyBookmarked = saved.some(q => q.id === quote.id);

    if (!alreadyBookmarked) {
      saved.push(quote);
      localStorage.setItem('bookmarks', JSON.stringify(saved));
      alert('Quote bookmarked!');
    } else {
      alert('Already bookmarked.');
    }
  }

  useEffect(() => {
    getQuote();
  }, []);

  return (
    <div className="container">
      <h2>Random Quote</h2>
      {quote ? (
        <div>
          <p>"{quote.content}"</p>
          <p>
            — {quote.author}
          </p>
          <button onClick={getQuote}>Get another quote</button>
          <button onClick={bookmarkQuote} style={{ marginLeft: '10px' }}>Bookmark</button>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}