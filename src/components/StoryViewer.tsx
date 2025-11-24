
import React, { useState, useEffect } from 'react';
import type { Story, SocialUser } from '../types';
import { SOCIAL_USERS } from '../constants/socialData';
import Icon from './common/Icon';

interface StoryViewerProps {
    story: Story;
    onClose: () => void;
    onNext: () => void;
}

const StoryViewer: React.FC<StoryViewerProps> = ({ story, onClose, onNext }) => {
    const [progress, setProgress] = useState(0);
    const user = SOCIAL_USERS[story.authorId];
    const DURATION = 5000; // 5 seconds per story

    useEffect(() => {
        const interval = 100; // Update every 100ms
        const step = 100 / (DURATION / interval);
        
        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(timer);
                    onNext();
                    return 100;
                }
                return prev + step;
            });
        }, interval);

        return () => clearInterval(timer);
    }, [story, onNext]);

    return (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
            {/* Progress Bar */}
            <div className="absolute top-4 left-2 right-2 flex gap-1 z-20">
                <div className="h-1 bg-white/30 rounded-full flex-1 overflow-hidden">
                    <div 
                        className="h-full bg-white transition-all duration-100 ease-linear" 
                        style={{ width: `${progress}%` }} 
                    />
                </div>
            </div>

            {/* Header */}
            <div className="absolute top-8 left-4 z-20 flex items-center gap-3">
                <img src={user.avatarUrl} className="w-8 h-8 rounded-full border border-white/20" alt={user.username} />
                <span className="font-bold text-white text-sm shadow-black drop-shadow-md">{user.username}</span>
                <span className="text-white/70 text-xs shadow-black drop-shadow-md">2h</span>
            </div>

            {/* Close Button */}
            <button onClick={onClose} className="absolute top-8 right-4 z-20 text-white">
                <Icon name="chevronDown" className="w-8 h-8" />
            </button>

            {/* Content */}
            <div className="w-full h-full relative" onClick={(e) => {
                // Simple tap zones logic
                const width = e.currentTarget.clientWidth;
                const clickX = e.clientX;
                if (clickX > width / 2) {
                    onNext(); // Tap right -> Next
                } else {
                    setProgress(0); // Tap left -> Restart (simplified)
                }
            }}>
                <img src={story.media.url} alt="Story" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none"></div>
            </div>

            {/* Reply Input */}
            <div className="absolute bottom-6 left-4 right-4 z-20 flex gap-3">
                <input 
                    type="text" 
                    placeholder="Send message..." 
                    className="flex-grow bg-transparent border border-white/50 rounded-full px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:border-white backdrop-blur-sm"
                />
                <button className="text-white p-3">
                    <Icon name="heart" className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
};

export default StoryViewer;
