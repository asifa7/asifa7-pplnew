
import React from 'react';
import type { UserProfile } from '../types';
import Icon from './common/Icon';

interface ProfileComparisonProps {
    me: UserProfile;
    them: UserProfile;
    onBack: () => void;
}

const StatRow: React.FC<{ label: string; val1: string | number; val2: string | number; highlight?: boolean }> = ({ label, val1, val2, highlight }) => (
    <div className={`grid grid-cols-3 items-center py-4 border-b border-neutral-800 ${highlight ? 'bg-white/5' : ''}`}>
        <div className="text-center font-bold text-white">{val1}</div>
        <div className="text-center text-xs font-semibold text-neutral-500 uppercase tracking-wider">{label}</div>
        <div className="text-center font-bold text-white">{val2}</div>
    </div>
);

const ProfileComparison: React.FC<ProfileComparisonProps> = ({ me, them, onBack }) => {
    // Helper to safely format display values
    const formatHeight = (p: UserProfile) => `${p.height} ${p.heightUnit}`;
    const formatWeight = (p: UserProfile) => `${p.weight} kg`; // Assuming kg for consistency or use p.weightUnit logic if available globally
    
    const myImage = me.profileImage || `https://api.dicebear.com/8.x/initials/svg?seed=${me.name}`;
    const theirImage = them.profileImage || `https://api.dicebear.com/8.x/initials/svg?seed=${them.name}`;

    return (
        <div className="bg-black min-h-screen text-white font-sans pb-20 animate-in slide-in-from-bottom duration-300">
            {/* Header */}
            <header className="flex items-center justify-between p-4 sticky top-0 bg-black/90 backdrop-blur-md z-10 border-b border-neutral-800">
                <button onClick={onBack} className="text-white p-2 -ml-2">
                    <Icon name="chevronLeft" className="w-6 h-6" />
                </button>
                <h1 className="text-lg font-semibold">Compare Stats</h1>
                <div className="w-10"></div>
            </header>

            <main className="p-4">
                {/* Avatar Header */}
                <div className="grid grid-cols-3 items-center mb-8">
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-20 h-20 rounded-full p-1 bg-gradient-to-br from-blue-500 to-purple-500">
                            <img src={myImage} alt="Me" className="w-full h-full rounded-full object-cover border-2 border-black" />
                        </div>
                        <span className="font-bold text-sm">You</span>
                    </div>
                    
                    <div className="flex flex-col items-center justify-center">
                        <span className="text-neutral-600 italic text-xs">VS</span>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <div className="w-20 h-20 rounded-full p-1 bg-neutral-700">
                            <img src={theirImage} alt="Them" className="w-full h-full rounded-full object-cover border-2 border-black" />
                        </div>
                        <span className="font-bold text-sm">{them.name.split(' ')[0]}</span>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="bg-neutral-900 rounded-2xl overflow-hidden shadow-lg border border-neutral-800">
                    <StatRow label="Level" val1={me.liftingExperience.charAt(0).toUpperCase() + me.liftingExperience.slice(1)} val2={them.liftingExperience.charAt(0).toUpperCase() + them.liftingExperience.slice(1)} />
                    <StatRow label="Height" val1={formatHeight(me)} val2={formatHeight(them)} highlight />
                    <StatRow label="Weight" val1={formatWeight(me)} val2={formatWeight(them)} />
                    <StatRow label="Body Fat" val1={me.bodyFat} val2={them.bodyFat} highlight />
                    <StatRow label="Age" val1={me.age} val2={them.age} />
                    <StatRow label="Activity" val1={me.activityLevel.charAt(0).toUpperCase() + me.activityLevel.slice(1)} val2={them.activityLevel.charAt(0).toUpperCase() + them.activityLevel.slice(1)} highlight />
                    <StatRow label="Goal" val1={`${me.goals.calorieTarget} kcal`} val2={`${them.goals.calorieTarget} kcal`} />
                </div>

                {/* Comparison Summary */}
                <div className="mt-8 text-center">
                    <p className="text-neutral-400 text-sm mb-4">
                        Comparing stats can help you find training partners with similar goals or body types!
                    </p>
                    <button onClick={onBack} className="bg-white text-black font-bold py-3 px-8 rounded-full hover:bg-neutral-200 transition-colors">
                        Close Comparison
                    </button>
                </div>
            </main>
        </div>
    );
};

export default ProfileComparison;
