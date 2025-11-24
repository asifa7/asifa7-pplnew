
import React from 'react';
import Icon from './common/Icon';
import type { View, UserProfile } from '../types';
import InterestSelector from './InterestSelector';

interface MoreProps {
    onViewChange: (view: View) => void;
    onLogout: () => void;
    profile: UserProfile;
    onUpdateProfile: (p: UserProfile) => void;
}

const AVAILABLE_INTERESTS = ['Nutrition', 'Strength', 'Cardio', 'Yoga', 'Street Food Healthy', 'Strategy'];

const More: React.FC<MoreProps> = ({ onViewChange, profile, onUpdateProfile }) => {
    
    const toggleInterest = (interest: string) => {
        const currentInterests = profile.interests || [];
        let newInterests;
        if (currentInterests.includes(interest)) {
            newInterests = currentInterests.filter(i => i !== interest);
        } else {
            newInterests = [...currentInterests, interest];
        }
        onUpdateProfile({ ...profile, interests: newInterests });
    };

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold">More</h2>
            
            <div className="space-y-3">
                <button onClick={() => onViewChange('HISTORY')} className="w-full text-left p-4 rounded-lg flex items-center gap-4 bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors">
                    <Icon name="history" className="w-6 h-6 text-primary" />
                     <div>
                        <span className="font-semibold text-lg">History</span>
                        <p className="text-sm text-neutral-500">Review past workouts and activity.</p>
                    </div>
                </button>
                 <button onClick={() => onViewChange('SETTINGS')} className="w-full text-left p-4 rounded-lg flex items-center gap-4 bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors">
                    <Icon name="cog" className="w-6 h-6 text-primary" />
                    <div>
                        <span className="font-semibold text-lg">Settings</span>
                        <p className="text-sm text-neutral-500">Update your app preferences and account details.</p>
                    </div>
                </button>
            </div>

            <InterestSelector 
                availableInterests={AVAILABLE_INTERESTS}
                selectedInterests={profile.interests || []}
                onToggleInterest={toggleInterest}
            />
        </div>
    );
};
export default More;
