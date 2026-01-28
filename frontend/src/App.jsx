import React from 'react';
import NotesPage from './pages/NotesPage';

// The main App component acting as a container.
function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <NotesPage />
    </div>
  );
}

export default App;
