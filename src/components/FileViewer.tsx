import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { File, Folder, FolderOpen, ChevronRight, ChevronDown } from 'lucide-react';
import './FileViewer.css';

export interface FileNode {
  name: string;
  type: 'file' | 'directory';
  path: string;
  content?: string;
  children?: FileNode[];
  isOpen?: boolean;
}

const FileViewer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);
  const [fileTree, setFileTree] = useState<FileNode[]>([
    {
      name: 'src',
      type: 'directory',
      path: '/src',
      isOpen: true,
      children: [
        {
          name: 'components',
          type: 'directory',
          path: '/src/components',
          isOpen: true,
          children: [
            {
              name: 'ChatWindow.tsx',
              type: 'file',
              path: '/src/components/ChatWindow.tsx',
              content: `import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Play } from 'lucide-react';
import './ChatWindow.css';

export interface Message {
  id: string;
  type: 'reasoning' | 'assistant';
  content: string;
  isStreaming?: boolean;
  timestamp: Date;
}

const ChatWindow: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isAtBottom, setIsAtBottom] = useState(true);
  
  // Token streaming simulation
  const addStreamingMessage = (messageData: Omit<Message, 'id' | 'timestamp'>) => {
    const messageId = Date.now().toString();
    const fullContent = messageData.content;
    
    const newMessage: Message = {
      ...messageData,
      id: messageId,
      content: '',
      isStreaming: true,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, newMessage]);
    
    // Simulate character-by-character streaming
    let currentIndex = 0;
    const streamInterval = setInterval(() => {
      if (currentIndex < fullContent.length) {
        const chunkSize = Math.floor(Math.random() * 3) + 1;
        currentIndex += chunkSize;
        
        setMessages(prev => 
          prev.map(msg => 
            msg.id === messageId 
              ? { ...msg, content: fullContent.slice(0, currentIndex) }
              : msg
          )
        );
      } else {
        setMessages(prev => 
          prev.map(msg => 
            msg.id === messageId 
              ? { ...msg, isStreaming: false }
              : msg
          )
        );
        clearInterval(streamInterval);
      }
    }, 50 + Math.random() * 100);
  };
  
  return (
    <div className="chat-window">
      {/* Chat implementation with scroll management */}
    </div>
  );
};

export default ChatWindow;`
            },
            {
              name: 'FileViewer.tsx',
              type: 'file',
              path: '/src/components/FileViewer.tsx',
              content: `import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { File, Folder } from 'lucide-react';
import './FileViewer.css';

const FileViewer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  
  return (
    <div className="file-viewer">
      <div className="file-sidebar">
        <div className="file-tree">
          {/* File tree implementation */}
        </div>
      </div>
      <div className="file-content">
        <Editor
          height="100%"
          theme="vs-dark"
          value={selectedFile?.content || '// Select a file to view'}
          options={{
            readOnly: true,
            minimap: { enabled: false },
            fontSize: 14,
          }}
        />
      </div>
    </div>
  );
};

export default FileViewer;`
            },
            {
              name: 'ChatWindow.css',
              type: 'file',
              path: '/src/components/ChatWindow.css',
              content: `.chat-window {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.message {
  padding: 1rem;
  margin: 0.5rem;
  border-radius: 8px;
  word-wrap: break-word;
}

.message.reasoning {
  background-color: #2a1f3d;
  border-left: 4px solid #9333ea;
}

.message.assistant {
  background-color: #1e3a5f;
  border-left: 4px solid #0066cc;
}

.streaming-cursor {
  animation: blink 1s infinite;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}`
            }
          ]
        },
        {
          name: 'App.tsx',
          type: 'file',
          path: '/src/App.tsx',
          content: `import React from 'react';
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

export default App;`
        },
        {
          name: 'App.css',
          type: 'file',
          path: '/src/App.css',
          content: `.app {
  height: 100vh;
  width: 100vw;
  overflow: hidden;
}

.app-container {
  display: flex;
  height: 100%;
  width: 100%;
}

.chat-panel {
  flex: 1;
  min-width: 400px;
  border-right: 1px solid #333;
  background-color: #1a1a1a;
}

.file-panel {
  flex: 1;
  min-width: 400px;
  background-color: #0f0f0f;
}`
        }
      ]
    },
    {
      name: 'package.json',
      type: 'file',
      path: '/package.json',
      content: `{
  "name": "agent-ui-assignment",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "@monaco-editor/react": "^4.6.0",
    "lucide-react": "^0.294.0"
  },
  "devDependencies": {
    "@types/react": "^19.2.5",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^5.1.1",
    "typescript": "~5.9.3",
    "vite": "^7.2.4"
  }
}`
    },
    {
      name: 'README.md',
      type: 'file',
      path: '/README.md',
      content: `# Agent UI Assignment

A modern agent frontend with streaming chat and file viewer.

## Features

- **Chat Window**: Token streaming, different message types, smart scroll management
- **File Viewer**: Directory navigation with Monaco Editor syntax highlighting
- **Responsive Design**: Works on desktop and mobile

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

## Architecture

- React 19 with TypeScript
- Monaco Editor for syntax highlighting
- Lucide React for icons
- Custom CSS with modern styling

## AI Use Disclosure

This project was built with AI assistance (GitHub Copilot) for:
- Component architecture and structure
- Styling and responsive design
- TypeScript type definitions
- Mock data generation

All code has been reviewed and tested for functionality.`
    }
  ]);

  const toggleDirectory = (path: string) => {
    const updateNode = (nodes: FileNode[]): FileNode[] => {
      return nodes.map(node => {
        if (node.path === path && node.type === 'directory') {
          return { ...node, isOpen: !node.isOpen };
        }
        if (node.children) {
          return { ...node, children: updateNode(node.children) };
        }
        return node;
      });
    };
    setFileTree(updateNode(fileTree));
  };

  const selectFile = (file: FileNode) => {
    if (file.type === 'file') {
      setSelectedFile(file);
    }
  };

  const getLanguage = (filename: string): string => {
    const ext = filename.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'tsx':
      case 'ts':
        return 'typescript';
      case 'js':
      case 'jsx':
        return 'javascript';
      case 'css':
        return 'css';
      case 'json':
        return 'json';
      case 'md':
        return 'markdown';
      case 'html':
        return 'html';
      case 'py':
        return 'python';
      default:
        return 'plaintext';
    }
  };

  const renderFileTree = (nodes: FileNode[], level: number = 0): React.ReactElement[] => {
    return nodes.map((node) => (
      <div key={node.path} className="file-node">
        <div
          className={`file-item ${selectedFile?.path === node.path ? 'selected' : ''}`}
          style={{ paddingLeft: `${level * 1.5}rem` }}
          onClick={() => {
            if (node.type === 'directory') {
              toggleDirectory(node.path);
            } else {
              selectFile(node);
            }
          }}
        >
          <div className="file-item-content">
            {node.type === 'directory' ? (
              <>
                <span className="file-icon">
                  {node.isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </span>
                <span className="file-icon">
                  {node.isOpen ? <FolderOpen size={16} /> : <Folder size={16} />}
                </span>
              </>
            ) : (
              <>
                <span className="file-icon file-spacer"></span>
                <span className="file-icon">
                  <File size={16} />
                </span>
              </>
            )}
            <span className="file-name">{node.name}</span>
          </div>
        </div>
        {node.type === 'directory' && node.isOpen && node.children && (
          <div className="file-children">
            {renderFileTree(node.children, level + 1)}
          </div>
        )}
      </div>
    ));
  };

  return (
    <div className="file-viewer">
      <div className="file-sidebar">
        <div className="file-sidebar-header">
          <h3>Files</h3>
        </div>
        <div className="file-tree">
          {renderFileTree(fileTree)}
        </div>
      </div>
      <div className="file-content">
        {selectedFile ? (
          <div className="file-content-container">
            <div className="file-content-header">
              <div className="file-path">
                <File size={16} />
                <span>{selectedFile.path}</span>
              </div>
            </div>
            <Editor
              height="calc(100% - 3rem)"
              language={getLanguage(selectedFile.name)}
              theme="vs-dark"
              value={selectedFile.content || ''}
              options={{
                readOnly: true,
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                roundedSelection: false,
                scrollBeyondLastLine: false,
                automaticLayout: true,
              }}
            />
          </div>
        ) : (
          <div className="file-content-placeholder">
            <div className="placeholder-content">
              <File size={64} />
              <h3>No file selected</h3>
              <p>Select a file from the sidebar to view its contents</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileViewer;