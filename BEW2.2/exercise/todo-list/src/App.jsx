import { useState } from "react";
import AddTodoForm from "./AddToDoForm";
import TodoList from "./TodoLists";
function App() {
  // convert to useState
  const [todos, setTodos] = useState([
    {
      id: 1,
      label: "Task 1",
      isCompleted: true,
    },
    {
      id: 2,
      label: "Task 2",
      isCompleted: false,
    },
    {
      id: 3,
      label: "Task 3",
      isCompleted: false,
    },
  ]);

  const toggleIsComplete = (clickedId) => {
    setTodos(
      todos.map((todo) => {
        return todo.id === clickedId
          ? { ...todo, isCompleted: !todo.isCompleted }
          : todo;
      }),
    );
  };

  const DeleteTodo = (clickedId) => {
    setTodos(
      todos.filter((todo) => {
        return todo.id !== clickedId;
      }),
    );
  };

  // create one more useState variable named 'newTodo', the default value is an empty string
  const [newTodo, setNewTodo] = useState("");

  const addTodo = () => {
    const sampleNewTodo = {
      label: "Task 4",
      isCompleted: false,
    };
    setTodos([...todos, sampleNewTodo]);
  };

  // Step 7
  const addNewTodo = (newTodo) => {
    setTodos([...todos, newTodo]);
  };
  return (
    <div
      className="card rounded shadow-sm"
      style={{
        maxWidth: "500px",
        margin: "60px auto",
      }}
    >
      <div className="card-body">
        <h3 className="card-title mb-3">My Todo List</h3>
        <TodoList
          todoList={todos}
          toggleIsCompleted={toggleIsComplete}
          DeleteTodo={DeleteTodo}
        />
        {/*         Step 5        Step 6 */}
        <AddTodoForm addNewTodo={addNewTodo} />
        {/* <button onClick={addTodo}>Add ToDo</button> */}
      </div>
    </div>
  );
}

export default App;
