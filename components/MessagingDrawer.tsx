
import React, { useState } from 'react';
import type { SocialThread } from '../types';
import { SOCIAL_THREADS, MOCK_MESSAGES } from '../constants/socialData';

// Helper Component for Avatar (Duplicated here for self-containment or export common)
const Avatar: React.FC<{ url: string; size?: string; isOnline?: boolean }> = ({ url, size = 'w-10 h-10', isOnline }) => (
    <div className={`relative ${size} flex-shrink-0`}>
        <img src={url} alt="Avatar" className="w-full h-full rounded-full object-cover border border-neutral-800" />
        {isOnline && <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-black"></div>}
    </div>
);

interface MessagingDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

const MessagingDrawer: React.FC<MessagingDrawerProps> = ({ isOpen, onClose }) => {
    const [view, setView] = useState<'list' | 'chat'>('list');
    const [selectedThread, setSelectedThread] = useState<SocialThread | null>(null);
    const [messageInput, setMessageInput] = useState('');

    const handleThreadClick = (thread: SocialThread) => {
        setSelectedThread(thread);
        setView('chat');
    };

    const handleBack = () => {
        setView('list');
        setSelectedThread(null);
    };

    const handleSend = () => {
        if (!messageInput.trim()) return;
        // In a real app, this would push to the backend
        console.log("Sending message:", messageInput);
        setMessageInput('');
        // Optimistic update logic would go here
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end pointer-events-none">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/50 pointer-events-auto" onClick={onClose}></div>
            
            {/* Drawer Panel */}
            <div className={`w-full max-w-sm h-full bg-neutral-900 shadow-2xl pointer-events-auto transform transition-transform duration-300 ease-out border-l border-neutral-800 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                
                {/* Header */}
                <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-900/95 backdrop-blur z-10">
                    {view === 'chat' ? (
                        <div className="flex items-center gap-3">
                            <button onClick={handleBack} className="text-neutral-400 hover:text-white"><i className="fas fa-arrow-left"></i></button>
                            <div className="flex items-center gap-2">
                                <Avatar url={selectedThread?.participants[0].avatarUrl || ''} size="w-8 h-8" />
                                <span className="font-bold text-white">{selectedThread?.participants[0].username}</span>
                            </div>
                        </div>
                    ) : (
                        <h2 className="text-xl font-bold text-white">Messages</h2>
                    )}
                    <button onClick={onClose} className="text-neutral-500 hover:text-white"><i className="fas fa-times"></i></button>
                </div>

                {/* Content */}
                <div className="flex-grow overflow-y-auto">
                    {view === 'list' ? (
                        <div className="p-2">
                            {SOCIAL_THREADS.map(thread => (
                                <div key={thread.id} onClick={() => handleThreadClick(thread)} className="flex items-center gap-3 p-3 hover:bg-neutral-800 rounded-xl cursor-pointer transition-colors">
                                    <Avatar url={thread.participants[0].avatarUrl} size="w-12 h-12" isOnline={thread.participants[0].isOnline} />
                                    <div className="flex-grow min-w-0">
                                        <div className="flex justify-between items-baseline">
                                            <p className="font-bold text-sm truncate text-white">{thread.participants[0].displayName}</p>
                                            <span className="text-xs text-neutral-500">2h</span>
                                        </div>
                                        <p className={`text-sm truncate ${thread.unreadCount > 0 ? 'text-white font-semibold' : 'text-neutral-500'}`}>
                                            {thread.lastMessage.isMe ? 'You: ' : ''}{thread.lastMessage.text}
                                        </p>
                                    </div>
                                    {thread.unreadCount > 0 && (
                                        <div className="w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0">
                                            {thread.unreadCount}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-4 space-y-4">
                            {MOCK_MESSAGES.map(msg => (
                                <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                                        msg.isMe 
                                        ? 'bg-gradient-to-r from-[#FF5AAD] to-[#7C3AED] text-white rounded-br-none' 
                                        : 'bg-neutral-800 text-white rounded-bl-none'
                                    }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Input Area (Chat View Only) */}
                {view === 'chat' && (
                    <div className="p-3 border-t border-neutral-800 bg-neutral-900">
                        <div className="flex items-center gap-2 bg-neutral-800 rounded-full px-4 py-2">
                            <input 
                                type="text" 
                                value={messageInput}
                                onChange={(e) => setMessageInput(e.target.value)}
                                placeholder="Message..." 
                                className="flex-grow bg-transparent text-white text-sm placeholder-neutral-500 focus:outline-none"
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            />
                            {messageInput.trim() ? (
                                <button onClick={handleSend} className="text-pink-500 font-bold text-sm">Send</button>
                            ) : (
                                <div className="flex gap-2 text-neutral-500">
                                    <button><i className="far fa-image"></i></button>
                                    <button><i className="far fa-heart"></i></button>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MessagingDrawer;
