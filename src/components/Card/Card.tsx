'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card as CardType } from '@/types';
import { useBoard } from '@/context/BoardContext';
import styles from './Card.module.scss';

interface CardProps {
  card: CardType;
  listId: string;
  onOpenModal: () => void;
}

const Card: React.FC<CardProps> = ({ card, listId, onOpenModal }) => {
  const { updateCardTitle, deleteCard } = useBoard();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(card.title);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: {
      type: 'card',
      card,
      listId,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  useEffect(() => {
    setTitle(card.title);
  }, [card.title]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSubmit = () => {
    const trimmedTitle = title.trim();
    if (trimmedTitle && trimmedTitle !== card.title) {
      updateCardTitle(listId, card.id, trimmedTitle);
    } else {
      setTitle(card.title);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    } else if (e.key === 'Escape') {
      setTitle(card.title);
      setIsEditing(false);
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteCard(listId, card.id);
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleCardClick = () => {
    if (!isEditing) {
      onOpenModal();
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${styles.card} ${isDragging ? styles.dragging : ''}`}
      onClick={handleCardClick}
      {...attributes}
      {...listeners}
    >
      {isEditing ? (
        <textarea
          ref={inputRef}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={handleSubmit}
          onKeyDown={handleKeyDown}
          className={styles.titleInput}
          onClick={(e) => e.stopPropagation()}
          aria-label="Card title"
        />
      ) : (
        <>
          <span className={styles.title}>{card.title}</span>
          <div className={styles.actions}>
            <button
              className={styles.actionBtn}
              onClick={handleEditClick}
              aria-label="Edit card"
              title="Edit"
            >
              ✏️
            </button>
            <button
              className={styles.actionBtn}
              onClick={handleDelete}
              aria-label="Delete card"
              title="Delete"
            >
              🗑️
            </button>
          </div>
          {card.comments.length > 0 && (
            <div className={styles.commentBadge}>
              💬 {card.comments.length}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Card;
