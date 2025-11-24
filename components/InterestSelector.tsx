
import React from 'react';

interface InterestSelectorProps {
    availableInterests: string[];
    selectedInterests: string[];
    onToggleInterest: (interest: string) => void;
}

const InterestSelector: React.FC<InterestSelectorProps> = ({ availableInterests, selectedInterests, onToggleInterest }) => {
    return (
        <div className="p-5 bg-neutral-100 dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800">
            <h3 className="font-bold text-lg mb-2 text-text-base">Feed Preferences</h3>
            <p className="text-sm text-neutral-500 mb-4">Select topics to customize your community feed.</p>
            <div className="flex flex-wrap gap-2">
                {availableInterests.map(interest => {
                    const isSelected = selectedInterests.includes(interest);
                    return (
                        <button
                            key={interest}
                            onClick={() => onToggleInterest(interest)}
                            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                                isSelected
                                ? 'bg-primary text-primary-content shadow-md'
                                : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-500 hover:bg-neutral-300 dark:hover:bg-neutral-700'
                            }`}
                        >
                            {interest}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default InterestSelector;
