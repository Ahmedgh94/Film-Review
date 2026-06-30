import React from 'react';
import CommentItem from './CommentItem';

const CommentList = ({ comments, onDelete, onEdit, currentUser }) => {
  if (!comments.length) {
    return <p className="empty_reviews">Nog geen reviews.</p>;
  }

  return (
    <div className="comment-list">
      {comments.map((comment) => {
        const canManage =
          !!currentUser &&
          (currentUser.role === 'admin' || currentUser.id === comment.user_id);

        return (
          <CommentItem
            key={comment.id}
            comment={comment}
            canEdit={canManage}
            canDelete={canManage}
            onDelete={() => onDelete(comment.id)}
            onEdit={onEdit}
          />
        );
      })}
    </div>
  );
};

export default CommentList;
