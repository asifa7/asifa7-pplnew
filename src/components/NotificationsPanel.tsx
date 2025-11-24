
import React from 'react';
import type { SocialNotification } from '../types';
import { SOCIAL_NOTIFICATIONS, SOCIAL_USERS } from '../constants/socialData';
import Icon from './common/Icon';

interface NotificationsPanelProps {
    isOpen: boolean;
    onClose: () => void;
}

const NotificationsPanel: React.FC<NotificationsPanelProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const getIcon = (type: string) => {
        switch(type) {
            case 'like': return <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white"><Icon name="heart" className="w-4 h-4 fill-current" /></div>;
            case 'comment': return <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white"><Icon name="comment" className="w-4 h-4 fill-current" /></div>;
            case 'follow': return <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white"><Icon name="user" className="w-4 h-4" /></div>;
            default: return <div className="w-8 h-8 rounded-full bg-neutral-500 flex items-center justify-center text-white"><Icon name="info" className="w-4 h-4" /></div>;
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex justify-end pointer-events-none">
            <div className="absolute inset-0 bg-black/50 pointer-events-auto" onClick={onClose}></div>
            <div className={`w-full max-w-xs h-full bg-neutral-900 shadow-2xl pointer-events-auto border-l border-neutral-800 flex flex-col transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="p-4 border-b border-neutral-800 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-white">Notifications</h2>
                    <button onClick={onClose} className="text-neutral-400 hover:text-white"><Icon name="chevronRight" /></button>
                </div>
                <div className="flex-grow overflow-y-auto p-2">
                    <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2 px-2 mt-2">Today</h3>
                    {SOCIAL_NOTIFICATIONS.map(notif => {
                        const actor = notif.actorId ? SOCIAL_USERS[notif.actorId] : null;
                        return (
                            <div key={notif.id} className={`flex items-start gap-3 p-3 rounded-lg mb-1 ${notif.read ? 'bg-transparent' : 'bg-neutral-800/50'}`}>
                                {actor ? (
                                    <div className="relative">
                                        <img src={actor.avatarUrl} className="w-10 h-10 rounded-full object-cover" alt="Actor" />
                                        <div className="absolute -bottom-1 -right-1 scale-75">
                                            {getIcon(notif.type)}
                                        </div>
                                    </div>
                                ) : (
                                    getIcon(notif.type)
                                )}
                                <div className="flex-grow">
                                    <p className="text-sm text-white">
                                        {actor && <span className="font-bold">{actor.username} </span>}
                                        {notif.type === 'like' && 'liked your post.'}
                                        {notif.type === 'comment' && `commented: "${notif.text}"`}
                                        {notif.type === 'follow' && 'started following you.'}
                                        {notif.type === 'system' && notif.text}
                                    </p>
                                    <p className="text-xs text-neutral-500 mt-1">2h ago</p>
                                </div>
                                {notif.type === 'follow' && (
                                    <button className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">Follow</button>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default NotificationsPanel;
