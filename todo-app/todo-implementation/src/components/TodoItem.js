import React, { useState, useContext } from 'react';
import { TodoContext } from '../contexts/TodoContext';

const TodoItem = ({ todo }) => {
  const { updateTodo, deleteTodo } = useContext(TodoContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);

  const handleToggle = () => {
    updateTodo(todo.id, { ...todo, completed: !todo.completed });
  };

  const handleDelete = () => {
    deleteTodo(todo.id);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditText(todo.title);
  };

  const handleSave = () => {
    if (editText.trim()) {
      updateTodo(todo.id, { ...todo, title: editText.trim() });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.title);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          className="todo-checkbox"
        />
        
        {isEditing ? (
          <div className="todo-edit">
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleSave}
              autoFocus
              className="todo-edit-input"
            />
            <div className="todo-edit-actions">
              <button onClick={handleSave} className="btn-save">Save</button>
              <button onClick={handleCancel} className="btn-cancel">Cancel</button>
            </div>
          </div>
        ) : (
          <div className="todo-info">
            <span className="todo-title">{todo.title}</span>
            <div className="todo-actions">
              <button onClick={handleEdit} className="btn-edit">Edit</button>
              <button onClick={handleDelete} className="btn-delete">Delete</button>
            </div>
          </div>
        )}
      </div>
    </li>
  );
};

export default TodoItem;