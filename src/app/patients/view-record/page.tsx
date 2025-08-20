"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

export default function ViewRecord() {
  const [searchService, setSearchService] = useState("");
  const [showServiceDropdown, setShowServiceDropdown] = useState(false);
  const [selectedService, setSelectedService] = useState("Consultation");
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedIdType, setSelectedIdType] = useState("ID");

  const serviceOptions = [
    "Consultation",
    "Pharmacy - IP",
    "Pharmacy - OP",
    "Laboratory"
  ];

  const handleServiceSelect = (service: string) => {
    setSelectedService(service);
    setSearchService(service);
    setShowServiceDropdown(false);
  };

  const handleSearchFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    setShowServiceDropdown(true);
    
    // Position the dropdown above the input
    setTimeout(() => {
      const dropdown = document.querySelector('.service-dropdown') as HTMLElement;
      const input = event.target;
      const rect = input.getBoundingClientRect();
      
      if (dropdown) {
        dropdown.style.left = rect.left + 'px';
        dropdown.style.top = (rect.top - dropdown.offsetHeight - 8) + 'px';
      }
    }, 0);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.search-dropdown-container')) {
        setShowServiceDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="flex w-screen h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <Header title="Patient Management Service" breadcrumb="Home - Dashboard" />
        
        {/* Main Body */}
        <div className="flex-1 p-6 bg-gray-50 overflow-y-auto">
          {/* Single Main Card - No Gaps */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            {/* View Record Section */}
            <div className="mb-8">
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-xl font-semibold text-gray-800">View Record</h1>
                <div className="flex items-center space-x-3">
                  <button className="px-4 py-2 text-white rounded-full" style={{ backgroundColor: '#00B2FF' }}>
                    Edit
                  </button>
                  <Image 
                    src="/patients/dots.svg" 
                    alt="More options" 
                    width={30} 
                    height={30} 
                  />
                </div>
              </div>

              {/* Main Content with Three-Column Layout */}
              <div className="flex items-start space-x-6 mb-8">
                {/* Left Side - Patient Avatar */}
                <div className="rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                  <Image 
                    src="/patients/patient.svg" 
                    alt="Patient" 
                    width={220} 
                    height={220} 
                    className="rounded-full"
                  />
                </div>

                {/* Middle - Patient Info and Details Cards */}
                <div className="flex-1 max-w-2xl">
                  {/* Patient Info */}
                  <div className="mb-6">
                    <div className="mb-2">
                      <h2 className="text-lg font-semibold" style={{ color: '#555555' }}>
                        Muhammad Abdullah yousuf
                      </h2>
                      <p className="text-base text-right" style={{ color: '#00B2FF', marginRight: '26.90rem' }}>محمد عبدالله یوسف</p>
                    </div>
                    
                    <div className="flex items-center space-x-6">
                      <div className="flex items-center space-x-2">
                        <Image 
                          src="/patients/flag-icon.svg" 
                          alt="Flag" 
                          width={24} 
                          height={24} 
                        />
                        <span className="text-sm" style={{ color: '#999999' }}>Saudi Arabia</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Image 
                          src="/patients/number-icon.svg" 
                          alt="ID" 
                          width={22} 
                          height={18} 
                        />
                        <span className="text-sm" style={{ color: '#999999' }}>123456789</span>
                      </div>
                    </div>
                  </div>

                  {/* Patient Details Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="bg-white rounded-lg p-3 border" style={{ borderColor: '#E1E1E1' }}>
                      <div className="text-base font-semibold mb-1" style={{ color: '#555555' }}>30/01/1990</div>
                      <div className="text-sm mb-2" style={{ color: '#999999' }}>30 Years</div>
                      <div className="text-sm font-medium" style={{ color: '#00B2FF' }}>DOB & Age</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-3 border" style={{ borderColor: '#E1E1E1' }}>
                      <div className="text-base font-semibold mb-1" style={{ color: '#555555' }}>Raja Takaful Inc...</div>
                      <div className="text-sm mb-2" style={{ color: '#999999' }}>Premium</div>
                      <div className="text-sm font-medium" style={{ color: '#00B2FF' }}>Insurance</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-3 border" style={{ borderColor: '#E1E1E1' }}>
                      <div className="text-base font-semibold mb-1" style={{ color: '#555555' }}>Visit date</div>
                      <div className="text-sm mb-2" style={{ color: '#999999' }}>Dr. Mansour Ali</div>
                      <div className="text-sm font-medium" style={{ color: '#00B2FF' }}>Appointment (2)</div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Profile Complication */}
                <div className="w-48 flex-shrink-0 self-end" style={{ marginLeft: '24rem' }}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Profile Complication</span>
                    <span className="text-sm font-semibold text-green-600">100%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="mb-6">
                <nav className="flex space-x-8">
                  <button 
                    onClick={() => setActiveTab("overview")}
                    className={`py-2 px-1 border-b-2 text-sm font-medium ${
                      activeTab === "overview" 
                        ? 'text-blue-600' 
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                    style={activeTab === "overview" ? { borderColor: '#00B2FF', color: '#00B2FF' } : {}}
                  >
                    Overview
                  </button>
                  <button 
                    onClick={() => setActiveTab("demographics")}
                    className={`py-2 px-1 border-b-2 text-sm font-medium ${
                      activeTab === "demographics" 
                        ? 'text-blue-600' 
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                    style={activeTab === "demographics" ? { borderColor: '#00B2FF', color: '#00B2FF' } : {}}
                  >
                    Demographics
                  </button>
                  <button 
                    onClick={() => setActiveTab("payment-details")}
                    className={`py-2 px-1 border-b-2 text-sm font-medium ${
                      activeTab === "payment-details" 
                        ? 'text-blue-600' 
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                    style={activeTab === "payment-details" ? { borderColor: '#00B2FF', color: '#00B2FF' } : {}}
                  >
                    Payment Details
                  </button>
                  <button 
                    onClick={() => setActiveTab("billing-details")}
                    className={`py-2 px-1 border-b-2 text-sm font-medium ${
                      activeTab === "billing-details" 
                        ? 'text-blue-600' 
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                    style={activeTab === "billing-details" ? { borderColor: '#00B2FF', color: '#00B2FF' } : {}}
                  >
                    Billing Details
                  </button>
                </nav>
              </div>

                            {/* Custom Line After Tabs */}
              <div className="mb-6" style={{ height: '7px', backgroundColor: '#FEF9DC' }}></div>
            </div>

            {/* Overview Panel */}
            {activeTab === "overview" && (
              <div className="mb-8">
                {/* Profile Details */}
                <div className="bg-white rounded-lg border border-blue-200 p-6">
                  <div className="flex items-start justify-between mb-8">
                    <h2 className="text-xl font-semibold text-gray-800">Profile Details</h2>
                    
                    {/* Alert Message */}
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4" style={{ width: '650px' }}>
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <div className="w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-xs">!</span>
                          </div>
                        </div>
                        <div className="ml-3">
                          <p style={{ fontSize: '12px' }} className="text-gray-800">
                            <span className="font-bold">We need your Attention.</span> This record has one or more pending invoice. Before proceeding.{" "}
                            <button className="text-blue-600 font-medium underline hover:text-blue-800">
                              Please clear pending payments.
                            </button>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div> 
                  
                  {/* Border separator */}
                  <div className="border-b border-gray-300 mb-8" style={{ borderColor: '#E1E1E1' }}></div>
                  
                  <div className="space-y-6" style={{ paddingLeft: '20rem' }}>
                    <div className="flex">
                      <label className="text-sm font-medium w-48" style={{ color: 'rgba(153, 153, 153, 0.6)' }}>Full Name</label>
                      <div className="flex-1 flex justify-center px-8">
                        <div>
                          <div className="text-base text-gray-900">Mohammed Abdullah</div>
                          <div className="text-sm" style={{ color: '#00B2FF' }}>محمد عبدالله یوسف</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex">
                      <label className="text-sm font-medium w-48" style={{ color: 'rgba(153, 153, 153, 0.6)' }}>National ID</label>
                      <div className="flex-1 flex justify-center px-8 text-base text-gray-900">12009882</div>
                    </div>
                    
                    <div className="flex">
                      <label className="text-sm font-medium w-48" style={{ color: 'rgba(153, 153, 153, 0.6)' }}>Nationality</label>
                      <div className="flex-1 flex justify-center px-8 text-base text-gray-900">Saudi Arabia</div>
                    </div>
                    
                    <div className="flex">
                      <label className="text-sm font-medium w-48" style={{ color: 'rgba(153, 153, 153, 0.6)' }}>Place of Birth</label>
                      <div className="flex-1 flex justify-center px-8 text-base text-gray-900">Saudi Arabia</div>
                    </div>
                    
                    <div className="flex">
                      <label className="text-sm font-medium w-48" style={{ color: 'rgba(153, 153, 153, 0.6)' }}>Date of Birth</label>
                      <div className="flex-1 flex justify-center px-8">
                        <div>
                          <div className="text-base text-gray-900">21/01/1972</div>
                          <div className="text-sm" style={{ color: '#00B2FF' }}>52 Years</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex">
                      <label className="text-sm font-medium w-48" style={{ color: 'rgba(153, 153, 153, 0.6)' }}>Contact Number</label>
                      <div className="flex-1 flex justify-center px-8 text-base text-gray-900">+966520000986</div>
                    </div>
                    
                    <div className="flex">
                      <label className="text-sm font-medium w-48" style={{ color: 'rgba(153, 153, 153, 0.6)' }}>Eligibility status</label>
                      <div className="flex-1 flex justify-center px-8 text-base text-gray-900">Eligible</div>
                    </div>
                  </div>
                </div>

                {/* Verified Button */}
                <div className="flex justify-end mt-6">
                  <button className="px-6 py-2 text-white rounded-lg transition-colors font-medium" style={{ backgroundColor: '#4ECF8C' }}>
                    Verified
                  </button>
                </div>
              </div>
            )}

            {/* Demographics Tab */}
            {activeTab === "demographics" && (
              <div>
                {/* Form Title */}
                <h2 className="text-xl font-semibold text-gray-800 mb-8">Enter Demographic Details</h2>

                {/* First Row - ID Number and Type */}
                <div className="flex items-end space-x-6 mb-8">
                  <div>
                    <input
                      type="text"
                      className="px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      style={{ width: '260px' }}
                      placeholder="ID Number"
                    />
                  </div>
                  
                  {/* ID Type Buttons */}
                  <div className="flex items-end">
                    <div className="relative border border-gray-300 rounded-lg overflow-hidden" style={{ width: '260px', height: '56px' }}>
                      {/* Pill Background */}
                      <div 
                        className="absolute top-1 bottom-1 rounded-full transition-all duration-300 ease-in-out"
                                              style={{ 
                        width: '87px',
                        left: selectedIdType === 'ID' ? '4px' : selectedIdType === 'Passport' ? '91px' : '174px',
                        backgroundColor: '#595959'
                      }}
                      ></div>
                      
                      {/* Buttons */}
                      <div className="relative flex h-full">
                        <button 
                          onClick={() => setSelectedIdType('ID')}
                          className="flex-1 py-4 text-sm font-medium transition-colors duration-300 z-10"
                          style={{ color: selectedIdType === 'ID' ? 'white' : '#374151' }}
                        >
                          ID
                        </button>
                        <button 
                          onClick={() => setSelectedIdType('Passport')}
                          className="flex-1 py-4 text-sm font-medium transition-colors duration-300 z-10"
                          style={{ color: selectedIdType === 'Passport' ? 'white' : '#374151' }}
                        >
                          Passport
                        </button>
                        <button 
                          onClick={() => setSelectedIdType('Other')}
                          className="flex-1 py-4 text-sm font-medium transition-colors duration-300 z-10"
                          style={{ color: selectedIdType === 'Other' ? 'white' : '#374151' }}
                        >
                          Other
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Verify Button */}
                  <button className="px-8 py-4 rounded-full text-sm font-medium" style={{ backgroundColor: 'rgba(120, 57, 149, 0.1)', color: '#783995' }}>Verify</button>
                </div>

                {/* Second Row - English Names */}
                <div className="flex space-x-0 gap-6 mb-8">
                  <div>
                    <input
                      type="text"
                      className="px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      style={{ width: '260px' }}
                      placeholder="First Name"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      className="px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      style={{ width: '260px' }}
                      placeholder="Second Name"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      className="px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      style={{ width: '260px' }}
                      placeholder="Third Name"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      className="px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      style={{ width: '260px' }}
                      placeholder="Family Name"
                    />
                  </div>
                  <div className="flex-1"></div>
                </div>

                {/* Third Row - Arabic Names */}
                <div className="flex space-x-0 gap-6 mb-8">
                  <div>
                    <input
                      type="text"
                      className="px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-right"
                      style={{ width: '260px' }}
                      placeholder="اسم العائلة"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      className="px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-right"
                      style={{ width: '260px' }}
                      placeholder="اسم الجد"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      className="px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-right"
                      style={{ width: '260px' }}
                      placeholder="اسم الوالد"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      className="px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-right"
                      style={{ width: '260px' }}
                      placeholder="الاسم الأول"
                    />
                  </div>
                  <div className="flex-1"></div>
                </div>

                {/* Fourth Row - Additional Details */}
                <div className="flex space-x-0 gap-6 mb-12">
                  <div>
                    <input
                      type="text"
                      className="px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      style={{ width: '260px' }}
                      placeholder="DoB | Age"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      className="px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      style={{ width: '260px' }}
                      placeholder="Gender"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      className="px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      style={{ width: '260px' }}
                      placeholder="Nationality"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      className="px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      style={{ width: '260px' }}
                      placeholder="Place of Birth"
                    />
                  </div>
                  <div className="flex-1"></div>
                </div>

                {/* Bottom Navigation */}
                <div className="flex justify-start items-center space-x-8 mb-8">
                  <button className="px-8 py-4 rounded-full font-medium flex items-center text-sm" style={{ backgroundColor: 'rgba(0, 178, 255, 0.1)', color: '#00B2FF' }}>
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    back
                  </button>
                  
                  <button className="px-8 py-4 rounded-full font-medium flex items-center text-sm" style={{ backgroundColor: '#00B2FF', color: 'white' }}>
                    Continue
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>

                {/* Step Indicator */}
                <div className="flex justify-start items-center">
                  <div className="flex items-center space-x-3">
                    <button className="px-2 py-1 text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button className="px-3 py-1 bg-purple-600 text-white rounded text-sm font-medium">1</button>
                    <button className="px-3 py-1 text-gray-400 text-sm">2</button>
                    <button className="px-3 py-1 text-gray-400 text-sm">3</button>
                    <button className="px-2 py-1 text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Bill Management Section - No Gap */}
            {activeTab === "billing-details" && (
              <div>
                {/* Bill Management Header */}
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800">Bill Management</h2>
                  <button className="px-4 py-2 rounded-full" style={{ backgroundColor: 'rgba(0, 178, 255, 0.1)', color: '#00B2FF' }}>
                    Add items in bulk +
                  </button>
                </div>

                {/* Billing Table */}
                <div className="overflow-x-auto mb-6">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">
                          <div className="flex items-center space-x-2">
                            <Image 
                              src="/patients/dots.svg" 
                              alt="Service" 
                              width={30} 
                              height={30} 
                            />
                            <span>Service Name</span>
                          </div>
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Service Code</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Quantity</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Unit Price</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Copay %</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Cop-pay Amount</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">VAT Amount</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Line Total</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-4 h-4 rounded-full border-2 border-blue-500"></div>
                            <span className="text-sm font-medium text-gray-900">Consultation</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium" style={{ backgroundColor: 'rgba(251, 188, 64, 0.1)', color: '#FBBC40' }}>
                            890012
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-900">01</td>
                        <td className="py-3 px-4 text-sm text-gray-900">200.12</td>
                        <td className="py-3 px-4 text-sm text-gray-900">99%</td>
                        <td className="py-3 px-4 text-sm text-gray-900">200.12</td>
                        <td className="py-3 px-4 text-sm text-gray-900">200.12</td>
                        <td className="py-3 px-4 text-sm text-gray-900">320.19</td>
                        <td className="py-3 px-4">
                          <button className="w-6 h-6 rounded flex items-center justify-center" style={{ backgroundColor: '#FEF0EE', color: '#8A3232' }}>
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-4 h-4 rounded-full border-2 border-orange-500"></div>
                            <span className="text-sm font-medium text-gray-900">MRI without contrast, brain</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium" style={{ backgroundColor: 'rgba(251, 188, 64, 0.1)', color: '#FBBC40' }}>
                            890012
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-900">01</td>
                        <td className="py-3 px-4 text-sm text-gray-900">200.12</td>
                        <td className="py-3 px-4 text-sm text-gray-900">88%</td>
                        <td className="py-3 px-4 text-sm text-gray-900">200.12</td>
                        <td className="py-3 px-4 text-sm text-gray-900">200.12</td>
                        <td className="py-3 px-4 text-sm text-gray-900">320.19</td>
                        <td className="py-3 px-4">
                          <button className="w-6 h-6 rounded flex items-center justify-center" style={{ backgroundColor: '#FEF0EE', color: '#8A3232' }}>
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-4 h-4 rounded-full border-2 border-gray-400"></div>
                            <div className="relative search-dropdown-container">
                              <input
                                type="text"
                                placeholder="Search service/code"
                                value={searchService}
                                onChange={(e) => setSearchService(e.target.value)}
                                onFocus={handleSearchFocus}
                                className="w-64 pl-4 pr-12 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                              />
                              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              </button>
                              
                              {/* Service Type Dropdown */}
                              {showServiceDropdown && (
                                <div className="fixed w-64 bg-white border border-gray-200 rounded-lg shadow-xl service-dropdown" style={{ zIndex: 99999 }}>
                                  <div className="p-3 border-b border-gray-100">
                                    <h3 className="text-sm font-medium text-gray-500">Filter by service type</h3>
                                  </div>
                                  <div className="py-1">
                                    {serviceOptions.map((service) => (
                                      <button
                                        key={service}
                                        onClick={() => handleServiceSelect(service)}
                                        className={`w-full px-3 py-2 text-left text-sm hover:bg-gray-50 ${
                                          selectedService === service 
                                            ? 'bg-blue-50 text-blue-600' 
                                            : 'text-gray-900'
                                        }`}
                                      >
                                        {service}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-400">---</td>
                        <td className="py-3 px-4 text-sm text-gray-400">---</td>
                        <td className="py-3 px-4 text-sm text-gray-400">---</td>
                        <td className="py-3 px-4 text-sm text-gray-400">---</td>
                        <td className="py-3 px-4 text-sm text-gray-400">---</td>
                        <td className="py-3 px-4 text-sm text-gray-400">---</td>
                        <td className="py-3 px-4 text-sm text-gray-400">---</td>
                        <td className="py-3 px-4">
                          <button className="w-6 h-6 rounded flex items-center justify-center" style={{ backgroundColor: '#FEF0EE', color: '#8A3232' }}>
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Pagination and Summary */}
                <div className="flex justify-between items-center">
                  
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center space-x-2">
                      <button className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700">‹</button>
                      <button className="px-3 py-1 text-sm bg-purple-600 text-white rounded">1</button>
                      <button className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700">2</button>
                      <button className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700">3</button>
                      <button className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700">›</button>
                    </div>
                    
                    <div className="absolute left-1/2 transform -translate-x-1/2 text-left">
                      <div className="text-sm mb-1" style={{ color: '#979CAC' }}>Sub total: <span className="font-medium">1,320.00</span></div>
                      <div className="text-sm mb-1" style={{ color: '#979CAC' }}>VAT rate [5%]: <span className="font-medium">87.23</span></div>
                      <div className="text-lg font-bold" style={{ color: '#747474' }}>Total [AED]: <span>1,450.28</span></div>
                    </div>
                    
                    <button className="px-6 py-2 text-white rounded-full hover:bg-purple-700" style={{ backgroundColor: '#56436C' }}>
                      Collect
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
