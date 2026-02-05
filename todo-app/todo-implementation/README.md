# Todo App

A simple, user-friendly todo application that allows users to manage their tasks efficiently. The app focuses on core functionality while maintaining a clean, responsive interface.

## Features

- Add new tasks with title
- Mark tasks as complete/incomplete
- Edit existing tasks
- Delete tasks
- Filter tasks (all, active, completed)
- Clear completed tasks
- Data persistence using localStorage
- Responsive design for all device sizes

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository or copy the source files
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running the Application

To start the development server:

```bash
npm start
```

The application will be available at `http://localhost:3000`.

### Building for Production

To create a production build:

```bash
npm run build
```

## Architecture

The application follows a component-based architecture using React:

- `App.js`: Main application component
- `components/`: Reusable UI components
  - `TodoInput.js`: Component for adding new todos
  - `TodoItem.js`: Component representing individual todo items
  - `TodoList.js`: Component for displaying the list of todos
  - `TodoFilters.js`: Component for filtering todos
  - `TodoStats.js`: Component for showing statistics
- `contexts/`: React contexts for state management
  - `TodoContext.js`: Context for managing todo state
- `hooks/`: Custom React hooks
  - `useLocalStorage.js`: Hook for interacting with localStorage
- `styles/`: CSS files for styling

## State Management

The application uses React's Context API combined with useReducer for state management. Todos are persisted in localStorage to maintain data between sessions.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.