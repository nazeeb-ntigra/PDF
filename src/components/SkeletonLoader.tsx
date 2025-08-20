"use client";

import React from 'react';

interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  borderRadius?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  width = '100%',
  height = '100%',
  borderRadius = '0.5rem',
}) => {
  return (
    <div
      className={`skeleton-pulse ${className}`}
      style={{
        width,
        height,
        borderRadius,
      }}
    />
  );
};

export const CardSkeleton: React.FC = () => {
  return (
    <div className="dashboard-card p-8 h-[320px]">
      <div className="flex justify-between items-center mb-6">
        <Skeleton width="180px" height="28px" />
        <Skeleton width="42px" height="42px" borderRadius="9999px" />
      </div>
      <Skeleton width="100px" height="20px" className="mb-4" />
      <Skeleton width="100%" height="150px" className="mt-auto" />
    </div>
  );
};

export const TableSkeleton: React.FC = () => {
  return (
    <div className="dashboard-card">
      <div className="p-6 flex justify-between items-center">
        <Skeleton width="160px" height="28px" />
        <div className="flex gap-2">
          <Skeleton width="28px" height="28px" borderRadius="4px" />
          <Skeleton width="28px" height="28px" borderRadius="4px" />
          <Skeleton width="28px" height="28px" borderRadius="4px" />
        </div>
      </div>
      
      <div className="p-6 pt-0 flex gap-6 overflow-x-auto">
        <Skeleton width="60px" height="24px" />
        <Skeleton width="80px" height="24px" />
        <Skeleton width="140px" height="24px" />
      </div>
      
      <div className="p-2">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center p-4 border-b border-gray-100 last:border-0">
            <div className="flex items-center gap-4 flex-1">
              <Skeleton width="40px" height="40px" borderRadius="9999px" />
              <div>
                <Skeleton width="120px" height="16px" className="mb-2" />
                <Skeleton width="100px" height="14px" />
              </div>
            </div>
            <Skeleton width="80px" height="24px" />
          </div>
        ))}
      </div>
    </div>
  );
};

export const AnalyticsTableSkeleton: React.FC = () => {
  return (
    <div className="dashboard-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[640px]">
          <thead>
            <tr className="bg-gray-50">
              {[...Array(7)].map((_, i) => (
                <th key={i} className="py-4 px-4 md:px-5 text-left">
                  <Skeleton width={i === 0 ? "80px" : i === 6 ? "120px" : "100px"} height="16px" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...Array(6)].map((_, rowIndex) => (
              <tr key={rowIndex} className="border-b border-gray-100">
                {[...Array(7)].map((_, colIndex) => (
                  <td key={colIndex} className="py-4 px-4 md:px-5">
                    {colIndex === 4 ? (
                      <div>
                        <Skeleton width="80px" height="16px" className="mb-2" />
                        <Skeleton width="60px" height="12px" />
                      </div>
                    ) : colIndex === 6 ? (
                      <div className="flex flex-wrap gap-2">
                        <Skeleton width="80px" height="24px" borderRadius="4px" />
                        <Skeleton width="80px" height="24px" borderRadius="4px" />
                      </div>
                    ) : (
                      <Skeleton width={colIndex === 2 ? "120px" : "80px"} height="16px" />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="flex justify-end items-center flex-wrap gap-2 p-4 md:p-5 border-t border-gray-100">
        <Skeleton width="100px" height="36px" borderRadius="4px" />
        <Skeleton width="36px" height="36px" borderRadius="4px" />
        <Skeleton width="36px" height="36px" borderRadius="4px" />
        <Skeleton width="36px" height="36px" borderRadius="4px" />
        <Skeleton width="100px" height="36px" borderRadius="4px" />
      </div>
    </div>
  );
};

export const LoginSkeleton: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-screen w-screen bg-gray-50">
      <div className="flex flex-col items-center">
        <Skeleton width="260px" height="60px" className="mb-8" />
        <Skeleton width="220px" height="32px" className="mb-4" />
        <Skeleton width="160px" height="16px" className="mb-12" />
        <Skeleton width="320px" height="400px" className="rounded-lg" />
      </div>
    </div>
  );
};

export default {
  Skeleton,
  CardSkeleton,
  TableSkeleton,
  AnalyticsTableSkeleton,
  LoginSkeleton
}; 