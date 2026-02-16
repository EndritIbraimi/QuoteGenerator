import React, { useEffect, useState } from 'react';

export default function Bookmarks() {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('bookmarks')) || [];
    setBookmarks(saved);
  }, []);

  const removeBookmark = (id) => {
    const updated = bookmarks.filter(q => q.id !== id);
    setBookmarks(updated);
    localStorage.setItem('bookmarks', JSON.stringify(updated));
  };

  return (
    <div className="container">
      <h2>Bookmarked Quotes</h2>
      {bookmarks.length === 0 ? (
        <p>No bookmarks yet.</p>
      ) : (
        <ul>
          {bookmarks.map((quote) => (
            <li key={quote.id}>
              <p>"{quote.content}" — {quote.author}</p>
              <button onClick={() => removeBookmark(quote.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}