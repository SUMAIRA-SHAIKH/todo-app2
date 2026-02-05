import React, { useContext } from 'react';
import TodoItem from './TodoItem';
import { TodoContext } from '../contexts/TodoContext';

const TodoList = () => {
  const { filteredTodos } = useContext(TodoContext);

  if (filteredTodos.length === 0) {
    return <div className="todo-empty">No tasks found. Add a new task to get started!</div>;
  }

  return (
    <ul className="todo-list">
      {filteredTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
};

export default TodoList;