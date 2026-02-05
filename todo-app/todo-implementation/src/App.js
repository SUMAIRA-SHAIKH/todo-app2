import React from 'react';
import TodoList from './components/TodoList';
import TodoInput from './components/TodoInput';
import TodoFilters from './components/TodoFilters';
import TodoStats from './components/TodoStats';
import './styles/App.css';

const App = () => {
  return (
    <div className="todo-app">
      <header className="todo-header">
        <h1>Todo App</h1>
      </header>
      
      <main className="todo-main">
        <TodoInput />
        <TodoFilters />
        <TodoList />
        <TodoStats />
      </main>
    </div>
  );
};

export default App;