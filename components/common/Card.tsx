
import React from 'react';

interface CardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  bg?: string;
}

export const Card: React.FC<CardProps> = ({ title, children, className = '', bg = 'bg-white' }) => (
    <div className={`${bg} rounded-lg shadow-md p-6 ${className}`}>
        <h3 className="text-xl font-bold text-primary mb-4">{title}</h3>
        {children}
    </div>
);
