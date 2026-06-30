import React, { useState } from 'react';
import CommentEdit from './CommentEdit';

const CommentItem = ({ comment, onDelete, onEdit, canEdit, canDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const author = comment.user?.name || comment.user || 'Filmliefhebber';
  const date = comment.created_at
    ? new Date(comment.created_at).toLocaleDateString()
    : comment.date;

  const handleSave = (id, updates) => {
    onEdit(id, updates);
    setIsEditing(false);
  };

  return (
    <div className="comment-item">
      <p><strong>{author}</strong> gaf deze film {comment.rating}/10</p>

      {isEditing ? (
        <CommentEdit
          comment={comment}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <>
          {comment.title && <h4>{comment.title}</h4>}
          <p>{comment.body || comment.text || '(geen reviewtekst)'}</p>
          {date && <p><em>{date}</em></p>}

          {canEdit && (
            <button type="button" onClick={() => setIsEditing(true)}>Bewerken</button>
          )}

          {canDelete && (
            <button type="button" onClick={onDelete}>Verwijderen</button>
          )}
        </>
      )}
    </div>
  );
};

export default CommentItem;
