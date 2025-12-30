
import React, { useState, useEffect, useCallback } from 'react';
import { Message, Sender } from '../types';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import { chatService } from '../services/chatService';

const SESSION_KEY = 'ai_support_session_id';

const ChatContainer: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  // Persistence Logic: Load session and history on mount
  useEffect(() => {
    const storedSession = localStorage.getItem(SESSION_KEY);
    if (storedSession) {
      setSessionId(storedSession);
      loadHistory(storedSession);
    }
  }, []);

  const loadHistory = async (id: string) => {
    try {
      setIsLoading(true);
      const history = await chatService.getHistory(id);
      setMessages(history.messages);
    } catch (error) {
      console.error('Failed to load history:', error);
      // We don't necessarily show a hard error here as the chat can still start fresh
    } finally {
      setIsLoading(false);
    }
  };

  const addMessage = useCallback((sender: Sender, text: string) => {
    const newMessage: Message = {
      id: crypto.randomUUID(),
      sender,
      text,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, newMessage]);
  }, []);

  const handleSendMessage = async (text: string) => {
    // 1. UI: Add user message immediately
    addMessage('user', text);
    
    // 2. Set states
    setIsTyping(true);

    try {
      // 3. API: Send message to backend
      const response = await chatService.sendMessage({
        message: text,
        sessionId: sessionId || undefined
      });

      // 4. Persistence: Update session if it's new
      if (response.sessionId !== sessionId) {
        setSessionId(response.sessionId);
        localStorage.setItem(SESSION_KEY, response.sessionId);
      }

      // 5. UI: Add AI reply
      addMessage('ai', response.reply);
    } catch (error) {
      console.error('Send message failed:', error);
      addMessage('system', 'Sorry, there was a problem connecting to the agent. Please try again later.');
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-blue-600 p-4 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-400 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5-10.5l-3.906 1.322" />
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-semibold">Support Agent</h1>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-[10px] text-blue-100">Usually replies in seconds</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => {
            if(confirm("Are you sure you want to clear this conversation?")) {
              localStorage.removeItem(SESSION_KEY);
              setSessionId(null);
              setMessages([]);
            }
          }}
          className="text-blue-100 hover:text-white text-xs"
        >
          Reset
        </button>
      </div>

      {/* Main Message Area */}
      <MessageList messages={messages} isTyping={isTyping} />

      {/* Input Area */}
      <ChatInput onSendMessage={handleSendMessage} isLoading={isTyping} />
    </div>
  );
};

export default ChatContainer;
