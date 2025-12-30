
import React, { useEffect, useRef } from 'react';
import { Message } from '../types';
import MessageBubble from './MessageBubble';

interface MessageListProps {
  messages: Message[];
  isTyping: boolean;
}

const MessageList: React.FC<MessageListProps> = ({ messages, isTyping }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto p-4 custom-scrollbar bg-white space-y-2"
    >
      {messages.length === 0 && (
        <div className="h-full flex flex-col items-center justify-center text-gray-400 text-sm italic">
          <p>No messages yet.</p>
          <p>How can we help you today?</p>
        </div>
      )}
      
      {messages.map((msg) => (
        <MessageBubble
          key={msg.id}
          sender={msg.sender}
          text={msg.text}
          timestamp={msg.timestamp}
        />
      ))}

      {isTyping && (
        <div className="flex justify-start mb-4">
          <div className="bg-gray-100 text-gray-500 text-xs px-4 py-2 rounded-2xl rounded-tl-none border border-gray-200 italic animate-pulse">
            Agent is typing...
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageList;
