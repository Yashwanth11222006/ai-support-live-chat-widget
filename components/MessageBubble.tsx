
import React from 'react';
import { Sender } from '../types';

interface MessageBubbleProps {
  sender: Sender;
  text: string;
  timestamp: number;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ sender, text, timestamp }) => {
  const isUser = sender === 'user';
  const isSystem = sender === 'system';

  if (isSystem) {
    return (
      <div className="flex justify-center my-2">
        <span className="text-xs text-red-500 bg-red-50 px-3 py-1 rounded-full border border-red-100">
          {text}
        </span>
      </div>
    );
  }

  return (
    <div className={`flex w-full mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
          isUser
            ? 'bg-blue-600 text-white rounded-tr-none'
            : 'bg-gray-100 text-gray-800 rounded-tl-none border border-gray-200'
        }`}
      >
        <p className="whitespace-pre-wrap break-words">{text}</p>
        <div
          className={`text-[10px] mt-1 opacity-70 ${
            isUser ? 'text-right' : 'text-left'
          }`}
        >
          {new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
