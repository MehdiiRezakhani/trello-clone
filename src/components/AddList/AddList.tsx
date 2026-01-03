'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useBoard } from '@/context/BoardContext';
import styles from './AddList.module.scss';

const AddList: React.FC = () => {
  const { addList } = useBoard();
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isAdding && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isAdding]);

  const handleSubmit = () => {
    const trimmedTitle = title.trim();
    if (trimmedTitle) {
      addList(trimmedTitle);
      setTitle('');
    }
    setIsAdding(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    } else if (e.key === 'Escape') {
      setTitle('');
      setIsAdding(false);
    }
  };

  if (!isAdding) {
    return (
      <button className={styles.addListBtn} onClick={() => setIsAdding(true)}>
        + Add another list
      </button>
    );
  }

  return (
    <div className={styles.addListForm}>
      <input
        ref={inputRef}
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Enter list title..."
        className={styles.input}
        aria-label="List title"
      />
      <div className={styles.actions}>
        <button className={styles.submitBtn} onClick={handleSubmit}>
          Add List
        </button>
        <button
          className={styles.cancelBtn}
          onClick={() => {
            setTitle('');
            setIsAdding(false);
          }}
          aria-label="Cancel"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default AddList;
