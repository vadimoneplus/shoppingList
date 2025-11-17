import React, { useEffect, useRef, useState } from "react";
// import Modal from "../../Modals";
import { Input, Modal, type InputRef } from "antd";
import type { Item } from "../../../types/types";

type ModalProps = {
  title?: string;
  item: Item;
  isModalOpen: boolean;
  onUpdate: (id: string, updatedTitle: string) => void;
  handleCancel: () => void;
};

const EditTodoModal: React.FC<ModalProps> = ({
  isModalOpen,
  onUpdate,
  handleCancel,
  title,
  item,
}) => {
  const [updatedTitle, setUpdateTitle] = useState(item.title);
  const inputError = updatedTitle.trim() === "";
  const inputRef = useRef<InputRef>(null);
  
  const handleOk = () => {
    if (inputError) {
      return;
    }
    onUpdate(item.id,updatedTitle.trim());
  }

  const onCancel = () => {
    setUpdateTitle(item.title);
    handleCancel();
  }

  // фокусируем после рендера, когда модал открыт
  useEffect(() => {
    if (isModalOpen) {
      inputRef.current?.focus({ cursor: 'end' });
    }
  }, [isModalOpen]);

  return (
    <Modal
      title={title}
      closable={{ 'aria-label': 'Custom Close Button' }}
      open={isModalOpen}
      onOk={handleOk}
      onCancel={onCancel}
      okText="Сохранить"
      cancelText="Отмена"
      okButtonProps={{
        disabled: inputError ? true : false,
      }}
    >
      <Input
        ref={inputRef}
          value={updatedTitle}
          onChange={(e) => setUpdateTitle(e.target.value)}
          placeholder="Добавить продукт..."
          onPressEnter={handleOk}
          style={{
            fontSize: "16px",
            borderColor: inputError ? "red" : undefined,
          }}
        />
    </Modal>
  );
};

export default EditTodoModal;
