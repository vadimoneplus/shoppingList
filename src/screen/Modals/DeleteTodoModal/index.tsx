import { Modal } from "antd";
import React from "react";

type ModalProps = {
  title?: string;
  item: { title: string };
  isModalOpen: boolean;
  onDelete: () => void;
  handleCancel: () => void;
};

const DeleteTodoModal: React.FC<ModalProps> = ({
  title,
  isModalOpen,
  onDelete,
  handleCancel,
  item
}) => {
  return (
    <Modal
      title={title}
      closable={{ 'aria-label': 'Custom Close Button' }}
      open={isModalOpen}
      onOk={onDelete}
      onCancel={handleCancel}
      okType='danger'
      okText="Удалить"
      cancelText="Отмена"
    >
      {item.title}
    </Modal>
  );
};

export default DeleteTodoModal;
