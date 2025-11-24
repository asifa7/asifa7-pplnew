
import React, { useState } from 'react';
import type { UserProfile, Story } from '../types';
import { SOCIAL_POSTS, SOCIAL_USERS, SOCIAL_STORIES } from '../constants/socialData';
import FeedPost from './FeedPost';
import MessagingDrawer from './MessagingDrawer';
import StoriesBar from './StoriesBar';
import StoryViewer from './StoryViewer';
import PostComposer from './PostComposer';
import NotificationsPanel from './NotificationsPanel';
import Icon from './common/Icon';

interface SocialFeedProps {
    profile: UserProfile;
    onUpdateProfile: (p: UserProfile) => void;
    onViewUser: (userId: string) => void;
}

const SocialFeed: React.FC<SocialFeedProps> = ({ profile, onUpdateProfile, onViewUser }) => {
    const [isDrawerOpen, setDrawerOpen] = useState(false);
    const [isNotificationsOpen, setNotificationsOpen] = useState(false);
    const [isComposerOpen, setComposerOpen] = useState(false);
    const [activeStory, setActiveStory] = useState<Story | null>(null);
    
    const activeInterests = profile.interests || [];
    const following = profile.following || [];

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
            {/* Feed Header */}
            <div className="sticky top-0 bg-black/80 backdrop-blur-md z-30 px-4 py-3 flex justify-between items-center border-b border-neutral-900">
                <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-400">Community</h3>
                <div className="flex gap-4">
                    <button onClick={() => setComposerOpen(true)}><Icon name="plus" className="w-6 h-6 text-white" /></button>
                    <button onClick={() => setNotificationsOpen(true)} className="relative">
                        <div className="w-2 h-2 bg-red-500 rounded-full absolute top-0 right-0 border border-black"></div>
                        <Icon name="bell" className="w-6 h-6 text-white" />
                    </button>
                    <button onClick={() => setDrawerOpen(true)} className="relative">
                        <div className="w-2 h-2 bg-blue-500 rounded-full absolute top-0 right-0 border border-black"></div>
                        <Icon name="message" className="w-6 h-6 text-white" />
                    </button>
                </div>
            </div>

            {/* Stories */}
            <StoriesBar 
                stories={SOCIAL_STORIES} 
                onViewStory={setActiveStory} 
                onAddStory={() => setComposerOpen(true)} 
            />

            {/* Main Feed */}
            <div className="pb-24 max-w-lg mx-auto px-0 sm:px-4">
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
                    <div className="text-center py-20 px-6 text-neutral-500 bg-neutral-900/50 rounded-xl border border-neutral-800 border-dashed mx-4 mt-6">
                        <p className="mb-2">No posts found matching your interests.</p>
                        <p className="text-xs">Go to More &gt; Feed Preferences to update your topics.</p>
                    </div>
                )}
            </div>

            {/* Overlays */}
            {activeStory && (
                <StoryViewer 
                    story={activeStory} 
                    onClose={() => setActiveStory(null)} 
                    onNext={() => setActiveStory(null)} 
                />
            )}

            <MessagingDrawer isOpen={isDrawerOpen} onClose={() => setDrawerOpen(false)} />
            <NotificationsPanel isOpen={isNotificationsOpen} onClose={() => setNotificationsOpen(false)} />
            <PostComposer isOpen={isComposerOpen} onClose={() => setComposerOpen(false)} onPost={(txt) => console.log(txt)} />
        </div>
    );
};

export default SocialFeed;
