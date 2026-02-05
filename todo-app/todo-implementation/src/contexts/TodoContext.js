import React, { createContext, useContext, useReducer } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Actions
const ADD_TODO = 'ADD_TODO';
const UPDATE_TODO = 'UPDATE_TODO';
const DELETE_TODO = 'DELETE_TODO';
const SET_FILTER = 'SET_FILTER';
const CLEAR_COMPLETED = 'CLEAR_COMPLETED';

// Initial state
const initialState = {
  todos: [],
  filter: 'all'
};

// Reducer
const todoReducer = (state, action) => {
  switch (action.type) {
    case ADD_TODO:
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: Date.now().toString(),
            ...action.payload,
            createdAt: action.payload.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        ]
      };
    
    case UPDATE_TODO:
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id
            ? { ...action.payload, updatedAt: new Date().toISOString() }
            : todo
        )
      };
    
    case DELETE_TODO:
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload)
      };
    
    case SET_FILTER:
      return {
        ...state,
        filter: action.payload
      };
    
    case CLEAR_COMPLETED:
      return {
        ...state,
        todos: state.todos.filter(todo => !todo.completed)
      };
    
    default:
      return state;
  }
};

// Context
export const TodoContext = createContext();

// Provider
export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [storedState, setStoredState] = useLocalStorage('todos-app-state', initialState);

  // Sync state with localStorage
  React.useEffect(() => {
    if (JSON.stringify(state) !== JSON.stringify(storedState)) {
      setStoredState(state);
    }
  }, [state, storedState, setStoredState]);

  // Initialize from localStorage if needed
  React.useEffect(() => {
    if (storedState && JSON.stringify(state) === JSON.stringify(initialState)) {
      dispatch({ type: 'INITIALIZE', payload: storedState });
    }
  }, [storedState, state]);

  // Filter todos based on current filter
  const filteredTodos = state.todos.filter(todo => {
    if (state.filter === 'active') return !todo.completed;
    if (state.filter === 'completed') return todo.completed;
    return true; // 'all'
  });

  // Action creators
  const addTodo = (todoData) => {
    dispatch({ type: ADD_TODO, payload: todoData });
  };

  const updateTodo = (id, todoData) => {
    dispatch({ type: UPDATE_TODO, payload: { ...todoData, id } });
  };

  const deleteTodo = (id) => {
    dispatch({ type: DELETE_TODO, payload: id });
  };

  const setFilter = (filter) => {
    dispatch({ type: SET_FILTER, payload: filter });
  };

  const clearCompleted = () => {
    dispatch({ type: CLEAR_COMPLETED });
  };

  const value = {
    todos: state.todos,
    filteredTodos,
    filter: state.filter,
    addTodo,
    updateTodo,
    deleteTodo,
    setFilter,
    clearCompleted
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
};