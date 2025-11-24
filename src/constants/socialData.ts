
import type { SocialPost, SocialUser, SocialThread, FoodVideo, SocialMessage, Story, SocialNotification } from '../types';

// --- USERS ---
export const SOCIAL_USERS: Record<string, SocialUser> = {
    'u1': { id: 'u1', username: 'fit_sarah', displayName: 'Sarah Jenkins', avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Sarah', isOnline: true },
    'u2': { id: 'u2', username: 'iron_mike', displayName: 'Mike T.', avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Mike', lastSeen: '10m ago' },
    'u3': { id: 'u3', username: 'asha_cooks', displayName: 'Asha', avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Asha', isOnline: false, lastSeen: '2h ago' },
    'u4': { id: 'u4', username: 'rajat_runs', displayName: 'Rajat', avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Rajat', isOnline: true },
    'u5': { id: 'u5', username: 'yoga_with_priya', displayName: 'Priya K.', avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Priya', lastSeen: '1d ago' },
    'u6': { id: 'u6', username: 'coach_david', displayName: 'Coach David', avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=David' },
    'me': { id: 'me', username: 'you', displayName: 'You', avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=You' }
};

// --- FEED POSTS ---
export const SOCIAL_POSTS: SocialPost[] = [
    {
        id: 'p1',
        authorId: 'u3',
        createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(), // 45 mins ago
        tags: ['nutrition', 'street-food-healthy', 'dinner'],
        contentText: 'Quick grilled chicken shawarma bowl — 420 kcal. Low oil, high protein. Who said healthy food is boring? 🥗🔥',
        media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1529006557810-274082614e68?q=80&w=2000&auto=format&fit=crop' }],
        stats: { likes: 120, comments: 10, shares: 4 },
        activityData: { type: 'meal', value: '420 kcal', subValue: '45g Protein' }
    },
    {
        id: 'p2',
        authorId: 'u4',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), // 3 hours ago
        tags: ['cardio', 'running', 'morning-grind'],
        contentText: 'Morning hill sprints. 5 sets of 200m. My legs are jelly but the view was worth it! 🏃‍♂️💨',
        media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1552674605-46d536d33cbc?q=80&w=2000&auto=format&fit=crop' }],
        stats: { likes: 85, comments: 12, shares: 2 },
        activityData: { type: 'run', value: '5.2 km', subValue: '28:10 min' }
    },
    {
        id: 'p3',
        authorId: 'u2',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
        tags: ['strength', 'pr', 'gym-life'],
        contentText: 'Finally hit 100kg on Bench Press! Hard work pays off. Focus on form over ego lifting. 💪',
        media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop' }],
        stats: { likes: 243, comments: 45, shares: 12 },
        activityData: { type: 'workout', value: 'Bench Press', subValue: '100kg x 1' }
    },
    {
        id: 'p4',
        authorId: 'u5',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
        tags: ['yoga', 'mindfulness', 'recovery'],
        contentText: '15 min flow for hip mobility. Do this after your leg day to reduce soreness. Namaste 🙏',
        media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=2000&auto=format&fit=crop' }],
        stats: { likes: 156, comments: 8, shares: 30 }
    },
    {
        id: 'p5',
        authorId: 'u1',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        tags: ['strategy', 'motivation'],
        contentText: 'Just updated my PPL split for the next 8 weeks. Adding more volume on pull days. What\'s everyone focusing on this month?',
        media: [],
        stats: { likes: 45, comments: 22, shares: 0 }
    },
    {
        id: 'p6',
        authorId: 'u6',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
        tags: ['tips', 'form-check'],
        contentText: 'Stop swinging on your bicep curls! Keep your elbows tucked. Isolation is key.',
        media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2000&auto=format&fit=crop' }],
        stats: { likes: 312, comments: 56, shares: 89 }
    }
];

// --- FOOD VIDEOS ---
export const FOOD_VIDEOS: FoodVideo[] = [
    { id: 'fv1', title: 'High Protein Oats', authorName: 'Asha', duration: '0:45', calories: 350, isHealthy: true, videoUrl: '', posterUrl: 'https://images.unsplash.com/photo-1517417196717-29c3fa457bed?q=80&w=600&auto=format&fit=crop' },
    { id: 'fv2', title: 'Avocado Toast', authorName: 'FitSarah', duration: '0:30', calories: 280, isHealthy: true, videoUrl: '', posterUrl: 'https://images.unsplash.com/photo-1588137372308-15f75323ca8d?q=80&w=600&auto=format&fit=crop' },
    { id: 'fv3', title: 'Green Smoothie', authorName: 'Rajat', duration: '0:55', calories: 180, isHealthy: true, videoUrl: '', posterUrl: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?q=80&w=600&auto=format&fit=crop' },
    { id: 'fv4', title: 'Chicken Salad', authorName: 'Coach', duration: '1:10', calories: 450, isHealthy: true, videoUrl: '', posterUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop' },
    { id: 'fv5', title: 'Protein Pancakes', authorName: 'Mike', duration: '0:50', calories: 320, isHealthy: true, videoUrl: '', posterUrl: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=600&auto=format&fit=crop' },
];

// --- MESSAGES ---
export const SOCIAL_THREADS: SocialThread[] = [
    {
        id: 't1',
        participants: [SOCIAL_USERS['u3']],
        unreadCount: 2,
        lastMessage: { id: 'm1', threadId: 't1', senderId: 'u3', text: 'Recipe sent! Let me know if you try it.', createdAt: new Date().toISOString(), status: 'delivered', isMe: false }
    },
    {
        id: 't2',
        participants: [SOCIAL_USERS['u2']],
        unreadCount: 0,
        lastMessage: { id: 'm2', threadId: 't2', senderId: 'me', text: 'Awesome, see you at the gym at 6.', createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(), status: 'read', isMe: true }
    },
    {
        id: 't3',
        participants: [SOCIAL_USERS['u6']],
        unreadCount: 0,
        lastMessage: { id: 'm3', threadId: 't3', senderId: 'u6', text: 'Check your form on that last set.', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), status: 'read', isMe: false }
    }
];

export const MOCK_MESSAGES: SocialMessage[] = [
    { id: 'm_hist_1', threadId: 't1', senderId: 'me', text: 'Hey Asha! Loved that Shawarma bowl post.', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), status: 'read', isMe: true },
    { id: 'm_hist_2', threadId: 't1', senderId: 'u3', text: 'Thanks! It\'s super easy to make.', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 1.9).toISOString(), status: 'read', isMe: false },
    { id: 'm_hist_3', threadId: 't1', senderId: 'me', text: 'Can you share the spice mix?', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 1.8).toISOString(), status: 'read', isMe: true },
    { id: 'm1', threadId: 't1', senderId: 'u3', text: 'Recipe sent! Let me know if you try it.', createdAt: new Date().toISOString(), status: 'delivered', isMe: false }
];

// --- STORIES ---
export const SOCIAL_STORIES: Story[] = [
    {
        id: 's1',
        authorId: 'u1',
        media: { type: 'image', url: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1000&auto=format&fit=crop' },
        createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 23.5).toISOString(),
        viewed: false
    },
    {
        id: 's2',
        authorId: 'u2',
        media: { type: 'image', url: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=1000&auto=format&fit=crop' },
        createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 22).toISOString(),
        viewed: false
    },
    {
        id: 's3',
        authorId: 'u4',
        media: { type: 'image', url: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=1000&auto=format&fit=crop' },
        createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 20).toISOString(),
        viewed: true
    }
];

// --- NOTIFICATIONS ---
export const SOCIAL_NOTIFICATIONS: SocialNotification[] = [
    { id: 'n1', type: 'like', actorId: 'u2', postId: 'p1', createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(), read: false },
    { id: 'n2', type: 'comment', actorId: 'u4', postId: 'p1', text: 'Looks delicious! 😋', createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(), read: false },
    { id: 'n3', type: 'follow', actorId: 'u5', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), read: true },
    { id: 'n4', type: 'system', text: 'Welcome to lockIn Social! Connect with others.', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), read: true },
];
