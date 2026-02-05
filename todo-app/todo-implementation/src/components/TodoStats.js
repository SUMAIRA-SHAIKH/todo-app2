import React, { useContext } from 'react';
import { TodoContext } from '../contexts/TodoContext';

const TodoStats = () => {
  const { todos, clearCompleted, filter } = useContext(TodoContext);
  
  const activeCount = todos.filter(todo => !todo.completed).length;
  const completedCount = todos.filter(todo => todo.completed).length;

  return (
    <div className="todo-stats">
      <div className="stats-summary">
        <span>Total: {todos.length}</span>
        <span>Active: {activeCount}</span>
        <span>Completed: {completedCount}</span>
      </div>
      
      {completedCount > 0 && filter !== 'completed' && (
        <button onClick={clearCompleted} className="clear-completed-btn">
          Clear Completed ({completedCount})
        </button>
      )}
    </div>
  );
};

export default TodoStats;