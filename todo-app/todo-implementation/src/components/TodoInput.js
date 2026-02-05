import React, { useState, useContext } from 'react';
import { TodoContext } from '../contexts/TodoContext';

const TodoInput = () => {
  const [inputValue, setInputValue] = useState('');
  const { addTodo } = useContext(TodoContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addTodo({
        title: inputValue.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      });
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-input-form">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="What needs to be done?"
        className="todo-input"
      />
      <button type="submit" className="todo-add-btn">Add</button>
    </form>
  );
};

export default TodoInput;