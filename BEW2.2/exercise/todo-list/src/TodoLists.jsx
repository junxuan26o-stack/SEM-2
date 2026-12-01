import TodoItem from "./TodoItem";

export default function TodoList({
  todoList,
  toggleIsCompleted,
  DeleteTodo,
}) {
  return (
    <ul className="list-group">
      {todoList.map((task, index) => (
        <TodoItem
          key={index}
          {...task}
          toggleIsCompletedFromTodoItem={toggleIsCompleted}
          toggleIsDeletedFromTodoItem={DeleteTodo}
        />
      ))}
    </ul>
  );
}
