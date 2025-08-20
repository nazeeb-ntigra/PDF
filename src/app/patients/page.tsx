"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

// Sample patient data
const patientsData = [
  {
    id: 1,
    name: "John Smith",
    patientId: "97710234",
    visitId: "1222399",
    visitDate: "July 22, 2025",
    nationalId: "1010086014",
    country: "UAE",
    department: "Internal Medicine",
    doctor: "Fouzi Dhakila",
    payor: "Daman Insurance",
    receiver: "Tiqa",
    eligibility: "Not Verified"
  },
  {
    id: 2,
    name: "John Smith",
    patientId: "97710235",
    visitId: "1222400",
    visitDate: "July 23, 2025",
    nationalId: "1010086015",
    country: "India",
    department: "Cardiology",
    doctor: "Fouzi Dhakila",
    payor: "Self Pay",
    receiver: "",
    eligibility: "Eligible"
  },
  {
    id: 3,
    name: "John Smith",
    patientId: "97710236",
    visitId: "1222401",
    visitDate: "July 24, 2025",
    nationalId: "1010086016",
    country: "Jordan",
    department: "Internal Medicine",
    doctor: "Fouzi Dhakila",
    payor: "NLGI",
    receiver: "NAS",
    eligibility: "Not Verified"
  },
  {
    id: 4,
    name: "John Smith",
    patientId: "97710237",
    visitId: "1222402",
    visitDate: "July 25, 2025",
    nationalId: "1010086017",
    country: "Jordan",
    department: "Internal Medicine",
    doctor: "Fouzi Dhakila",
    payor: "AXA",
    receiver: "NextCare",
    eligibility: "Not Eligible"
  },
  {
    id: 5,
    name: "John Smith",
    patientId: "97710238",
    visitId: "1222403",
    visitDate: "July 26, 2025",
    nationalId: "1010086018",
    country: "Jordan",
    department: "Internal Medicine",
    doctor: "Fouzi Dhakila",
    payor: "Self Pay",
    receiver: "",
    eligibility: "Eligible"
  }
];

export default function Patients() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const itemsPerPage = 5;
  const totalPages = Math.ceil(patientsData.length / itemsPerPage);

  // Filter patients based on search term
  const filteredPatients = patientsData.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.patientId.includes(searchTerm) ||
    patient.visitId.includes(searchTerm) ||
    patient.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get current page patients
  const currentPatients = filteredPatients.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Dropdown items
  const dropdownItems = [
    { id: 1, label: "View Record", action: "view-record", icon: "/patients/view-record.svg" },
    { id: 2, label: "View Authorization", action: "view-auth", icon: "/patients/view-auth.svg" },
    { id: 3, label: "Cancel Visit", action: "cancel-visit", icon: "/patients/cancel-visit.svg" },
    { id: 4, label: "Check Eligibility", action: "check-eligibility", icon: "/patients/check-eleigibility.svg" }
  ];

  // Handle dropdown toggle
  const handleDropdownToggle = (patientId: number) => {
    setOpenDropdown(openDropdown === patientId ? null : patientId);
  };

  // Handle dropdown action
  const handleDropdownAction = (action: string) => {
    if (action === "view-record") {
      router.push("/patients/view-record");
    }
    setOpenDropdown(null);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="flex w-screen h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen">
        {/* Header */}
        <Header title="Patient Management Service" breadcrumb="Home - Patients" />
        
        {/* Main Body */}
        <main className="flex-1 p-4 md:p-6 lg:p-10 overflow-auto">
          {/* Patients Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">

            {/* Search Bar */}
            <div className="p-6">
              <div className="relative" style={{ width: '412px' }}>
                <input
                  type="text"
                  placeholder="Patient name | Service"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-4 pr-12 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                <button className="absolute right-1 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium" style={{ color: '#979CAC' }}>Name</th>
                    <th className="px-6 py-4 text-left text-sm font-medium" style={{ color: '#979CAC' }}>Visit ID/Date</th>
                    <th className="px-6 py-4 text-left text-sm font-medium" style={{ color: '#979CAC' }}>National ID</th>
                    <th className="px-6 py-4 text-left text-sm font-medium" style={{ color: '#979CAC' }}>Department/Doctor</th>
                    <th className="px-6 py-4 text-left text-sm font-medium" style={{ color: '#979CAC' }}>Payor/Receiver</th>
                    <th className="px-6 py-4 text-left text-sm font-medium" style={{ color: '#979CAC' }}>Eligibility</th>
                    <th className="px-6 py-4 text-left text-sm font-medium" style={{ color: '#979CAC' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {currentPatients.map((patient) => (
                    <tr key={patient.id} className="border-b border-gray-200">
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-medium text-gray-900">{patient.name}</div>
                          <div className="text-sm text-gray-500">{patient.patientId}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-medium text-gray-900">{patient.visitId}</div>
                          <div className="text-sm text-gray-500">{patient.visitDate}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-medium text-gray-900">{patient.nationalId}</div>
                          <div className="text-sm text-gray-500">{patient.country}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-medium text-gray-900">{patient.department}</div>
                          <div className="text-sm text-gray-500">{patient.doctor}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-medium text-gray-900">{patient.payor}</div>
                          {patient.receiver && <div className="text-sm text-gray-500">{patient.receiver}</div>}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          patient.eligibility === 'Eligible' 
                            ? 'bg-yellow-100 text-yellow-800' 
                            : patient.eligibility === 'Not Verified'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {patient.eligibility}
                        </span>
                      </td>
                      <td className="px-6 py-4 relative">
                        <button 
                          onClick={() => handleDropdownToggle(patient.id)}
                          className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center hover:bg-gray-200 transition-colors"
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 9L12 15L18 9" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                        
                        {/* Dropdown Menu */}
                        {openDropdown === patient.id && (
                          <div ref={dropdownRef} className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                            {dropdownItems.map((item) => (
                              <button
                                key={item.id}
                                onClick={() => handleDropdownAction(item.action)}
                                className="w-full px-4 py-3 text-left flex items-center space-x-3 hover:bg-blue-50 first:rounded-t-lg last:rounded-b-lg transition-colors"
                              >
                                <Image 
                                  src={item.icon} 
                                  alt={item.label} 
                                  width={20} 
                                  height={20} 
                                  className="opacity-60"
                                />
                                <span className={`text-sm ${item.id === 1 ? 'text-blue-600 font-medium' : 'text-gray-700'}`}>
                                  {item.label}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex justify-start items-center p-6 pt-20 ">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  &lt;
                </button>
                <button
                  onClick={() => setCurrentPage(1)}
                  className={`px-3 py-2 text-sm rounded-lg ${
                    currentPage === 1 
                      ? 'bg-purple-600 text-white' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  1
                </button>
                <button
                  onClick={() => setCurrentPage(2)}
                  className={`px-3 py-2 text-sm rounded-lg ${
                    currentPage === 2 
                      ? 'bg-purple-600 text-white' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  2
                </button>
                <button
                  onClick={() => setCurrentPage(3)}
                  className={`px-3 py-2 text-sm rounded-lg ${
                    currentPage === 3 
                      ? 'bg-purple-600 text-white' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  3
                </button>
                <span className="px-2 text-gray-600">...</span>
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  &gt;
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
