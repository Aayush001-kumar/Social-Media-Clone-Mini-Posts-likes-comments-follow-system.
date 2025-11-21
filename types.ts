export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  passions: string[];
  bio?: string;
  badges?: string[];
  stats?: {
    followers: number;
    following: number;
    posts: number;
  };
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: string;
  isLiked?: boolean;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  image: string;
  attendees: number;
  category: string;
  isTrending?: boolean;
  isRSVP?: boolean;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'rsvp' | 'system';
  message: string;
  timestamp: string;
  read: boolean;
  icon?: string;
}

export enum AppView {
  ONBOARDING = 'ONBOARDING',
  AUTH = 'AUTH',
  HOME = 'HOME',
  EXPLORE = 'EXPLORE',
  NOTIFICATIONS = 'NOTIFICATIONS',
  PROFILE = 'PROFILE',
  SEARCH = 'SEARCH'
}