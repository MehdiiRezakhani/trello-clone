'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useBoard } from '@/context/BoardContext';
import styles from './Header.module.scss';

const Header: React.FC = () => {
  const { board, updateBoardTitle } = useBoard();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(board.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTitle(board.title);
  }, [board.title]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSubmit = () => {
    const trimmedTitle = title.trim();
    if (trimmedTitle && trimmedTitle !== board.title) {
      updateBoardTitle(trimmedTitle);
    } else {
      setTitle(board.title);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    } else if (e.key === 'Escape') {
      setTitle(board.title);
      setIsEditing(false);
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleSubmit}
            onKeyDown={handleKeyDown}
            className={styles.titleInput}
            aria-label="Board title"
          />
        ) : (
          <h1
            className={styles.title}
            onClick={() => setIsEditing(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setIsEditing(true)}
          >
            {board.title}
          </h1>
        )}
      </div>
    </header>
  );
};

export default Header;
