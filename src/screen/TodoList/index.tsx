import React from 'react';
import TodoItem from '../TodoItem';
import type { Item } from '../../types/types';

type ListProps = {
  items: Item[];
  toggleItem: (id: string) => void;
  deleteItem: (id: string) => void;
  editItem: (id: string, updatedTitle: string) => void;
};

const TodoList: React.FC<ListProps> = ({ items, toggleItem, deleteItem, editItem }) => {
  return (
    <div>
      {items.map((item) => (
        <TodoItem key={item.id} item={item} toggleItem={toggleItem} deleteItem={deleteItem} editItem={editItem} />
      ))}
    </div>
  );
};


export default TodoList;