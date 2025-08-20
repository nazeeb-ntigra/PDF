"use client";

import React from 'react';
import '../../styles/designSystem.css';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  hoverable?: boolean;
  className?: string;
  headerContent?: React.ReactNode;
  footerContent?: React.ReactNode;
}

export default function Card({
  children,
  title,
  subtitle,
  hoverable = true,
  className = '',
  headerContent,
  footerContent,
}: CardProps) {
  // Base classes from design system
  const baseClasses = 'powerdoc-card';
  
  // Add hover effect if specified
  const hoverClasses = hoverable ? 'hover:shadow-md hover:-translate-y-1' : '';
  
  // Compose the classes
  const cardClasses = [
    baseClasses,
    hoverClasses,
    className
  ].join(' ');
  
  return (
    <div className={cardClasses}>
      {/* Card Header - if title, subtitle or headerContent is provided */}
      {(title || subtitle || headerContent) && (
        <div className="mb-4">
          {/* Custom header content */}
          {headerContent}
          
          {/* Title and subtitle */}
          {!headerContent && (
            <>
              {title && <h3 className="powerdoc-text-xl powerdoc-font-semibold powerdoc-text-primary mb-1">{title}</h3>}
              {subtitle && <p className="powerdoc-text-sm text-gray-500">{subtitle}</p>}
            </>
          )}
        </div>
      )}
      
      {/* Card Content */}
      <div>{children}</div>
      
      {/* Card Footer - if footerContent is provided */}
      {footerContent && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          {footerContent}
        </div>
      )}
    </div>
  );
} 