import React, { useState } from 'react';
import { Icon } from './Icon';
import { Typography } from './Typography';
import '../../styles/designSystem.css';

// Navigation Button Component
interface NavButtonProps {
  children: React.ReactNode;
  direction: 'previous' | 'next';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export const NavButton: React.FC<NavButtonProps> = ({
  children,
  direction,
  onClick,
  disabled = false,
  className = ''
}) => {
  const baseClasses = 'border-2 border-[#322266] rounded-md px-4 py-2 text-sm font-medium flex items-center transition-all duration-200 bg-white text-[#322266] hover:bg-[#322266] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#322266] focus:ring-offset-2';
  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed hover:bg-white hover:text-[#322266]' : 'cursor-pointer';
  
  return (
    <button
      className={`${baseClasses} ${disabledClasses} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {direction === 'previous' && (
        <Icon name="menu" size="sm" className="w-4 h-4 mr-2 rotate-180" />
      )}
      {children}
      {direction === 'next' && (
        <Icon name="menu" size="sm" className="w-4 h-4 ml-2" />
      )}
    </button>
  );
};

// Status Badge Component
interface StatusBadgeProps {
  status: 'complete' | 'in-progress' | 'pending';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  className = ''
}) => {
  const statusConfig = {
    complete: { text: 'Complete', className: 'text-green-500' },
    'in-progress': { text: 'In Progress', className: 'text-blue-500' },
    pending: { text: 'Pending', className: 'text-yellow-500' },
  };

  const config = statusConfig[status];

  return (
    <span className={`text-xs font-medium ${config.className} ${className}`}>
      {config.text}
    </span>
  );
};

// Navigation Controls Component (as shown in design system)
export const NavigationControls: React.FC = () => {
  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
      <div className="mb-4">
        <Typography variant="caption" color="gray-500" className="mb-3">
          History of Saved States
        </Typography>
        <div className="flex space-x-2 mb-4">
          <NavButton direction="previous">Previous</NavButton>
          <NavButton direction="next">Next</NavButton>
        </div>
      </div>
      
      <div className="flex space-x-4 mb-4">
        <StatusBadge status="complete" />
        <StatusBadge status="in-progress" />
      </div>
      
      <div className="text-xs text-gray-600 uppercase font-medium">VIEW</div>
    </div>
  );
};

// Tabs Component
interface TabsProps {
  tabs: Array<{
    id: string;
    label: string;
    content?: React.ReactNode;
  }>;
  defaultActiveTab?: string;
  className?: string;
  onChange?: (tabId: string) => void;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultActiveTab,
  className = '',
  onChange
}) => {
  const [activeTab, setActiveTab] = useState(defaultActiveTab || tabs[0]?.id);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    onChange?.(tabId);
  };

  const activeTabContent = tabs.find(tab => tab.id === activeTab)?.content;

  return (
    <div className={className}>
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`border-b-2 py-2 px-1 text-sm font-medium transition-colors duration-200 ${
                activeTab === tab.id
                  ? 'border-[#322266] text-white bg-[#322266] rounded-t-md'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              onClick={() => handleTabChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
      {activeTabContent && (
        <div className="pt-4">
          {activeTabContent}
        </div>
      )}
    </div>
  );
};

// Tabs showcase component
export const TabsShowcase: React.FC = () => {
  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      content: <Typography variant="body2" color="gray-600">Overview content goes here...</Typography>
    },
    {
      id: 'analytics',
      label: 'Analytics',
      content: <Typography variant="body2" color="gray-600">Analytics content goes here...</Typography>
    },
    {
      id: 'settings',
      label: 'Settings',
      content: <Typography variant="body2" color="gray-600">Settings content goes here...</Typography>
    },
  ];

  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
      <Tabs tabs={tabs} defaultActiveTab="overview" />
    </div>
  );
}; 