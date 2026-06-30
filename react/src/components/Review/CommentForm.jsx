import React, { useState } from 'react';

const CommentForm = ({ addComment }) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [rating, setRating] = useState(8);

  const handleSubmit = (e) => {
    e.preventDefault();
    addComment({ title, body, rating: Number(rating) });
    setTitle('');
    setBody('');
    setRating(8);
  };

  return (
    <form onSubmit={handleSubmit} className="comment_form">
      <input
        className="comment_input common_button"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Titel van je review"
      />
      <textarea
        className="comment_input common_button"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Schrijf je review..."
        required
      />
      <label className="rating_label">
        Beoordeling
        <input
          type="number"
          min="1"
          max="10"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          required
        />
      </label>
      <button type="submit" className="common_button">Review toevoegen</button>
    </form>
  );
};

export default CommentForm;
