import React, { useState, useEffect, useRef } from 'react';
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
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const mockMessages: Omit<Message, 'id' | 'timestamp'>[] = [
    {
      type: 'reasoning',
      content: 'I need to analyze the user\'s request for building a modern agent interface. Let me break this down: 1) Chat window with streaming, 2) File viewer with syntax highlighting, 3) Proper scroll management.',
    },
    {
      type: 'assistant',
      content: 'I\'ll help you build this modern agent frontend! The application will have a chat window on the left with token streaming and different message types, and a file viewer on the right with Monaco editor integration.',
    },
    {
      type: 'reasoning',
      content: 'For the technical implementation, I should use React with TypeScript for type safety, Monaco Editor for syntax highlighting, and implement proper scroll management with a "scroll to bottom" button.',
    },
    {
      type: 'assistant',
      content: 'Let me create the project structure with all the required components: ChatWindow for message handling, FileViewer for file navigation and display, and proper styling for a polished interface.',
    },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScroll = () => {
    if (!chatContainerRef.current) return;
    
    const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;
    const isNearBottom = scrollTop + clientHeight >= scrollHeight - 100;
    setIsAtBottom(isNearBottom);
  };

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

  const simulateNewMessage = () => {
    const randomMessage = mockMessages[Math.floor(Math.random() * mockMessages.length)];
    addStreamingMessage(randomMessage);
  };

  useEffect(() => {
    if (isAtBottom) {
      scrollToBottom();
    }
  }, [messages, isAtBottom]);

  useEffect(() => {
    const timer = setTimeout(() => {
      addStreamingMessage(mockMessages[0]);
      setTimeout(() => addStreamingMessage(mockMessages[1]), 3000);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h2>Agent Chat</h2>
        <button 
          className="simulate-btn" 
          onClick={simulateNewMessage}
          title="Simulate new message"
        >
          <Play size={16} />
          Simulate
        </button>
      </div>
      
      <div 
        className="messages-container" 
        ref={chatContainerRef}
        onScroll={handleScroll}
      >
        <div className="messages">
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.type}`}>
              <div className="message-header">
                <span className="message-type">
                  {message.type === 'reasoning' ? '🤔 Reasoning' : '🤖 Assistant'}
                </span>
                <span className="message-time">
                  {message.timestamp.toLocaleTimeString()}
                </span>
              </div>
              <div className="message-content">
                {message.content}
                {message.isStreaming && <span className="streaming-cursor">|</span>}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>
      
      {!isAtBottom && (
        <button 
          className="scroll-to-bottom" 
          onClick={scrollToBottom}
          title="Scroll to bottom"
        >
          <ChevronDown size={20} />
        </button>
      )}
    </div>
  );
};

export default ChatWindow;