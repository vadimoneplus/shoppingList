import { useState } from "react";
import type { Item } from "../types/types";
import { useLocalStorage } from "./useLocalSorage";

export const useTodo = () => {
  const [items, setItems] = useLocalStorage<Item[]>("shoppingList", []);
  const [newItem, setNewItem] = useState("");
  const [errorInput, setErrorInput] = useState(false);

  const addItem = () => {
    if (newItem.trim()) {
      const newItemObj: Item = {
        id: Date.now().toString(),
        title: newItem.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setItems([newItemObj, ...items]);
      setNewItem("");
    } else {
      setErrorInput(true);
    }
  };

  const toggleItem = (id: string) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const editItem = (id: string, updatedTitle: string) => {
      setItems(
        items.map((item) =>
          item.id === id ? { ...item, title: updatedTitle, completed:false } : item
        )
      );
  }
  return { addItem, deleteItem, items, newItem, setNewItem, toggleItem, errorInput, setErrorInput, editItem };
}