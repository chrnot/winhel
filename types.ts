
// Add React import to provide access to the React namespace for types like ReactNode
import React from 'react';

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}