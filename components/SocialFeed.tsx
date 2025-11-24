
import React, { useState } from 'react';
import type { UserProfile } from '../types';
import { SOCIAL_POSTS, SOCIAL_USERS } from '../constants/socialData';
import FeedPost from './FeedPost';
import MessagingDrawer from './MessagingDrawer';

interface SocialFeedProps {
    profile: UserProfile;
    onUpdateProfile: (p: UserProfile) => void;
    onViewUser: (userId: string) => void;
}

const SocialFeed: React.FC<SocialFeedProps> = ({ profile, onUpdateProfile, onViewUser }) => {
    const [isDrawerOpen, setDrawerOpen] = useState(false);
    
    const activeInterests = profile.interests || [];
    const following = profile.following || [];

    // Filter posts based on interests in profile
    const filteredPosts = SOCIAL_POSTS.filter(p => {
        if (activeInterests.length === 0) return true;
        return p.tags.some(tag => 
            activeInterests.some(interest => tag.toLowerCase().includes(interest.toLowerCase().replace(/ /g, '-')))
        );
    });

    const handleToggleFollow = (userId: string) => {
        let newFollowing;
        if (following.includes(userId)) {
            newFollowing = following.filter(id => id !== userId);
        } else {
            newFollowing = [...following, userId];
        }
        onUpdateProfile({ ...profile, following: newFollowing });
    };

    return (
        <div className="relative min-h-screen pb-20">
            <div className="px-0 sm:px-4 space-y-6 pt-4">
                <div className="flex items-center justify-between px-4 sm:px-0">
                    <h3 className="text-lg font-bold">Community</h3>
                    <div className="flex gap-1">
                        {activeInterests.slice(0, 3).map(i => (
                            <span key={i} className="text-[10px] bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 px-2 py-1 rounded-full">{i}</span>
                        ))}
                        {activeInterests.length > 3 && <span className="text-[10px] text-neutral-500 py-1">+{activeInterests.length - 3}</span>}
                    </div>
                </div>

                {/* Main Feed */}
                <div className="pb-24 max-w-lg mx-auto">
                    {filteredPosts.length > 0 ? (
                        filteredPosts.map(post => (
                            <FeedPost 
                                key={post.id} 
                                post={post} 
                                user={SOCIAL_USERS[post.authorId]} 
                                onOpenChat={() => setDrawerOpen(true)}
                                isFollowing={following.includes(post.authorId)}
                                onToggleFollow={handleToggleFollow}
                                onViewUser={onViewUser}
                            />
                        ))
                    ) : (
                        <div className="text-center py-20 px-6 text-neutral-500 bg-neutral-900/50 rounded-xl border border-neutral-800 border-dashed mx-4">
                            <p className="mb-2">No posts found matching your interests.</p>
                            <p className="text-xs">Go to More &gt; Feed Preferences to update your topics.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Floating Messaging Button */}
            <button 
                onClick={() => setDrawerOpen(true)}
                className="fixed bottom-24 right-4 w-14 h-14 bg-gradient-to-r from-[#FF5AAD] to-[#7C3AED] rounded-full shadow-lg shadow-purple-500/30 flex items-center justify-center text-white z-40 hover:scale-105 transition-transform"
            >
                <i className="fas fa-comment-alt text-xl"></i>
                <div className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full border-2 border-black"></div>
            </button>

            <MessagingDrawer isOpen={isDrawerOpen} onClose={() => setDrawerOpen(false)} />
        </div>
    );
};

export default SocialFeed;
