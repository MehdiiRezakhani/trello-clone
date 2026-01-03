import { Board } from '@/types';

const STORAGE_KEY = 'trello-clone-board';

// Use static IDs and dates for default board to prevent hydration mismatches
export const getDefaultBoard = (): Board => ({
  id: 'default-board-id',
  title: 'Demo Board',
  lists: [
    {
      id: 'default-list-1',
      title: 'To Do',
      cards: [
        {
          id: 'default-card-1',
          title: 'Task 1',
          comments: [],
          createdAt: '2024-01-01T00:00:00.000Z',
        },
        {
          id: 'default-card-2',
          title: 'Task 2',
          comments: [],
          createdAt: '2024-01-01T00:00:00.000Z',
        },
      ],
    },
    {
      id: 'default-list-2',
      title: 'In Progress',
      cards: [
        {
          id: 'default-card-3',
          title: 'Working on feature',
          comments: [],
          createdAt: '2024-01-01T00:00:00.000Z',
        },
      ],
    },
    {
      id: 'default-list-3',
      title: 'Done',
      cards: [],
    },
  ],
});

export const loadBoard = (): Board => {
  if (typeof window === 'undefined') {
    return getDefaultBoard();
  }
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading board from localStorage:', error);
  }
  
  return getDefaultBoard();
};

export const saveBoard = (board: Board): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
  } catch (error) {
    console.error('Error saving board to localStorage:', error);
  }
};
