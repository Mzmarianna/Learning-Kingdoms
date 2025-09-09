import React, { useState, useEffect, useRef } from 'react';
import { Chat } from '@google/genai';
import { startAITutorChat } from '../services/geminiService';
import { ChatMessage } from '../types';
import { useUser } from '../context/UserContext';
import { Avatar, Card, Icons } from '../components/common';
import { marked } from 'marked';

export const AITutorPage: React.FC = () => {
    const { currentUser } = useUser();
    const [chat, setChat] = useState<Chat | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const newChat = startAITutorChat();
        setChat(newChat);
        setMessages([
            { role: 'model', parts: [{ text: "Hi there! I'm QuestBot, your AI Tutor. 🤖 Ask me anything about your lessons, or if you need help with a tricky concept!" }] }
        ]);
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!chat || !input.trim() || isLoading) return;

        const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
        const currentInput = input;
        setInput('');
        
        // Add user message and a placeholder for the AI response
        setMessages(prev => [...prev, userMessage, { role: 'model', parts: [{ text: '' }] }]);
        setIsLoading(true);

        try {
            const stream = await chat.sendMessageStream({ message: currentInput });

            let fullResponse = "";
            for await (const chunk of stream) {
                fullResponse += chunk.text;
                setMessages(prev => {
                    const updatedMessages = [...prev];
                    updatedMessages[updatedMessages.length - 1] = { role: 'model', parts: [{ text: fullResponse }] };
                    return updatedMessages;
                });
            }
        } catch (error) {
            console.error("Error sending message:", error);
            setMessages(prev => {
                const updatedMessages = [...prev];
                updatedMessages[updatedMessages.length - 1] = { role: 'model', parts: [{ text: "Oops! Something went wrong. Please try asking again." }] };
                return updatedMessages;
            });
        } finally {
            setIsLoading(false);
        }
    };
    
    if (!currentUser) return null;

    return (
        <div className="h-full flex flex-col">
            <h1 className="text-4xl font-extrabold text-white tracking-tight mb-6 flex items-center gap-3">
                <span className="text-accent">{Icons.aiTutor}</span>
                AI Tutor Chat
            </h1>

            <Card className="flex-grow flex flex-col p-0">
                {/* Message Display Area */}
                <div className="flex-grow p-6 overflow-y-auto space-y-6">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex items-start gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.role === 'model' && <Avatar config="🤖" size={40} />}
                            <div className={`max-w-xl p-4 rounded-2xl ${msg.role === 'user' ? 'bg-accent/80 text-white rounded-br-none' : 'bg-primary/50 text-slate-200 rounded-bl-none'}`}>
                               <div className="prose prose-invert prose-p:my-0" dangerouslySetInnerHTML={{ __html: marked(msg.parts[0].text) as string }} />
                               {isLoading && msg.role === 'model' && index === messages.length -1 && <div className="inline-block w-2 h-2 ml-2 bg-white rounded-full animate-pulse"></div>}
                            </div>
                            {msg.role === 'user' && <Avatar config={currentUser.avatar} size={40} />}
                        </div>
                    ))}
                     <div ref={messagesEndRef} />
                </div>
                
                {/* Input Area */}
                <div className="p-4 border-t border-white/10 bg-primary-light/50">
                    <form onSubmit={handleSendMessage} className="flex items-center gap-4">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask QuestBot for help..."
                            className="flex-grow bg-primary px-4 py-2 rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-accent"
                            disabled={isLoading}
                        />
                        <button type="submit" disabled={isLoading || !input.trim()} className="p-3 bg-accent rounded-lg text-white font-bold transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-cyan-500">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        </button>
                    </form>
                </div>
            </Card>
        </div>
    );
};
