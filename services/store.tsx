import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Post, Event, Notification, AppView } from '../types';
import { MOCK_POSTS, MOCK_EVENTS, MOCK_NOTIFICATIONS } from '../constants';

interface AppContextType {
  view: AppView;
  setView: (view: AppView) => void;
  user: User | null;
  setUser: (user: User | null) => void;
  posts: Post[];
  addPost: (content: string, image?: string) => void;
  toggleLike: (postId: string) => void;
  events: Event[];
  toggleRSVP: (eventId: string) => void;
  notifications: Notification[];
  markNotificationsRead: () => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [view, setView] = useState<AppView>(AppView.ONBOARDING);
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const [events, setEvents] = useState<Event[]>(MOCK_EVENTS);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);

  // Simulate loading user from local storage
  useEffect(() => {
    const savedUser = localStorage.getItem('campusphere_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setView(AppView.HOME);
    }
  }, []);

  const addPost = (content: string, image?: string) => {
    if (!user) return;
    const newPost: Post = {
      id: Date.now().toString(),
      authorId: user.id,
      authorName: user.name,
      authorAvatar: user.avatar,
      content,
      image,
      likes: 0,
      comments: 0,
      timestamp: 'Just now',
      isLiked: false,
    };
    setPosts([newPost, ...posts]);
  };

  const toggleLike = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked
        };
      }
      return post;
    }));
  };

  const toggleRSVP = (eventId: string) => {
    setEvents(prev => prev.map(event => {
      if (event.id === eventId) {
        return {
          ...event,
          attendees: event.isRSVP ? event.attendees - 1 : event.attendees + 1,
          isRSVP: !event.isRSVP
        };
      }
      return event;
    }));
  };

  const markNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('campusphere_user');
    setView(AppView.AUTH);
  };

  return (
    <AppContext.Provider value={{
      view, setView,
      user, setUser,
      posts, addPost, toggleLike,
      events, toggleRSVP,
      notifications, markNotificationsRead,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};