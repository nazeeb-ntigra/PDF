"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Link from "next/link";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
  ChartData,
  ChartOptions,
  TooltipItem,
} from "chart.js";
import { CardSkeleton, TableSkeleton } from "@/components/SkeletonLoader";
import ActivityLogs from "@/components/ActivityLogs";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

// Sample data for the left table
const salesData = [
  {
    date: "15,Sep, 2024",
    author: {
      name: "Piper Aerostar",
      company: "Iper aircraft .jsp",
      image: "/images/Ellipse 5.png"
    },
    amount: "730.00$"
  },
  {
    author: {
      name: "Piper Aerostar",
      company: "Iper aircraft .jsp",
      image: "/images/Ellipse 5-1.png"
    },
    amount: "730.00$"
  },
  {
    author: {
      name: "Piper Aerostar",
      company: "Iper aircraft .jsp",
      image: "/images/Ellipse 5-2.png"
    },
    amount: "730.00$"
  },
  {
    author: {
      name: "Piper Aerostar",
      company: "Iper aircraft .jsp",
      image: "/images/Ellipse 5-3.png"
    },
    amount: "730.00$"
  },
  {
    date: "15,Sep, 2024",
    author: {
      name: "Piper Aerostar",
      company: "Iper aircraft .jsp",
      image: "/images/Ellipse 5-4.png"
    },
    amount: "730.00$"
  }
];

// Sample data for the team progress table
const teamData = [
  {
    avatar: "/images/Ellipse 5-1.png",
    author: "Piper Aerostar",
    company: "Dentist",
    details: "Iper aircraft .jsp",
    subDetails: "Web, UI UX Design",
    progress: 65,
    progressColor: "#5B39D9"
  },
  {
    avatar: "/images/Ellipse 5-2.png",
    author: "Piper Aerostar",
    company: "Dentist",
    details: "Iper aircraft .jsp",
    subDetails: "Web, UI UX Design",
    progress: 65,
    progressColor: "#E83A6F"
  },
  {
    avatar: "/images/Ellipse 5-3.png",
    author: "Piper Aerostar",
    company: "Dentist",
    details: "Iper aircraft .jsp",
    subDetails: "Web, UI UX Design",
    progress: 65,
    progressColor: "#F1695B"
  },
  {
    avatar: "/images/Ellipse 5-4.png",
    author: "Piper Aerostar",
    company: "Dentist",
    details: "Iper aircraft .jsp",
    subDetails: "Web, UI UX Design",
    progress: 65,
    progressColor: "#F1695B"
  },
  {
    avatar: "/images/Ellipse 5.png",
    author: "Piper Aerostar",
    company: "Dentist",
    details: "Iper aircraft .jsp",
    subDetails: "Web, UI UX Design",
    progress: 65,
    progressColor: "#F1695B"
  }
];

export default function Dashboard() {
  const [hoverOrder, setHoverOrder] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showActivityLogs, setShowActivityLogs] = useState(false);
  
  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Chart data for Orders graph
  const chartData: ChartData<'line'> = {
    labels: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
    datasets: [
      {
        fill: true,
        label: "Visits",
        data: [5000, 8000, 6000, 15000, 12000, 7000, 10000, 15000],
        borderColor: "#E83A6F",
        backgroundColor: "rgba(232, 58, 111, 0.2)",
        borderWidth: 2,
        tension: 0.4,
        pointBackgroundColor: "#E83A6F",
        pointBorderColor: "#FFFFFF",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6
      }
    ]
  };
  
  // Chart options for Orders graph
  const chartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: {
        top: 0,
        right: 0,
        bottom: 5,
        left: 0
      }
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: "#FFFFFF",
        titleColor: "#23213D",
        bodyColor: "#94A3B8",
        borderColor: "#E2E8F0",
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        titleFont: {
          size: 14,
          weight: 'bold'
        },
        bodyFont: {
          size: 12
        },
        callbacks: {
          title: function(context: TooltipItem<'line'>[]) {
            return `${context[0].label}`;
          },
          label: function(context: TooltipItem<'line'>) {
            return `${context.dataset.label}: ${context.parsed.y.toLocaleString()} visits`;
          }
        }
      }
    },
    scales: {
      y: {
        display: false,
        beginAtZero: true,
        grid: {
          display: false
        }
      },
      x: {
        display: false,
        grid: {
          display: false
        }
      }
    },
    elements: {
      line: {
        tension: 0.4
      },
      point: {
        radius: 3
      }
    }
  };
  
  const toggleActivityLogs = () => {
    setShowActivityLogs(!showActivityLogs);
  };
  
  return (
    <div className="flex w-screen h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen">
        {/* Header */}
        <Header title="Dashboard" breadcrumb="Home - Dashboard">
          <button 
            className="text-blue-500 font-medium hover:underline flex items-center"
            onClick={toggleActivityLogs}
          >
            <span className="relative">
              Activity Logs
              <span className="absolute -top-1 -right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </span>
          </button>
        </Header>
        
        {/* Main Body */}
        <main className="flex-1 p-4 md:p-6 lg:p-10 overflow-auto">
          {/* Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            {/* Left Column */}
            <div>
              {/* Sales Section */}
              {loading ? (
                <TableSkeleton />
              ) : (
                <div className="dashboard-card mb-6 overflow-hidden">
                  {/* Header with buttons */}
                  <div className="flex justify-between items-center p-6">
                    <h2 className="text-lg font-semibold text-text-primary m-0">Latest Autor Sales</h2>
                    <div className="flex gap-2">
                      <button className="w-7 h-7 rounded bg-gray-50 flex items-center justify-center cursor-pointer hover:bg-gray-100">
                        <Image src="/dashboard/plus.svg" alt="Add" width={16} height={16} />
                      </button>
                      <button className="w-7 h-7 rounded bg-gray-50 flex items-center justify-center cursor-pointer hover:bg-gray-100">
                        <Image src="/dashboard/mountains.svg" alt="View" width={16} height={16} />
                      </button>
                      <button className="w-7 h-7 rounded bg-gray-50 flex items-center justify-center cursor-pointer hover:bg-gray-100">
                        <Image src="/dashboard/ellipsis.svg" alt="More" width={16} height={16} />
                      </button>
                    </div>
                  </div>
                  
                  {/* Tab filters */}
                  <div className="flex gap-6 px-6 pb-4">
                    <button className="border-none bg-transparent border-b-2 border-secondary text-text-primary font-semibold py-2 px-0 text-sm cursor-pointer">All</button>
                    <button className="border-none bg-transparent border-b-2 border-transparent text-text-secondary font-medium py-2 px-0 text-sm cursor-pointer">All Good</button>
                    <button className="border-none bg-transparent border-b-2 border-transparent text-text-secondary font-medium py-2 px-0 text-sm cursor-pointer hover:text-text-primary">Missing Documents</button>
                  </div>
                  
                  {/* Table content */}
                  <div>
                    {salesData.map((item, index) => (
                      <div key={index}>
                        {item.date && (
                          <div className="py-2.5 px-6 text-sm text-text-secondary bg-gray-50 font-medium">
                            {item.date}
                          </div>
                        )}
                        <div className="flex items-center justify-between py-4 px-6 border-b border-gray-100 last:border-0">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                              <Image 
                                src={item.author.image} 
                                alt={item.author.name} 
                                width={40} 
                                height={40} 
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <div className="font-semibold text-base text-text-primary">
                                {item.author.name}
                              </div>
                              <div className="text-sm text-text-secondary">
                                {item.author.company}
                              </div>
                            </div>
                          </div>
                          <div className="font-semibold text-base text-text-primary">
                            {item.amount}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Right Column */}
            <div className="flex flex-col gap-4 md:gap-6">
              {/* Quick Start Project and Orders in the same row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {/* Quick Start Project Widget */}
                {loading ? (
                  <CardSkeleton />
                ) : (
                  <div className="dashboard-card p-6 h-[350px] relative flex flex-col">
                    {/* Top content */}
                    <div>
                      <h3 className="text-xl font-semibold text-text-primary mb-1">
                        Quick Start Project
                      </h3>
                      <p className="text-base text-text-secondary">
                        Earn 20% Bonus
                      </p>
                    </div>
                    
                    {/* Button */}
                    <div className="mt-4">
                      <button className="bg-primary text-white border-none rounded-full py-2 px-6 text-sm font-medium cursor-pointer hover:bg-opacity-90">
                        Quick Start
                      </button>
                    </div>
                    
                    {/* Image */}
                    <div className="mt-auto flex justify-center">
                      <Image 
                        src="/images/quick-start-project.svg" 
                        alt="Quick Start Project" 
                        width={400}
                        height={160}
                        priority
                      />
                    </div>
                  </div>
                )}
                
                {/* Orders Graph Widget */}
                {loading ? (
                  <CardSkeleton />
                ) : (
                  <Link href="/dashboard/general-analytics" 
                    className="block text-decoration-none"
                    onMouseEnter={() => setHoverOrder(true)}
                    onMouseLeave={() => setHoverOrder(false)}
                  >
                    <div className={`dashboard-card dashboard-card-hover p-6 h-[350px] relative flex flex-col overflow-hidden ${hoverOrder ? '-translate-y-0.5 shadow-card-hover' : ''}`}>
                      {/* Top content */}
                      <div className="flex justify-between items-center">
                        <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                        <div className="text-right">
                          <h3 className="text-xl font-semibold text-text-primary">
                            Orders
                          </h3>
                          <span className="text-sm text-text-secondary">
                            Sep 1, Sep 16 2024
                          </span>
                        </div>
                      </div>
                      
                      {/* Middle content */}
                      <div className="mt-4 text-base text-text-secondary font-medium">
                        15K visits
                      </div>
                      
                      {/* Chart - bottom */}
                      <div className="mt-2 flex-1 relative overflow-hidden">
                        <div className="absolute inset-0">
                          <Line data={chartData} options={chartOptions} />
                        </div>
                      </div>
                    </div>
                  </Link>
                )}
              </div>
              
              {/* Teams Progress Widget */}
              {loading ? (
                <TableSkeleton />
              ) : (
                <div className="dashboard-card flex flex-col overflow-hidden">
                  <div className="flex justify-between items-center p-6">
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary m-0 mb-1">
                        Teams Progress
                      </h3>
                      <p className="text-sm text-text-secondary m-0">
                        836,46747 Sales
                      </p>
                    </div>
                    
                    <div className="flex gap-3 items-center">
                      <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-2 md:p-3">
                        <input 
                          type="text" 
                          placeholder="Search..." 
                          className="border-none bg-transparent text-sm text-text-secondary outline-none w-20 md:w-30"
                        />
                        <Image src="/header/search-alt-svgrepo-com 1.svg" alt="Search" width={16} height={16} className="opacity-70" />
                      </div>
                      
                      <div className="border border-gray-200 rounded-lg px-3 py-2 flex items-center gap-2 text-sm text-text-primary cursor-pointer">
                        <span className="hidden md:inline">All Dep...</span>
                        <span className="md:hidden">All</span>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="stroke-gray-400">
                          <path d="M6 9L12 15L18 9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                  
                  {/* Team Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse min-w-[600px]">
              <thead>
                        <tr className="border-b border-gray-100">
                          <th className="w-12 py-4 px-6 text-left">
                            <input type="checkbox" className="accent-primary" />
                          </th>
                          <th className="py-4 pr-4 text-left text-sm text-text-secondary font-medium">
                            Author
                          </th>
                          <th className="py-4 px-4 text-left text-sm text-text-secondary font-medium">
                            Company
                          </th>
                          <th className="py-4 px-4 text-left text-sm text-text-secondary font-medium">
                            Progress
                          </th>
                          <th className="py-4 px-6 text-left text-sm text-text-secondary font-medium">
                            Action
                          </th>
                </tr>
              </thead>
              <tbody>
                        {teamData.map((item, index) => (
                          <tr key={index} className={index !== teamData.length - 1 ? "border-b border-gray-100" : ""}>
                            <td className="py-4 px-6 text-left">
                              <input type="checkbox" className="accent-primary" />
                            </td>
                            <td className="py-4 pr-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                                  <Image src={item.avatar} alt={item.author} width={32} height={32} className="object-cover" />
                                </div>
                                <div>
                                  <div className="text-sm font-medium text-text-primary">{item.author}</div>
                                  <div className="text-xs text-text-secondary">{item.details}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <div className="text-sm font-medium text-text-primary">{item.company}</div>
                              <div className="text-xs text-text-secondary">{item.subDetails}</div>
                            </td>
                            <td className="py-4 px-4">
                              <div className="text-xs text-text-secondary mb-1">{item.progress}%</div>
                              <div className="w-40 h-1.5 bg-gray-100 rounded relative">
                                <div 
                                  className="absolute left-0 top-0 h-full rounded" 
                                  style={{ 
                                    width: `${item.progress}%`, 
                                    background: item.progressColor
                                  }} 
                                />
                              </div>
                    </td>
                            <td className="py-4 px-6">
                              <button className="py-1.5 px-4 bg-gray-50 border-none rounded-md text-xs text-gray-500 cursor-pointer hover:bg-gray-100">
                                VIEW
                              </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
      
      {/* Activity Logs Overlay */}
      {showActivityLogs && <ActivityLogs onClose={() => setShowActivityLogs(false)} />}
    </div>
  );
} 