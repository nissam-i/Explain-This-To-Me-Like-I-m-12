import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import './AIChat.css';

interface Message {
    id: string;
    sender: 'user' | 'ai';
    text: string;
}

export function AIChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', sender: 'ai', text: "Hi! I'm here to help. Ask me anything about the text." }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const toggleChat = () => setIsOpen(!isOpen);

    useEffect(() => {
        if (isOpen) {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const newUserMsg: Message = { id: Date.now().toString(), sender: 'user', text: inputValue };
        setMessages(prev => [...prev, newUserMsg]);
        setInputValue('');
        setIsTyping(true);

        // Mock AI response
        setTimeout(() => {
            const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                sender: 'ai',
                text: "That's a great question! Basically, it means that..."
            };
            setMessages(prev => [...prev, aiMsg]);
            setIsTyping(false);
        }, 1500);
    };

    const suggestions = [
        "Explain this another way",
        "Give me an example",
        "Why does this matter?"
    ];

    const handleSuggestionClick = (text: string) => {
        const newUserMsg: Message = { id: Date.now().toString(), sender: 'user', text };
        setMessages(prev => [...prev, newUserMsg]);
        setIsTyping(true);
        setTimeout(() => {
            const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                sender: 'ai',
                text: "Sure! Imagine you have a lemonade stand..."
            };
            setMessages(prev => [...prev, aiMsg]);
            setIsTyping(false);
        }, 1500);
    }

    return (
        <>
            <div className="chat-widget">
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            className="chat-window"
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                        >
                            <div className="chat-header">
                                <div className="chat-header-info">
                                    <div className="bot-avatar">
                                        <Bot size={20} />
                                    </div>
                                    <div>
                                        <h3 className="chat-title">AI Assistant</h3>
                                        <p className="chat-subtitle">Always here to help</p>
                                    </div>
                                </div>
                                <button className="close-btn" onClick={toggleChat}>
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="chat-body">
                                {messages.map((msg) => (
                                    <div key={msg.id} className={`message message--${msg.sender}`}>
                                        {msg.sender === 'ai' && <div className="msg-avatar"><Bot size={16} /></div>}
                                        <div className="message-content">
                                            {msg.text}
                                        </div>
                                    </div>
                                ))}
                                {isTyping && (
                                    <div className="message message--ai">
                                        <div className="msg-avatar"><Bot size={16} /></div>
                                        <div className="message-content typing-indicator">
                                            <span>.</span><span>.</span><span>.</span>
                                        </div>
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </div>

                            <div className="suggestions-row">
                                {suggestions.map(s => (
                                    <button key={s} className="suggestion-chip" onClick={() => handleSuggestionClick(s)}>{s}</button>
                                ))}
                            </div>

                            <div className="chat-input-area">
                                <input
                                    type="text"
                                    className="chat-input"
                                    placeholder="Ask a follow-up question..."
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                />
                                <button className="send-btn" onClick={handleSend} disabled={!inputValue.trim()}>
                                    <Send size={18} />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.button
                    className="chat-toggle-btn"
                    onClick={toggleChat}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                >
                    {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
                </motion.button>
            </div>
        </>
    );
}
