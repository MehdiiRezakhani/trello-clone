// Core data types for Trello Clone

export interface Comment {
  id: string;
  text: string;
  createdAt: string;
}

export interface Card {
  id: string;
  title: string;
  comments: Comment[];
  createdAt: string;
}

export interface List {
  id: string;
  title: string;
  cards: Card[];
}

export interface Board {
  id: string;
  title: string;
  lists: List[];
}

// Action types for state management
export type BoardAction =
  | { type: 'SET_BOARD'; payload: Board }
  | { type: 'UPDATE_BOARD_TITLE'; payload: string }
  | { type: 'ADD_LIST'; payload: List }
  | { type: 'DELETE_LIST'; payload: string }
  | { type: 'UPDATE_LIST_TITLE'; payload: { listId: string; title: string } }
  | { type: 'REORDER_LISTS'; payload: List[] }
  | { type: 'ADD_CARD'; payload: { listId: string; card: Card } }
  | { type: 'DELETE_CARD'; payload: { listId: string; cardId: string } }
  | { type: 'UPDATE_CARD_TITLE'; payload: { listId: string; cardId: string; title: string } }
  | { type: 'MOVE_CARD'; payload: { fromListId: string; toListId: string; cardId: string; newIndex: number } }
  | { type: 'ADD_COMMENT'; payload: { listId: string; cardId: string; comment: Comment } };
