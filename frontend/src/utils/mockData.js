// Mock data for shopping list app
const STORAGE_KEY = 'shopping_list_data';

const initialData = {
  categories: [
    { id: "work", name: "Work", color: "hsl(210, 65%, 55%)" },
    { id: "personal", name: "Personal", color: "hsl(150, 65%, 55%)" },
    { id: "wishlist", name: "Wishlist", color: "hsl(280, 65%, 55%)" }
  ],
  items: [
    {
      id: "1",
      text: "Water bottles",
      completed: true,
      categoryId: "personal",
      createdAt: "2024-07-29T10:00:00Z",
      completedAt: "2024-07-29T15:30:00Z"
    },
    {
      id: "2", 
      text: "Notebooks",
      completed: true,
      categoryId: "work",
      createdAt: "2024-08-17T09:00:00Z",
      completedAt: "2024-08-17T14:20:00Z"
    },
    {
      id: "3",
      text: "Sesame oil",
      completed: true,
      categoryId: "personal", 
      createdAt: "2024-08-18T11:00:00Z",
      completedAt: "2024-08-18T16:45:00Z"
    },
    {
      id: "4",
      text: "Office supplies",
      completed: false,
      categoryId: "work",
      createdAt: "2024-08-20T08:00:00Z",
      completedAt: null
    },
    {
      id: "5",
      text: "New headphones",
      completed: false,
      categoryId: "wishlist",
      createdAt: "2024-08-21T12:00:00Z", 
      completedAt: null
    }
  ]
};

export const mockData = {
  getData: () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : initialData;
    } catch (error) {
      console.error('Error loading data from localStorage:', error);
      return initialData;
    }
  },

  saveData: (data) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data to localStorage:', error);
    }
  },

  clearData: () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing data from localStorage:', error);
    }
  }
};

export const saveMockData = mockData.saveData;