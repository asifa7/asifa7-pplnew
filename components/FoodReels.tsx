
import React from 'react';
import type { FoodVideo } from '../types';

const FoodCard: React.FC<{ video: FoodVideo }> = ({ video }) => (
    <div className="relative flex-shrink-0 w-32 h-48 rounded-xl overflow-hidden bg-neutral-800 group cursor-pointer shadow-lg">
        <img src={video.posterUrl} alt={video.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90"></div>
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm px-1.5 py-0.5 rounded text-[10px] font-mono text-white">
            {video.duration}
        </div>
        {video.isHealthy && (
            <div className="absolute top-2 left-2 bg-green-500/90 text-white text-[10px] font-bold px-1.5 rounded shadow-sm">
                Healthy
            </div>
        )}
        <div className="absolute bottom-2 left-2 right-2">
            <p className="text-white text-xs font-bold leading-tight line-clamp-2 drop-shadow-md">{video.title}</p>
            <p className="text-neutral-400 text-[10px] mt-0.5 flex items-center gap-1">
                <span>{video.calories} kcal</span>
                <span>•</span>
                <span className="truncate">{video.authorName}</span>
            </p>
        </div>
    </div>
);

interface FoodReelsProps {
    videos: FoodVideo[];
    onSeeAll?: () => void;
}

const FoodReels: React.FC<FoodReelsProps> = ({ videos, onSeeAll }) => {
    return (
        <div className="mt-8 mb-6">
            <div className="flex items-center justify-between mb-4 px-1">
                <h3 className="font-bold text-xl text-neutral-800 dark:text-neutral-200">Healthy Shorts</h3>
                <button onClick={onSeeAll} className="text-xs text-pink-500 font-bold uppercase tracking-wider hover:text-pink-400">See All</button>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar px-1">
                {videos.map(video => (
                    <FoodCard key={video.id} video={video} />
                ))}
            </div>
        </div>
    );
};

export default FoodReels;
