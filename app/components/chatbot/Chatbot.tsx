"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Bot, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';
import ChatHeader from './ChatHeader';
import ChatInput from './ChatInput';


export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

const GREETING = "Hi! I'm Samir's AI assistant. Ask me anything about his experience, skills, or projects!";

const bubbleBase = "max-w-[85%] px-4 py-2.5 rounded-xl text-sm leading-relaxed border-2 border-(--btn-silhouette)";

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: GREETING }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage = inputValue;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInputValue('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, history: messages }),
      });

      const data = await res.json();

      setMessages(prev => [...prev, { role: 'model', text: data.reply }]);
    } catch {
      setMessages(prev => [
        ...prev,
        { role: 'model', text: "Sorry, I had trouble connecting. Please try again." }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-30 flex flex-col items-end">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{ transformOrigin: "bottom right" }}
            data-no-combo
            className="relative mb-5 w-[calc(100vw-2rem)] sm:w-95 h-120 max-h-[calc(100dvh-7rem)]">
            {/* Offset silhouette, same language as .btn-primary */}
            <div className="absolute inset-0 rounded-xl bg-(--btn-silhouette) translate-x-1.5 translate-y-1.5" />

            <div className="relative h-full flex flex-col overflow-hidden rounded-xl border-3 border-(--btn-silhouette) bg-card">
              <ChatHeader setIsOpen={setIsOpen} />

              {/* Messages */}
              <div className="grow overflow-y-auto overscroll-contain px-5 py-5 space-y-4 bg-background" aria-live="polite">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={twMerge(
                        bubbleBase,
                        msg.role === 'user'
                          ? 'bg-(--btn-face) text-(--btn-text) rounded-br-sm shadow-[2px_2px_0_0_var(--btn-silhouette)]'
                          : 'bg-card text-foreground rounded-bl-sm'
                      )}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className={twMerge(bubbleBase, "bg-card rounded-bl-sm flex gap-1 items-center py-3.5")} aria-label="Typing">
                      <span className="w-1.5 h-1.5 bg-foreground/70 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-foreground/70 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 bg-foreground/70 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <ChatInput inputValue={inputValue} setInputValue={setInputValue} handleSendMessage={handleSendMessage} isTyping={isTyping} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close chat" : "Chat with Samir's AI assistant"}
          aria-expanded={isOpen}
          className="btn-primary h-14 w-14 p-0 rounded-xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -45, scale: 0.6 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.6 }}
              transition={{ duration: 0.15 }}
              className="flex">
              {isOpen ? <X size={26} /> : <Bot size={28} />}
            </motion.span>
          </AnimatePresence>
        </button>
        <FirstMessage showModal={isOpen} />
      </div>
    </div>
  );
};


const FirstMessage = ({ showModal }: { showModal: boolean }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const time = showModal ? 0 : 6000
    const hasSeenMessage = localStorage.getItem("firstMessageShown");

    if (!showModal && !hasSeenMessage) {
      setVisible(true);

      const timer = setTimeout(() => {
        setVisible(false);
        localStorage.setItem("firstMessageShown", "true");
      }, time);

      return () => clearTimeout(timer);
    }
  }, [showModal]);

  return (
    <AnimatePresence>
      {visible && !showModal && (
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 16 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="absolute right-[calc(100%+1rem)] bottom-1 w-64 rounded-xl rounded-br-sm border-2 border-(--btn-silhouette) bg-(--btn-face) text-(--btn-text) px-4 py-2.5 text-sm font-medium shadow-[3px_3px_0_0_var(--btn-silhouette)]">
          {GREETING}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Chatbot;
