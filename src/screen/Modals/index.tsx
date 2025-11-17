import { Modal as AntdModal } from "antd";
import React from "react";

type ModalProps = {
  title?: string;
  isModalOpen: boolean;
  onOk: () => void;
  onCancel: () => void;
  children?: React.ReactNode;
  inputError?: boolean;
};

const Modal: React.FC<ModalProps> = ({
  title,
  isModalOpen,
  onOk,
  onCancel,
  children,
  inputError,
}) => {
  return (
    <AntdModal
      title={title}
      closable={{ "aria-label": "Custom Close Button" }}
      open={isModalOpen}
      onOk={onOk}
      onCancel={onCancel}
      okText="Подтвердить"
      cancelText="Отмена"
      okButtonProps={{
        disabled: inputError ? true : false,
    }}
    >
      {children}
    </AntdModal>
  );
};

export default Modal;