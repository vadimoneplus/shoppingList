import TodoList from "./screen/TodoList";
import InputItem from "./screen/InputText";
import { useTodo } from "./hooks/useTodo";

const App = () => {
  const {
    addItem,
    deleteItem,
    items,
    newItem,
    setNewItem,
    toggleItem,
    editItem,
    errorInput,
    setErrorInput,
  } = useTodo();

  return (
    <div style={{ padding: "10px", maxWidth: "400px", margin: "0 auto" }}>
      <div style={{ padding: '10px'}}>
        <h1 style={{ textAlign: "center" }}>🛒 Список покупок</h1>
        <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
          {new Date().toLocaleDateString("ru-RU", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </h3>
        <p >
          Completed: {items.filter((item) => item.completed).length}/
          {items.length}
        </p>
      </div>
      <InputItem
        newItem={newItem}
        setNewItem={setNewItem}
        addItem={addItem}
        errorInput={errorInput}
        setErrorInput={setErrorInput}
      />
      <TodoList
        items={items}
        toggleItem={toggleItem}
        deleteItem={deleteItem}
        editItem={editItem}
      />
    </div>
  );
};

export default App;
