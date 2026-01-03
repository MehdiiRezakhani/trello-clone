'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useSortable, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { List as ListType, Card as CardType } from '@/types';
import { useBoard } from '@/context/BoardContext';
import Card from '@/components/Card';
import styles from './List.module.scss';

interface ListProps {
  list: ListType;
  onOpenCardModal: (card: CardType, listId: string) => void;
}

const List: React.FC<ListProps> = ({ list, onOpenCardModal }) => {
  const { updateListTitle, deleteList, addCard } = useBoard();
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [title, setTitle] = useState(list.title);
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');
  const titleInputRef = useRef<HTMLInputElement>(null);
  const cardInputRef = useRef<HTMLTextAreaElement>(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: list.id,
    data: {
      type: 'list',
      list,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  useEffect(() => {
    setTitle(list.title);
  }, [list.title]);

  useEffect(() => {
    if (isEditingTitle && titleInputRef.current) {
      titleInputRef.current.focus();
      titleInputRef.current.select();
    }
  }, [isEditingTitle]);

  useEffect(() => {
    if (isAddingCard && cardInputRef.current) {
      cardInputRef.current.focus();
    }
  }, [isAddingCard]);

  const handleTitleSubmit = () => {
    const trimmedTitle = title.trim();
    if (trimmedTitle && trimmedTitle !== list.title) {
      updateListTitle(list.id, trimmedTitle);
    } else {
      setTitle(list.title);
    }
    setIsEditingTitle(false);
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTitleSubmit();
    } else if (e.key === 'Escape') {
      setTitle(list.title);
      setIsEditingTitle(false);
    }
  };

  const handleAddCard = () => {
    const trimmedTitle = newCardTitle.trim();
    if (trimmedTitle) {
      addCard(list.id, trimmedTitle);
      setNewCardTitle('');
    }
    setIsAddingCard(false);
  };

  const handleCardKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddCard();
    } else if (e.key === 'Escape') {
      setNewCardTitle('');
      setIsAddingCard(false);
    }
  };

  return (
    <div ref={setNodeRef} style={style} className={styles.list}>
      <div className={styles.header} {...attributes} {...listeners}>
        {isEditingTitle ? (
          <input
            ref={titleInputRef}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleTitleSubmit}
            onKeyDown={handleTitleKeyDown}
            className={styles.titleInput}
            aria-label="List title"
          />
        ) : (
          <h3
            className={styles.title}
            onClick={() => setIsEditingTitle(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(true)}
          >
            {list.title}
          </h3>
        )}
        <button
          className={styles.deleteBtn}
          onClick={() => deleteList(list.id)}
          aria-label="Delete list"
          title="Delete list"
        >
          ×
        </button>
      </div>

      <div className={styles.cards}>
        <SortableContext
          items={list.cards.map((card) => card.id)}
          strategy={verticalListSortingStrategy}
        >
          {list.cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              listId={list.id}
              onOpenModal={() => onOpenCardModal(card, list.id)}
            />
          ))}
        </SortableContext>
      </div>

      {isAddingCard ? (
        <div className={styles.addCardForm}>
          <textarea
            ref={cardInputRef}
            value={newCardTitle}
            onChange={(e) => setNewCardTitle(e.target.value)}
            onKeyDown={handleCardKeyDown}
            placeholder="Enter a title for this card..."
            className={styles.cardInput}
            aria-label="New card title"
          />
          <div className={styles.addCardActions}>
            <button className={styles.addBtn} onClick={handleAddCard}>
              Add Card
            </button>
            <button
              className={styles.cancelBtn}
              onClick={() => {
                setNewCardTitle('');
                setIsAddingCard(false);
              }}
              aria-label="Cancel"
            >
              ×
            </button>
          </div>
        </div>
      ) : (
        <button
          className={styles.addCardBtn}
          onClick={() => setIsAddingCard(true)}
        >
          + Add a card
        </button>
      )}
    </div>
  );
};

export default List;
