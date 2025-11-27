import { useState, useEffect } from 'react';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Viewer';
  status: 'Active' | 'Inactive';
  lastLogin: string;
  avatar: string;
}

const MOCK_USERS: User[] = [
  {
    id: 1,
    name: 'Alice Freeman',
    email: 'alice@example.com',
    role: 'Admin',
    status: 'Active',
    lastLogin: '2024-03-10T10:30:00Z',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces'
  },
  {
    id: 2,
    name: 'Bob Smith',
    email: 'bob@example.com',
    role: 'Editor',
    status: 'Active',
    lastLogin: '2024-03-09T14:20:00Z',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&crop=faces'
  },
  {
    id: 3,
    name: 'Charlie Davis',
    email: 'charlie@example.com',
    role: 'Viewer',
    status: 'Inactive',
    lastLogin: '2024-02-28T09:15:00Z',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=faces'
  },
  {
    id: 4,
    name: 'Diana Prince',
    email: 'diana@example.com',
    role: 'Admin',
    status: 'Active',
    lastLogin: '2024-03-11T08:45:00Z',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=faces'
  },
  {
    id: 5,
    name: 'Evan Wright',
    email: 'evan@example.com',
    role: 'Viewer',
    status: 'Active',
    lastLogin: '2024-03-01T11:00:00Z',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces'
  }
];

// Simulating a database with local storage persistence for the session
let users = [...MOCK_USERS];

export const db = {
  getUsers: async (): Promise<User[]> => {
    await new Promise(resolve => setTimeout(resolve, 400)); // Simulate network delay
    return [...users];
  },

  getUser: async (id: number): Promise<User | undefined> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return users.find(u => u.id === id);
  },

  createUser: async (user: Omit<User, 'id' | 'lastLogin' | 'avatar'>): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 600));
    const newUser: User = {
      ...user,
      id: Math.max(...users.map(u => u.id)) + 1,
      lastLogin: new Date().toISOString(),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`
    };
    users = [newUser, ...users];
    return newUser;
  },

  updateUser: async (id: number, updates: Partial<User>): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    users = users.map(u => u.id === id ? { ...u, ...updates } : u);
    return users.find(u => u.id === id)!;
  },

  deleteUser: async (id: number): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    users = users.filter(u => u.id !== id);
  }
};
