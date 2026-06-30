import React, { useState } from "react";
import './CommentEdit.css';

const CommentEdit = ({ comment, onSave, onCancel }) => {
  const [title, setTitle] = useState(comment.title || "");
  const [body, setBody] = useState(comment.body || comment.text || "");
  const [rating, setRating] = useState(comment.rating || 8);

  const handleSave = () => {
    if (body.trim() === "") {
      alert("Een review mag niet leeg zijn.");
      return;
    }

    onSave(comment.id, {
      title,
      body,
      rating: Number(rating),
    });
  };

  return (
    <div className="comment-edit">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Titel van je review"
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows="4"
        cols="50"
        placeholder="Bewerk je review"
      />
      <label>
        Beoordeling
        <input
          type="number"
          min="1"
          max="10"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />
      </label>
      <div className="comment-edit-actions">
        <button type="button" onClick={handleSave}>Opslaan</button>
        <button type="button" onClick={onCancel}>Annuleren</button>
      </div>
    </div>
  );
};

export default CommentEdit;
