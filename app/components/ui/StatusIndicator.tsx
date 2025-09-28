import React from 'react';
import { cn } from '@/app/utils/cn';

interface StatusIndicatorProps {
  status: 'online' | 'offline' | 'building';
  statusText: string;
  className?: string;
}

const StatusIndicator = ({ status, statusText, className }: StatusIndicatorProps) => {
  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-500',
    building: 'bg-yellow-500',
  };

  return (
    <div className={cn("flex items-center space-x-2", className)}>
      <div className={cn(
        "h-2.5 w-2.5 rounded-full animate-pulse",
        statusColors[status]
      )} />
      <span className="text-sm text-gray-300">{statusText}</span>
    </div>
  );
};

export default StatusIndicator;