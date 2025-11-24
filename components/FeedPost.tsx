
import React, { useState } from 'react';
import type { SocialPost, SocialUser } from '../types';
import Icon from './common/Icon';

// Helper Component for Avatar
const Avatar: React.FC<{ url: string; size?: string; isOnline?: boolean; onClick?: () => void }> = ({ url, size = 'w-10 h-10', isOnline, onClick }) => (
    <div className={`relative ${size} flex-shrink-0`} onClick={onClick}>
        <img src={url} alt="Avatar" className="w-full h-full rounded-full object-cover border border-neutral-800" />
        {isOnline && <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-black"></div>}
    </div>
);

const ActionButton: React.FC<{ icon: string; count?: number; active?: boolean; onClick?: () => void }> = ({ icon, count, active, onClick }) => (
    <button onClick={onClick} className={`flex items-center gap-1.5 ${active ? 'text-pink-500' : 'text-neutral-400 hover:text-white'} transition-colors`}>
        <i className={`${active ? 'fas' : 'far'} fa-${icon} text-lg`}></i>
        {count !== undefined && <span className="text-xs font-semibold">{count}</span>}
    </button>
);

interface FeedPostProps {
    post: SocialPost;
    user: SocialUser;
    onOpenChat: (userId: string) => void;
    isFollowing: boolean;
    onToggleFollow: (id: string) => void;
    onViewUser: (id: string) => void;
}

const FeedPost: React.FC<FeedPostProps> = ({ post, user, onOpenChat, isFollowing, onToggleFollow, onViewUser }) => {
    const [liked, setLiked] = useState(post.likedByMe);
    const [likes, setLikes] = useState(post.stats.likes);
    const [expanded, setExpanded] = useState(false);
    const [isImageLoaded, setImageLoaded] = useState(false);

    const handleLike = () => {
        if (liked) {
            setLikes(l => l - 1);
        } else {
            setLikes(l => l + 1);
        }
        setLiked(!liked);
    };

    const handleDoubleClick = () => {
        if (!liked) {
            setLiked(true);
            setLikes(l => l + 1);
        }
    };

    return (
        <div className="bg-neutral-900 rounded-2xl overflow-hidden shadow-sm border border-neutral-800/50 mb-6">
            {/* Header */}
            <div className="p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="cursor-pointer" onClick={() => onViewUser(user.id)}>
                        <Avatar url={user.avatarUrl} isOnline={user.isOnline} />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-white cursor-pointer" onClick={() => onViewUser(user.id)}>{user.username}</span>
                            <button 
                                onClick={() => onToggleFollow(user.id)}
                                className={`text-xs font-bold ${isFollowing ? 'text-neutral-500' : 'text-blue-400'}`}
                            >
                                {isFollowing ? '• Following' : '• Follow'}
                            </button>
                        </div>
                        <div className="flex items-center gap-2">
                            <p className="text-xs text-neutral-500">{new Date(post.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                            {post.tags.slice(0, 2).map(tag => (
                                <span key={tag} className="text-[10px] bg-neutral-800 text-neutral-400 px-1.5 py-0.5 rounded-full">#{tag}</span>
                            ))}
                        </div>
                    </div>
                </div>
                <button className="text-neutral-500 hover:text-white"><i className="fas fa-ellipsis-h"></i></button>
            </div>

            {/* Media */}
            {post.media.length > 0 && (
                <div className="relative w-full aspect-[4/5] bg-neutral-950 cursor-pointer group" onDoubleClick={handleDoubleClick}>
                    <img 
                        src={post.media[0].url} 
                        alt="Post content" 
                        className={`w-full h-full object-cover transition-opacity duration-500 ${isImageLoaded ? 'opacity-100' : 'opacity-0'}`} 
                        onLoad={() => setImageLoaded(true)}
                        loading="lazy" 
                    />
                    {!isImageLoaded && (
                        <div className="absolute inset-0 flex items-center justify-center bg-neutral-900">
                            <Icon name="spinner" className="animate-spin text-neutral-700" />
                        </div>
                    )}
                    
                    {/* Activity Overlay */}
                    {post.activityData && (
                        <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-2 rounded-lg flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${post.activityData.type === 'workout' ? 'bg-orange-500' : post.activityData.type === 'run' ? 'bg-blue-500' : 'bg-green-500'}`}>
                                <i className={`fas ${post.activityData.type === 'workout' ? 'fa-dumbbell' : post.activityData.type === 'run' ? 'fa-running' : 'fa-leaf'} text-white text-xs`}></i>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-white">{post.activityData.value}</p>
                                {post.activityData.subValue && <p className="text-[10px] text-neutral-300">{post.activityData.subValue}</p>}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Content & Footer */}
            <div className="p-4">
                <div className="flex justify-between items-center mb-3">
                    <div className="flex gap-6">
                        <ActionButton icon="heart" count={likes} active={liked} onClick={handleLike} />
                        <ActionButton icon="comment" count={post.stats.comments} />
                        <ActionButton icon="paper-plane" onClick={() => onOpenChat(user.id)} />
                    </div>
                    <ActionButton icon="bookmark" />
                </div>
                
                <p className="text-sm text-neutral-300 leading-relaxed">
                    <span className="font-bold text-white mr-2">{user.username}</span>
                    {expanded ? post.contentText : post.contentText.slice(0, 80)}
                    {post.contentText.length > 80 && !expanded && (
                        <button onClick={() => setExpanded(true)} className="text-neutral-500 text-xs ml-1 hover:text-white">more</button>
                    )}
                </p>
                
                {post.stats.comments > 0 && (
                    <p className="text-xs text-neutral-500 mt-2 cursor-pointer hover:text-neutral-300">View all {post.stats.comments} comments</p>
                )}
            </div>
        </div>
    );
};

export default FeedPost;
