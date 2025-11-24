
import React, { useMemo, useState } from 'react';
import type { UserProfile, Session, DailyLog, FoodItem } from '../types';
import Icon from './common/Icon';

// --- MOCK DATA FOR VISUALS ---
const MOCK_PROGRAMS = [
    { id: 1, title: 'Corso Pilates', author: 'Luca Petrelli', rating: 3.2, downloads: '1,871', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=500&auto=format&fit=crop' },
    { id: 2, title: 'Full body Workout', author: 'Luca Petrelli', rating: 5, downloads: '9', image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=500&auto=format&fit=crop' },
    { id: 3, title: 'HIIT Burn', author: 'Luca Petrelli', rating: 4.8, downloads: '340', image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=500&auto=format&fit=crop' },
];

// --- CHART COMPONENT ---
const WeeklyActivityChart: React.FC<{ sessions: Session[] }> = ({ sessions }) => {
    // Mocking a line chart for the visual using SVG
    // In a real app, calculate points based on daily session duration/volume
    // If no sessions (mock user), generate some random data
    const points = sessions.length > 0 
        ? [10, 40, 25, 35, 20, 50, 45, 20, 25, 10] 
        : [15, 30, 20, 45, 30, 60, 40, 25, 35, 15]; 
        
    const width = 100;
    const height = 40;
    const maxX = points.length - 1;
    const maxY = Math.max(...points);
    
    const polylinePoints = points.map((y, i) => {
        const xPos = (i / maxX) * width;
        const yPos = height - (y / maxY) * height;
        return `${xPos},${yPos}`;
    }).join(' ');

    return (
        <div className="w-full h-24 relative mt-4">
            <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="w-full h-full overflow-visible">
                {/* Gradient fill */}
                <defs>
                    <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path 
                    d={`M0,${height} L${polylinePoints.replace(/ /g, ' L')} L${width},${height} Z`} 
                    fill="url(#chartGradient)" 
                />
                {/* Line */}
                <polyline 
                    points={polylinePoints} 
                    fill="none" 
                    stroke="#3b82f6" 
                    strokeWidth="1.5" 
                    vectorEffect="non-scaling-stroke"
                />
                {/* Dots */}
                {points.map((y, i) => {
                    const xPos = (i / maxX) * width;
                    const yPos = height - (y / maxY) * height;
                    return (
                        <circle key={i} cx={xPos} cy={yPos} r="1.5" fill="#3b82f6" stroke="#000" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
                    );
                })}
            </svg>
            {/* Axis Lines */}
            <div className="absolute inset-0 border-b border-white/10 pointer-events-none"></div>
            <div className="absolute top-1/2 left-0 right-0 border-b border-dashed border-white/10 pointer-events-none"></div>
        </div>
    );
};

interface ProfileProps {
  profile: UserProfile;
  sessions: Session[];
  dailyLogs: DailyLog[];
  foodDatabase: FoodItem[];
  onBack?: () => void;
  onViewHistory?: () => void;
  isCurrentUser?: boolean;
  isFollowing?: boolean;
  onToggleFollow?: () => void;
  onCompare?: () => void;
}

const Profile: React.FC<ProfileProps> = ({ profile, sessions, onBack, onViewHistory, isCurrentUser = true, isFollowing = false, onToggleFollow, onCompare }) => {
    const [chartTab, setChartTab] = useState<'Duration' | 'Volume' | 'Workouts'>('Duration');

    // Calculated stats
    const workoutCount = sessions.length > 0 ? sessions.length : Math.floor(Math.random() * 50) + 10; // Mock if empty for others
    const followingCount = profile.following?.length || 41;
    const followersCount = 150; // Mock

    // Calculate mock "This week" duration
    const thisWeekDuration = useMemo(() => {
        // Just summing up arbitrary minutes based on volume for visualization
        const recentSessions = sessions.slice(-5);
        const mins = recentSessions.reduce((acc, s) => acc + (s.exercises.length * 10), 0);
        const displayMins = mins || Math.floor(Math.random() * 300) + 120; // Mock if 0
        const hours = Math.floor(displayMins / 60);
        const remainingMins = displayMins % 60;
        return `${hours}h ${remainingMins}m`;
    }, [sessions]);

    return (
        <div className="bg-black min-h-screen text-white font-sans pb-20">
            {/* Header */}
            <header className="flex items-center justify-between p-4 sticky top-0 bg-black/90 backdrop-blur-md z-10">
                <button onClick={onBack} className="text-white p-2 -ml-2">
                    <Icon name="chevronLeft" className="w-6 h-6" />
                </button>
                <h1 className="text-lg font-semibold">Profile</h1>
                <button className="text-white p-2 -mr-2">
                    <i className="fas fa-ellipsis-v"></i>
                </button>
            </header>

            <main className="px-4">
                {/* Profile Info */}
                <div className="flex flex-col items-center text-center mb-6">
                    <div className="relative mb-4">
                        <img 
                            src={profile.profileImage || `https://api.dicebear.com/8.x/initials/svg?seed=${profile.name}`} 
                            alt="Profile" 
                            className="w-24 h-24 rounded-full object-cover border-2 border-white/10" 
                        />
                    </div>
                    
                    <div className="flex items-center gap-1 mb-4">
                        <h2 className="text-xl font-bold">{profile.name}</h2>
                        {/* Mock verification badge for everyone for style */}
                        <i className="fas fa-check-circle text-blue-500 text-sm"></i>
                    </div>

                    <div className="flex justify-center w-full max-w-xs mb-6 divide-x divide-white/20">
                        <div className="px-4 text-center">
                            <p className="font-bold text-lg">{workoutCount}</p>
                            <p className="text-xs text-gray-400">Workouts</p>
                        </div>
                        <div className="px-4 text-center">
                            <p className="font-bold text-lg">{followersCount}</p>
                            <p className="text-xs text-gray-400">Followers</p>
                        </div>
                        <div className="px-4 text-center">
                            <p className="font-bold text-lg">{followingCount}</p>
                            <p className="text-xs text-gray-400">Following</p>
                        </div>
                    </div>

                    {isCurrentUser ? (
                        <button className="bg-white text-black font-bold py-2.5 px-10 rounded-full mb-6 hover:bg-gray-200 transition-colors w-48">
                            Edit Profile
                        </button>
                    ) : (
                        <button 
                            onClick={onToggleFollow}
                            className={`font-bold py-2.5 px-10 rounded-full mb-6 transition-colors w-48 ${
                                isFollowing 
                                ? 'bg-transparent border border-white/30 text-white hover:bg-white/10' 
                                : 'bg-blue-600 text-white hover:bg-blue-500'
                            }`}
                        >
                            {isFollowing ? 'Following' : 'Follow'}
                        </button>
                    )}

                    <div className="text-sm text-gray-300 space-y-1">
                        <p className="uppercase font-bold text-white">PERSONAL TRAINER</p>
                        <p>{profile.bio?.[0] || "Fitness Enthusiast"}</p>
                        <p>{profile.bio?.[1] || "Certified Coach"}</p>
                        <div className="flex justify-center items-center gap-1 mt-2 text-white">
                            <i className="fab fa-instagram"></i> <span>{profile.instagram || "Instagram"}</span>
                        </div>
                    </div>
                </div>

                {/* Chart Section */}
                <div className="mb-8">
                    <div className="flex items-baseline gap-2 mb-2">
                        <p className="text-gray-400 text-sm">This week</p>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{thisWeekDuration}</h3>
                    
                    <WeeklyActivityChart sessions={sessions} />
                    
                    <div className="flex gap-2 mt-6">
                        {['Duration', 'Volume', 'Workouts'].map((tab) => (
                            <button 
                                key={tab}
                                onClick={() => setChartTab(tab as any)}
                                className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                                    chartTab === tab 
                                    ? 'border-blue-500 text-blue-400' 
                                    : 'border-white/20 text-gray-400 hover:border-white/40'
                                }`}
                            >
                                <div className="flex items-center gap-2">
                                    {tab === 'Duration' && <i className="far fa-clock"></i>}
                                    {tab === 'Volume' && <i className="fas fa-chart-bar"></i>}
                                    {tab === 'Workouts' && <i className="fas fa-dumbbell"></i>}
                                    {tab}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Action List */}
                <div className="space-y-1 mb-8">
                    {/* Compare Option - Hidden for Current User */}
                    {!isCurrentUser && (
                        <button onClick={onCompare} className="w-full flex items-center justify-between p-4 bg-white/5 rounded-t-2xl border-b border-white/10 hover:bg-white/10 transition-colors group">
                            <div className="flex items-center gap-3">
                                <div className="flex -space-x-2">
                                    <img src={profile.profileImage || `https://api.dicebear.com/8.x/initials/svg?seed=${profile.name}`} className="w-8 h-8 rounded-full border border-black bg-gray-700" alt="Them" />
                                    {/* Placeholder for 'Me' avatar, in real flow passed or default */}
                                    <div className="w-8 h-8 rounded-full border border-black bg-gray-600 flex items-center justify-center text-xs font-bold">Me</div>
                                </div>
                                <span className="font-semibold">Compare with You</span>
                            </div>
                            <Icon name="chevronRight" className="text-gray-500 w-5 h-5 group-hover:text-white transition-colors" />
                        </button>
                    )}
                    
                    {isCurrentUser && (
                        <button onClick={onViewHistory} className="w-full flex items-center justify-between p-4 bg-white/5 rounded-t-2xl border-b border-white/10 hover:bg-white/10 transition-colors">
                            <div className="flex items-center gap-4">
                                <i className="fas fa-history text-gray-400 text-lg"></i>
                                <span className="font-semibold">Workout history</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-gray-500 text-sm">{workoutCount} workouts</span>
                                <Icon name="chevronRight" className="text-gray-500 w-5 h-5" />
                            </div>
                        </button>
                    )}

                    <button className={`w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 transition-colors ${isCurrentUser ? 'rounded-b-2xl' : (!isCurrentUser ? 'rounded-b-2xl' : '')}`}>
                        <div className="flex items-center gap-4">
                            <i className="fas fa-share text-gray-400 text-lg"></i>
                            <span className="font-semibold">Shared Programs</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-gray-500 text-sm">{MOCK_PROGRAMS.length}</span>
                            <Icon name="chevronRight" className="text-gray-500 w-5 h-5" />
                        </div>
                    </button>
                </div>

                {/* Programs Grid */}
                <div className="mb-8">
                    <h3 className="text-lg font-bold mb-4">Programs by {profile.name.split(' ')[0]}</h3>
                    <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory no-scrollbar">
                        {MOCK_PROGRAMS.map(program => (
                            <div key={program.id} className="flex-shrink-0 w-40 snap-start">
                                <div className="relative w-40 h-40 rounded-xl overflow-hidden mb-2 bg-gray-800">
                                    <img src={program.image} alt={program.title} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                                </div>
                                <h4 className="font-semibold text-sm truncate">{program.title}</h4>
                                <div className="flex items-center gap-1 text-xs text-gray-400 mb-1">
                                    <i className="fas fa-star text-white text-[10px]"></i> {program.rating} · {program.downloads} Downloads
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Profile;
