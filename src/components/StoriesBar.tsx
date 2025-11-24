
import React from 'react';
import type { Story, SocialUser } from '../types';
import { SOCIAL_USERS } from '../constants/socialData';
import Icon from './common/Icon';

interface StoriesBarProps {
    stories: Story[];
    onViewStory: (story: Story) => void;
    onAddStory: () => void;
}

const StoriesBar: React.FC<StoriesBarProps> = ({ stories, onViewStory, onAddStory }) => {
    // Group stories by author
    const storiesByAuthor = stories.reduce((acc, story) => {
        if (!acc[story.authorId]) acc[story.authorId] = [];
        acc[story.authorId].push(story);
        return acc;
    }, {} as Record<string, Story[]>);

    const authorIds = Object.keys(storiesByAuthor);

    return (
        <div className="flex overflow-x-auto gap-4 p-4 no-scrollbar">
            {/* Add Story Button */}
            <div className="flex flex-col items-center gap-1 cursor-pointer" onClick={onAddStory}>
                <div className="relative w-16 h-16">
                    <img 
                        src={SOCIAL_USERS['me'].avatarUrl} 
                        alt="Add Story" 
                        className="w-full h-full rounded-full object-cover border-2 border-neutral-800 opacity-80" 
                    />
                    <div className="absolute bottom-0 right-0 bg-blue-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs border-2 border-black font-bold">
                        <Icon name="plus" className="w-3 h-3" />
                    </div>
                </div>
                <span className="text-xs text-neutral-400 font-medium">Your Story</span>
            </div>

            {/* User Stories */}
            {authorIds.map(authorId => {
                const user = SOCIAL_USERS[authorId];
                const userStories = storiesByAuthor[authorId];
                const hasUnseen = userStories.some(s => !s.viewed);
                
                // Just take the first story to trigger view for now
                const triggerStory = userStories[0];

                return (
                    <div 
                        key={authorId} 
                        className="flex flex-col items-center gap-1 cursor-pointer group"
                        onClick={() => onViewStory(triggerStory)}
                    >
                        <div className={`w-16 h-16 rounded-full p-[2px] ${hasUnseen ? 'bg-gradient-to-tr from-[#FF5AAD] to-[#7C3AED]' : 'bg-neutral-700'}`}>
                            <img 
                                src={user.avatarUrl} 
                                alt={user.username} 
                                className="w-full h-full rounded-full object-cover border-2 border-black transition-transform group-hover:scale-95" 
                            />
                        </div>
                        <span className={`text-xs font-medium max-w-[64px] truncate ${hasUnseen ? 'text-white' : 'text-neutral-500'}`}>
                            {user.displayName.split(' ')[0]}
                        </span>
                    </div>
                );
            })}
        </div>
    );
};

export default StoriesBar;
