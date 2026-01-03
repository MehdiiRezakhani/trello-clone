'use client';

import React, { useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
  DragOverlay,
} from '@dnd-kit/core';
import {
  SortableContext,
  horizontalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { Card as CardType } from '@/types';
import { useBoard } from '@/context/BoardContext';
import List from '@/components/List';
import AddList from '@/components/AddList';
import CardModal from '@/components/CardModal';
import styles from './Board.module.scss';

const Board: React.FC = () => {
  const { board, reorderLists, moveCard } = useBoard();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeType, setActiveType] = useState<'list' | 'card' | null>(null);
  const [selectedCard, setSelectedCard] = useState<CardType | null>(null);
  const [selectedListId, setSelectedListId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const activeData = active.data.current;

    setActiveId(active.id as string);
    setActiveType(activeData?.type || null);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeData = active.data.current;
    const overData = over.data.current;

    // Only handle card movements
    if (activeData?.type !== 'card') return;

    const activeListId = activeData.listId;
    let overListId: string;

    if (overData?.type === 'card') {
      overListId = overData.listId;
    } else if (overData?.type === 'list') {
      overListId = over.id as string;
    } else {
      return;
    }

    // If moving to a different list
    if (activeListId !== overListId) {
      const overList = board.lists.find((l) => l.id === overListId);
      if (!overList) return;

      let newIndex = overList.cards.length;

      if (overData?.type === 'card') {
        const overCardIndex = overList.cards.findIndex((c) => c.id === over.id);
        newIndex = overCardIndex >= 0 ? overCardIndex : overList.cards.length;
      }

      moveCard(activeListId, overListId, active.id as string, newIndex);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);
    setActiveType(null);

    if (!over) return;

    const activeData = active.data.current;
    const overData = over.data.current;

    // Handle list reordering
    if (activeData?.type === 'list' && overData?.type === 'list') {
      if (active.id !== over.id) {
        const oldIndex = board.lists.findIndex((l) => l.id === active.id);
        const newIndex = board.lists.findIndex((l) => l.id === over.id);
        const newLists = arrayMove(board.lists, oldIndex, newIndex);
        reorderLists(newLists);
      }
      return;
    }

    // Handle card reordering within the same list
    if (activeData?.type === 'card' && overData?.type === 'card') {
      const activeListId = activeData.listId;
      const overListId = overData.listId;

      if (activeListId === overListId && active.id !== over.id) {
        const list = board.lists.find((l) => l.id === activeListId);
        if (!list) return;

        const oldIndex = list.cards.findIndex((c) => c.id === active.id);
        const newIndex = list.cards.findIndex((c) => c.id === over.id);

        if (oldIndex !== newIndex) {
          moveCard(activeListId, activeListId, active.id as string, newIndex);
        }
      }
    }
  };

  const handleOpenCardModal = (card: CardType, listId: string) => {
    setSelectedCard(card);
    setSelectedListId(listId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCard(null);
    setSelectedListId(null);
  };

  // Find the current card data for the modal (in case it was updated)
  const currentCard = selectedCard
    ? board.lists
        .find((l) => l.id === selectedListId)
        ?.cards.find((c) => c.id === selectedCard.id) || null
    : null;

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className={styles.board}>
          <SortableContext
            items={board.lists.map((list) => list.id)}
            strategy={horizontalListSortingStrategy}
          >
            {board.lists.map((list) => (
              <List
                key={list.id}
                list={list}
                onOpenCardModal={handleOpenCardModal}
              />
            ))}
          </SortableContext>
          <AddList />
        </div>

        <DragOverlay>
          {activeId && activeType === 'list' && (
            <div className={styles.dragOverlay}>
              {board.lists.find((l) => l.id === activeId)?.title}
            </div>
          )}
        </DragOverlay>
      </DndContext>

      <CardModal
        card={currentCard}
        listId={selectedListId}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
};

export default Board;
