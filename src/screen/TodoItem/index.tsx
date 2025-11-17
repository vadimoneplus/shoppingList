import React, { useState } from "react";
import { Button, Checkbox } from "antd";
import type { Item } from "../../types/types";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import DeleteTodoModal from "../Modals/DeleteTodoModal";
import EditTodoModal from "../Modals/EditTodoModal";

type ItemProps = {
  item: Item;
  toggleItem: (id: string) => void;
  deleteItem: (id: string) => void;
  editItem: (id: string, updatedTitle: string) => void;
};

const TodoItem: React.FC<ItemProps> = ({ item, toggleItem, deleteItem, editItem }) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const onPressDelete = () => {
    setIsDeleteModalOpen(true);
  };

  const onPressEdit = () => {
    setIsEditModalOpen(true);
  };

  const onConfirmDelete = () => {
    deleteItem(item.id);
    setIsDeleteModalOpen(false);
  };

  const onConfirmEdit = (id: string, updatedTitle: string) => {
    editItem(id, updatedTitle);
    setIsEditModalOpen(false);
  };

  return (
    <div
      key={item.id}
      style={{
        display: "flex",
        alignItems: "center",
        marginBottom: "10px",
        padding: "10px",
        border: "1px solid #eee",
        borderRadius: "5px",
        backgroundColor: "#fff",
        opacity: item.completed ? 0.5 : 1,
      }}
    >
      <Checkbox
        checked={item.completed}
        onChange={() => toggleItem(item.id)}
        style={{ marginRight: "10px" }}
      />
      <span
      onClick={() => toggleItem(item.id)}
        style={{
          flex: 1,
          textDecoration: item.completed ? "line-through" : "none",
          fontSize: "20px",
        }}
      >
        {item.title}
      </span>
      <div style={{ display: "flex", gap: "8px" }}>
        <Button onClick={onPressEdit}>
          <EditOutlined />
        </Button>
        <Button onClick={onPressDelete} danger>
          <DeleteOutlined />
        </Button>
      </div>
      <EditTodoModal
        title='Редактировать продукт'
        isModalOpen={isEditModalOpen}
        handleCancel={()=>setIsEditModalOpen(false)}
        onUpdate={(id,updatedTitle) => onConfirmEdit(id, updatedTitle)}
        item={item}
      />
        


      <DeleteTodoModal
        title='Удалить продукт?'
        isModalOpen={isDeleteModalOpen}
        handleCancel={()=>setIsDeleteModalOpen(false)}
        onDelete={onConfirmDelete}
        item={item}
      />
    </div>
  );
};

export default TodoItem;
