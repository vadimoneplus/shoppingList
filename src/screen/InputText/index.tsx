import { Button, Input } from 'antd';
import React, { useEffect } from 'react';

type InputItemProps = {
  newItem: string;
  setNewItem: (value: string) => void;
  addItem: () => void;
  errorInput: boolean;
  setErrorInput: (value: boolean) => void;
};
const InputText: React.FC<InputItemProps> = ({ newItem, setNewItem, addItem, errorInput, setErrorInput }) => {
  useEffect(() => {
    if (newItem.trim()) {
      setErrorInput(false);
    }
  }, [newItem, setErrorInput]);
  return (
    <div style={{ marginBottom: "20px" }}>
      <Input
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        placeholder="Добавить продукт..."
        onPressEnter={addItem}
        style={{
          fontSize: "20px",
          borderColor: errorInput ? 'red' : undefined,
        }}
      />

      <Button onClick={addItem} style={{ marginTop: "10px", fontSize: "20px" , padding: "20px"}} danger={errorInput}>
        Добавить
      </Button>
    </div>
  );
};

export default InputText;