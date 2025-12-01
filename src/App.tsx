import React from 'react';
import ChatWindow from './components/ChatWindow';
import FileViewer from './components/FileViewer';
import './App.css';

function App() {
  return (
    <div className="app">
      <div className="app-container">
        <div className="chat-panel">
          <ChatWindow />
        </div>
        <div className="file-panel">
          <FileViewer />
        </div>
      </div>
    </div>
  );
}

export default App;
