
import React, { useState, KeyboardEvent } from 'react';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  isLoading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [inputValue, setInputValue] = useState('');
  const MAX_CHARS = 1000;

  const handleSubmit = () => {
    const trimmed = inputValue.trim();
    if (trimmed && !isLoading) {
      onSendMessage(trimmed);
      setInputValue('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="p-4 bg-gray-50 border-t border-gray-200">
      <div className="relative flex items-end gap-2 bg-white rounded-xl border border-gray-300 shadow-sm focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all p-2">
        <textarea
          rows={1}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value.slice(0, MAX_CHARS))}
          onKeyDown={handleKeyDown}
          placeholder={isLoading ? "Please wait..." : "Type your message..."}
          disabled={isLoading}
          className="flex-1 max-h-32 resize-none bg-transparent outline-none py-2 px-1 text-sm text-gray-800 disabled:opacity-50"
        />
        
        <button
          onClick={handleSubmit}
          disabled={!inputValue.trim() || isLoading}
          className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          title="Send message"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5 rotate-90"
          >
            <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
          </svg>
        </button>
      </div>
      <div className="flex justify-between mt-1 px-1">
        <p className="text-[10px] text-gray-400">
          Powered by AI Support
        </p>
        <p className={`text-[10px] ${inputValue.length >= MAX_CHARS ? 'text-red-500 font-bold' : 'text-gray-400'}`}>
          {inputValue.length}/{MAX_CHARS}
        </p>
      </div>
    </div>
  );
};

export default ChatInput;
