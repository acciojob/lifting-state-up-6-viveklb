
import React, { useState } from "react";
import './../styles/App.css';
import TodoList from "./TodoList";

const App = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Build a todo list", completed: false },
    { id: 3, text: "Practice lifting state up", completed: false },
  ]);

  const handleComplete = (todoId) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === todoId ? { ...todo, completed: true } : todo
      )
    );
  };

  return (
    <div>
        {/* Do not remove the main div */}
        <TodoList todos={todos} handleComplete={handleComplete} />
    </div>
  )
}

export default App
