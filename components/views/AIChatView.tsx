import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Send, UserCircle, Bot, Sparkles } from '../Icons';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export const AIChatView: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg: Message = { id: Date.now().toString(), role: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            
            // Format history for Gemini API (excluding the current user message which is sent in sendMessageStream)
            // The history should contain previous turns.
            const historyForApi = messages.map(m => ({
                role: m.role,
                parts: [{ text: m.text }]
            }));

            const chat = ai.chats.create({
                model: 'gemini-3-pro-preview',
                history: historyForApi
            });

            const result = await chat.sendMessageStream({ message: userMsg.text });
            
            const modelMsgId = (Date.now() + 1).toString();
            let fullText = '';
            
            // Add placeholder for streaming response
            setMessages(prev => [...prev, { id: modelMsgId, role: 'model', text: '' }]);

            for await (const chunk of result) {
                 const text = chunk.text; 
                 if (text) {
                     fullText += text;
                     setMessages(prev => prev.map(m => m.id === modelMsgId ? { ...m, text: fullText } : m));
                 }
            }

        } catch (error) {
            console.error("Chat error:", error);
             setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', text: "Sorry, I encountered an error connecting to the AI service. Please check your configuration." }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="flex flex-col h-full bg-main text-main relative">
            {messages.length === 0 ? (
                <div className="flex-grow flex flex-col items-center justify-center text-surface-muted p-8 text-center opacity-50">
                    <Sparkles className="w-16 h-16 mb-4 text-accent" />
                    <h2 className="text-xl font-bold mb-2">AI Assistant</h2>
                    <p>Ask questions about your server, code, or deployment.</p>
                </div>
            ) : (
                <div className="flex-grow overflow-y-auto p-4 space-y-6">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`flex items-start max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 ${msg.role === 'user' ? 'bg-accent ml-3' : 'bg-surface-hover mr-3'}`}>
                                    {msg.role === 'user' ? <UserCircle className="w-5 h-5 text-accent-fg" /> : <Bot className="w-5 h-5 text-accent" />}
                                </div>
                                <div className={`p-3 rounded-lg text-sm whitespace-pre-wrap ${
                                    msg.role === 'user' 
                                    ? 'bg-accent/10 border border-accent/20 text-main' 
                                    : 'bg-surface border border-surface-border text-main'
                                }`}>
                                    {msg.text}
                                </div>
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
            )}

            <div className="p-4 border-t border-surface-border bg-surface/30">
                <div className="relative flex items-center">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type a message..."
                        className="w-full bg-surface border border-surface-border rounded-lg pl-4 pr-12 py-3 text-sm text-main focus:outline-none focus:ring-1 focus:ring-accent resize-none h-12 max-h-32 scrollbar-hide"
                        disabled={isLoading}
                    />
                    <button 
                        onClick={handleSend}
                        disabled={!input.trim() || isLoading}
                        className="absolute right-2 p-1.5 bg-accent text-accent-fg rounded-md hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </div>
                <div className="text-center mt-2">
                    <p className="text-[10px] text-surface-muted">AI can make mistakes. Check important info.</p>
                </div>
            </div>
        </div>
    );
};
