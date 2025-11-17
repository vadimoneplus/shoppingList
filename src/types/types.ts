export type Item = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
};

export type ShoppingItem = {
  id: string;
  title: string;
  items: Item[];
  completed: boolean;
  createdAt: string;
};