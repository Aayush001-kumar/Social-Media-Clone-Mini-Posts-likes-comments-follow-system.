import { Post, Event, Notification } from './types';

export const AVAILABLE_PASSIONS = [
  "Photography", "Coding", "Music", "Art", "Gaming", 
  "Fitness", "Travel", "Foodie", "Design", "Reading", 
  "Science", "Movies", "Dancing", "Startups"
];

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    authorId: 'user2',
    authorName: 'Sarah Jenkins',
    authorAvatar: 'https://picsum.photos/seed/sarah/100/100',
    content: 'Just finished the hackathon! 🚀 The energy was insane. Check out our project setup.',
    image: 'https://picsum.photos/seed/hackathon/800/600',
    likes: 124,
    comments: 12,
    timestamp: '2h ago',
    isLiked: false
  },
  {
    id: '2',
    authorId: 'user3',
    authorName: 'David Chen',
    authorAvatar: 'https://picsum.photos/seed/david/100/100',
    content: 'Sunset at the quad is unmatched today. 🌅 #CampusLife',
    image: 'https://picsum.photos/seed/sunset/800/600',
    likes: 89,
    comments: 5,
    timestamp: '4h ago',
    isLiked: true
  },
  {
    id: '3',
    authorId: 'user4',
    authorName: 'Emily Blunt',
    authorAvatar: 'https://picsum.photos/seed/emily/100/100',
    content: 'Anyone up for a study session at the library? 📚 Coffee is on me!',
    likes: 45,
    comments: 23,
    timestamp: '5h ago',
    isLiked: false
  }
];

export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Neon Night Mixer',
    date: 'Fri, Oct 24 • 9:00 PM',
    location: 'Student Union Hall',
    image: 'https://picsum.photos/seed/party/400/300',
    attendees: 342,
    category: 'Social',
    isTrending: true
  },
  {
    id: 'e2',
    title: 'Tech Talk: AI Future',
    date: 'Tue, Oct 28 • 2:00 PM',
    location: 'Auditorium B',
    image: 'https://picsum.photos/seed/tech/400/300',
    attendees: 120,
    category: 'Academic',
    isTrending: true
  },
  {
    id: 'e3',
    title: 'Campus Jazz Night',
    date: 'Thu, Oct 30 • 7:00 PM',
    location: 'The Blue Room',
    image: 'https://picsum.photos/seed/jazz/400/300',
    attendees: 85,
    category: 'Music',
    isTrending: false
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'like',
    message: 'Sarah Jenkins liked your post',
    timestamp: '10m ago',
    read: false
  },
  {
    id: 'n2',
    type: 'rsvp',
    message: 'You are going to Neon Night Mixer',
    timestamp: '1h ago',
    read: true
  },
  {
    id: 'n3',
    type: 'system',
    message: 'Welcome to Campusphere! Complete your profile.',
    timestamp: '1d ago',
    read: true
  }
];