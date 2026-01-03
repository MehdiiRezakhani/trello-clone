'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Board, BoardAction, Card, Comment, List } from '@/types';
import { loadBoard, saveBoard, getDefaultBoard } from '@/utils/storage';
import { v4 as uuidv4 } from 'uuid';

interface BoardContextType {
  board: Board;
  updateBoardTitle: (title: string) => void;
  addList: (title: string) => void;
  deleteList: (listId: string) => void;
  updateListTitle: (listId: string, title: string) => void;
  reorderLists: (lists: List[]) => void;
  addCard: (listId: string, title: string) => void;
  deleteCard: (listId: string, cardId: string) => void;
  updateCardTitle: (listId: string, cardId: string, title: string) => void;
  moveCard: (fromListId: string, toListId: string, cardId: string, newIndex: number) => void;
  addComment: (listId: string, cardId: string, text: string) => void;
}

const BoardContext = createContext<BoardContextType | undefined>(undefined);

const boardReducer = (state: Board, action: BoardAction): Board => {
  switch (action.type) {
    case 'SET_BOARD':
      return action.payload;
    
    case 'UPDATE_BOARD_TITLE':
      return { ...state, title: action.payload };
    
    case 'ADD_LIST':
      return { ...state, lists: [...state.lists, action.payload] };
    
    case 'DELETE_LIST':
      return { ...state, lists: state.lists.filter(list => list.id !== action.payload) };
    
    case 'UPDATE_LIST_TITLE':
      return {
        ...state,
        lists: state.lists.map(list =>
          list.id === action.payload.listId
            ? { ...list, title: action.payload.title }
            : list
        ),
      };
    
    case 'REORDER_LISTS':
      return { ...state, lists: action.payload };
    
    case 'ADD_CARD':
      return {
        ...state,
        lists: state.lists.map(list =>
          list.id === action.payload.listId
            ? { ...list, cards: [...list.cards, action.payload.card] }
            : list
        ),
      };
    
    case 'DELETE_CARD':
      return {
        ...state,
        lists: state.lists.map(list =>
          list.id === action.payload.listId
            ? { ...list, cards: list.cards.filter(card => card.id !== action.payload.cardId) }
            : list
        ),
      };
    
    case 'UPDATE_CARD_TITLE':
      return {
        ...state,
        lists: state.lists.map(list =>
          list.id === action.payload.listId
            ? {
                ...list,
                cards: list.cards.map(card =>
                  card.id === action.payload.cardId
                    ? { ...card, title: action.payload.title }
                    : card
                ),
              }
            : list
        ),
      };
    
    case 'MOVE_CARD': {
      const { fromListId, toListId, cardId, newIndex } = action.payload;
      let movedCard: Card | undefined;
      
      const listsWithoutCard = state.lists.map(list => {
        if (list.id === fromListId) {
          const card = list.cards.find(c => c.id === cardId);
          if (card) movedCard = card;
          return { ...list, cards: list.cards.filter(c => c.id !== cardId) };
        }
        return list;
      });
      
      if (!movedCard) return state;
      
      return {
        ...state,
        lists: listsWithoutCard.map(list => {
          if (list.id === toListId) {
            const newCards = [...list.cards];
            newCards.splice(newIndex, 0, movedCard!);
            return { ...list, cards: newCards };
          }
          return list;
        }),
      };
    }
    
    case 'ADD_COMMENT':
      return {
        ...state,
        lists: state.lists.map(list =>
          list.id === action.payload.listId
            ? {
                ...list,
                cards: list.cards.map(card =>
                  card.id === action.payload.cardId
                    ? { ...card, comments: [...card.comments, action.payload.comment] }
                    : card
                ),
              }
            : list
        ),
      };
    
    default:
      return state;
  }
};

export const BoardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [board, dispatch] = useReducer(boardReducer, getDefaultBoard());
  const [isInitialized, setIsInitialized] = React.useState(false);
  const [isMounted, setIsMounted] = React.useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    setIsMounted(true);
    const savedBoard = loadBoard();
    dispatch({ type: 'SET_BOARD', payload: savedBoard });
    setIsInitialized(true);
  }, []);

  // Save to localStorage on changes
  useEffect(() => {
    if (isInitialized) {
      saveBoard(board);
    }
  }, [board, isInitialized]);

  // Prevent hydration mismatch by not rendering until mounted
  if (!isMounted) {
    return null;
  }

  const updateBoardTitle = (title: string) => {
    dispatch({ type: 'UPDATE_BOARD_TITLE', payload: title });
  };

  const addList = (title: string) => {
    const newList: List = {
      id: uuidv4(),
      title,
      cards: [],
    };
    dispatch({ type: 'ADD_LIST', payload: newList });
  };

  const deleteList = (listId: string) => {
    dispatch({ type: 'DELETE_LIST', payload: listId });
  };

  const updateListTitle = (listId: string, title: string) => {
    dispatch({ type: 'UPDATE_LIST_TITLE', payload: { listId, title } });
  };

  const reorderLists = (lists: List[]) => {
    dispatch({ type: 'REORDER_LISTS', payload: lists });
  };

  const addCard = (listId: string, title: string) => {
    const newCard: Card = {
      id: uuidv4(),
      title,
      comments: [],
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_CARD', payload: { listId, card: newCard } });
  };

  const deleteCard = (listId: string, cardId: string) => {
    dispatch({ type: 'DELETE_CARD', payload: { listId, cardId } });
  };

  const updateCardTitle = (listId: string, cardId: string, title: string) => {
    dispatch({ type: 'UPDATE_CARD_TITLE', payload: { listId, cardId, title } });
  };

  const moveCard = (fromListId: string, toListId: string, cardId: string, newIndex: number) => {
    dispatch({ type: 'MOVE_CARD', payload: { fromListId, toListId, cardId, newIndex } });
  };

  const addComment = (listId: string, cardId: string, text: string) => {
    const newComment: Comment = {
      id: uuidv4(),
      text,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_COMMENT', payload: { listId, cardId, comment: newComment } });
  };

  return (
    <BoardContext.Provider
      value={{
        board,
        updateBoardTitle,
        addList,
        deleteList,
        updateListTitle,
        reorderLists,
        addCard,
        deleteCard,
        updateCardTitle,
        moveCard,
        addComment,
      }}
    >
      {children}
    </BoardContext.Provider>
  );
};

export const useBoard = (): BoardContextType => {
  const context = useContext(BoardContext);
  if (!context) {
    throw new Error('useBoard must be used within a BoardProvider');
  }
  return context;
};
