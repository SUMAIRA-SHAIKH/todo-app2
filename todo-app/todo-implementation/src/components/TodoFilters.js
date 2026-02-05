import React, { useContext } from 'react';
import { TodoContext } from '../contexts/TodoContext';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' }
];

const TodoFilters = () => {
  const { filter, setFilter } = useContext(TodoContext);

  return (
    <div className="todo-filters">
      {FILTERS.map(({ key, label }) => (
        <button
          key={key}
          className={`filter-btn ${filter === key ? 'active' : ''}`}
          onClick={() => setFilter(key)}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default TodoFilters;