"use client";

import React, { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { AnalyticsTableSkeleton } from "@/components/SkeletonLoader";
import {
  Typography,
  Button,
  Badge,
  Card,
  NavButton
} from "@/components/design-system";

interface AnalyticsRow {
  visitNo: string;
  mrnNo: string;
  doctor: string;
  department: string;
  date: string;
  time: string;
  city: string;
}

// Mock API function
const fetchAnalyticsData = async (page: number, pageSize: number) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  // Generate mock data
  const total = 32;
  const start = (page - 1) * pageSize;
  const end = Math.min(start + pageSize, total);
  const data = Array.from({ length: end - start }, (_, i) => ({
    visitNo: `MC12${100 + start + i}`,
    mrnNo: `${1512000 + start + i}`,
    doctor: ["Dr. Abdullah Esam", "Dr. Sara Ahmed", "Dr. John Smith"][((start + i) % 3)],
    department: ["Cardiology", "Neurology", "Oncology"][((start + i) % 3)],
    date: `15/01/202${(start + i) % 10}`,
    time: "03:00pm",
    city: ["Riyadh", "Jeddah", "Dammam"][((start + i) % 3)],
  }));
  return { data, total };
};

export default function GeneralAnalytics() {
  const [data, setData] = useState<AnalyticsRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10); // changed from 8 to 10 rows
  const [total, setTotal] = useState(0);
  
  useEffect(() => {
    setLoading(true);
    fetchAnalyticsData(page, pageSize).then((res) => {
      setData(res.data);
      setTotal(res.total);
      setLoading(false);
    });
  }, [page, pageSize]);

  const tabs = ['All', 'All Good', 'Missing Documents', 'Missing Sign'];

  return (
    <div className="flex w-screen h-screen bg-background">
      {/* Sidebar component */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen">
        {/* Header component */}
        <Header title="General Analytics" breadcrumb="Home - Dashboard" />
        
        {/* Main Body */}
        <main className="flex-1 p-4 md:p-6 lg:p-10 overflow-auto">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 md:gap-4 mb-6">
            {tabs.map((tab) => (
              <Button
                key={tab}
                variant={activeTab === tab ? "primary" : "outline"}
                size="sm"
                className="rounded-full py-2 px-4 md:px-6"
                onClick={() => setActiveTab(tab)}
              >
                <Typography variant="body2" weight="medium" color={activeTab === tab ? "white" : undefined}>
                  {tab}
                </Typography>
              </Button>
            ))}
          </div>
          
          {/* Table */}
          {loading ? (
            <AnalyticsTableSkeleton />
          ) : (
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="py-4 px-4 md:px-5 text-left">
                        <Typography variant="body2" weight="medium" color="gray-500" className="uppercase tracking-wider">
                          Visit No
                        </Typography>
                      </th>
                      <th className="py-4 px-4 md:px-5 text-left">
                        <Typography variant="body2" weight="medium" color="gray-500" className="uppercase tracking-wider">
                          MRN No
                        </Typography>
                      </th>
                      <th className="py-4 px-4 md:px-5 text-left">
                        <Typography variant="body2" weight="medium" color="gray-500" className="uppercase tracking-wider">
                          Doctor Name
                        </Typography>
                      </th>
                      <th className="py-4 px-4 md:px-5 text-left">
                        <Typography variant="body2" weight="medium" color="gray-500" className="uppercase tracking-wider">
                          Department
                        </Typography>
                      </th>
                      <th className="py-4 px-4 md:px-5 text-left">
                        <Typography variant="body2" weight="medium" color="gray-500" className="uppercase tracking-wider">
                          Date & Time
                        </Typography>
                      </th>
                      <th className="py-4 px-4 md:px-5 text-left">
                        <Typography variant="body2" weight="medium" color="gray-500" className="uppercase tracking-wider">
                          City
                        </Typography>
                      </th>
                      <th className="py-4 px-4 md:px-5 text-left">
                        <Typography variant="body2" weight="medium" color="gray-500" className="uppercase tracking-wider">
                          Actions
                        </Typography>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((row, i) => (
                      <tr key={i} className="border-b border-gray-100">
                        <td className="py-4 px-4 md:px-5">
                          <Typography variant="body2" weight="medium" color="gray-900">
                            {row.visitNo}
                          </Typography>
                        </td>
                        <td className="py-4 px-4 md:px-5">
                          <Typography variant="body2" weight="medium" color="gray-900">
                            {row.mrnNo}
                          </Typography>
                        </td>
                        <td className="py-4 px-4 md:px-5">
                          <Typography variant="body2" weight="medium" color="gray-900">
                            {row.doctor}
                          </Typography>
                        </td>
                        <td className="py-4 px-4 md:px-5">
                          <Typography variant="body2" weight="medium" color="gray-900">
                            {row.department}
                          </Typography>
                        </td>
                        <td className="py-4 px-4 md:px-5">
                          <Typography variant="body2" weight="medium" color="gray-900">
                            {row.date}
                          </Typography>
                          <br />
                          <Typography variant="caption" color="gray-500">
                            {row.time}
                          </Typography>
                        </td>
                        <td className="py-4 px-4 md:px-5">
                          <Typography variant="body2" weight="medium" color="gray-900">
                            {row.city}
                          </Typography>
                        </td>
                        <td className="py-4 px-4 md:px-5">
                          <div className="flex flex-wrap gap-2">
                            <Badge variant="warning" size="sm">
                              Missing Sign
                            </Badge>
                            <Badge variant="error" size="sm">
                              Missing Doc
                            </Badge>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Pagination */}
              <div className="flex justify-end items-center flex-wrap gap-2 p-4 md:p-5 border-t border-gray-100">
                <NavButton direction="previous" disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
                  Previous
                </NavButton>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-8 h-8 p-0 flex items-center justify-center"
                >
                  <Typography variant="body2" weight="medium">
                    {page}
                  </Typography>
                </Button>
                {/* Show next page if available */}
                {page < Math.ceil(total / pageSize) && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-8 h-8 p-0 flex items-center justify-center border-none bg-transparent"
                    onClick={() => setPage(page + 1)}
                  >
                    <Typography variant="body2" weight="medium" color="gray-500">
                      {page + 1}
                    </Typography>
                  </Button>
                )}
                {page < Math.ceil(total / pageSize) - 1 && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-8 h-8 p-0 flex items-center justify-center border-none bg-transparent"
                    disabled
                  >
                    <Typography variant="body2" weight="medium" color="gray-500">
                      ...
                    </Typography>
                  </Button>
                )}
                <NavButton direction="next" disabled={page >= Math.ceil(total / pageSize)} onClick={() => setPage((p) => Math.min(Math.ceil(total / pageSize), p + 1))}>
                  Next
                </NavButton>
              </div>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
} 