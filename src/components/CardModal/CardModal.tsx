'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Card } from '@/types';
import { useBoard } from '@/context/BoardContext';
import Modal from '@/components/Modal';
import styles from './CardModal.module.scss';

interface CardModalProps {
  card: Card | null;
  listId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

const CardModal: React.FC<CardModalProps> = ({ card, listId, isOpen, onClose }) => {
  const { updateCardTitle, addComment, deleteCard } = useBoard();
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [title, setTitle] = useState('');
  const [newComment, setNewComment] = useState('');
  const titleInputRef = useRef<HTMLInputElement>(null);
  const commentInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (card) {
      setTitle(card.title);
    }
  }, [card]);

  useEffect(() => {
    if (isEditingTitle && titleInputRef.current) {
      titleInputRef.current.focus();
      titleInputRef.current.select();
    }
  }, [isEditingTitle]);

  if (!card || !listId) return null;

  const handleTitleSubmit = () => {
    const trimmedTitle = title.trim();
    if (trimmedTitle && trimmedTitle !== card.title) {
      updateCardTitle(listId, card.id, trimmedTitle);
    } else {
      setTitle(card.title);
    }
    setIsEditingTitle(false);
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTitleSubmit();
    } else if (e.key === 'Escape') {
      setTitle(card.title);
      setIsEditingTitle(false);
    }
  };

  const handleAddComment = () => {
    const trimmedComment = newComment.trim();
    if (trimmedComment) {
      addComment(listId, card.id, trimmedComment);
      setNewComment('');
    }
  };

  const handleCommentKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddComment();
    }
  };

  const handleDelete = () => {
    deleteCard(listId, card.id);
    onClose();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Card Details">
      <div className={styles.cardModal}>
        <div className={styles.section}>
          <label className={styles.label}>Title</label>
          {isEditingTitle ? (
            <input
              ref={titleInputRef}
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={handleTitleSubmit}
              onKeyDown={handleTitleKeyDown}
              className={styles.titleInput}
              aria-label="Card title"
            />
          ) : (
            <h3
              className={styles.cardTitle}
              onClick={() => setIsEditingTitle(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(true)}
            >
              {card.title}
            </h3>
          )}
        </div>

        <div className={styles.section}>
          <label className={styles.label}>Comments ({card.comments.length})</label>
          <div className={styles.commentForm}>
            <textarea
              ref={commentInputRef}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={handleCommentKeyDown}
              placeholder="Write a comment..."
              className={styles.commentInput}
              aria-label="New comment"
            />
            <button
              className={styles.addCommentBtn}
              onClick={handleAddComment}
              disabled={!newComment.trim()}
            >
              Add Comment
            </button>
          </div>

          <div className={styles.commentsList}>
            {card.comments.length === 0 ? (
              <p className={styles.noComments}>No comments yet</p>
            ) : (
              card.comments.map((comment) => (
                <div key={comment.id} className={styles.comment}>
                  <p className={styles.commentText}>{comment.text}</p>
                  <span className={styles.commentDate}>
                    {formatDate(comment.createdAt)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className={styles.actions}>
          <button className={styles.deleteBtn} onClick={handleDelete}>
            Delete Card
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default CardModal;
