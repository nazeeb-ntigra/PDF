"use client";

import React, { useState } from 'react';
import Image from 'next/image';

interface ActivityLogsProps {
  onClose: () => void;
}

export default function ActivityLogs({ onClose }: ActivityLogsProps) {
  const [expandedNote, setExpandedNote] = useState<string | null>('admission');

  const toggleNote = (noteId: string) => {
    if (expandedNote === noteId) {
      setExpandedNote(null);
    } else {
      setExpandedNote(noteId);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="w-1/2 bg-gray-700 opacity-50"></div>
      <div className="w-[60%] bg-white flex flex-col shadow-xl">
        {/* Header - Sticky */}
        <div className="flex justify-between items-center px-6 py-5 border-b border-gray-100 bg-white sticky top-0 z-10">
          <h2 className="text-xl font-medium text-[#333333]">Activity Logs</h2>
          <button 
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-500"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 12L12 4M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Body Content - Scrollable */}
        <div className="relative overflow-y-auto flex-1">
          {/* Vertical Timeline - modified to not start from the top */}
          <div className="absolute left-[40px] top-[88px] bottom-[200px] border-l border-dashed border-gray-200 z-0"></div>
          
          {/* Documentation Issues */}
          <div className="pl-16 pr-6 py-8 relative">
            <div className="absolute left-3 top-8 z-10">
              <Image 
                src="/messaging.svg" 
                alt="Messaging icon" 
                width={60} 
                height={60}
              />
            </div>
            <div className="flex-1 ml-6">
              <div className="text-gray-800 text-lg font-medium mb-1">There are 2 documentation issues in your task queue:</div>
              <div className="text-sm text-gray-400 flex items-center">
                Added at 2:23 PM by 
                <div className="w-6 h-6 ml-2 rounded-full overflow-hidden">
                  <Image 
                    src="/images/Ellipse 5.png" 
                    alt="User avatar" 
                    width={24} 
                    height={24} 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Admission Note */}
          <div className="relative mx-4 my-2">
            <div 
              className="pl-16 pr-6 py-6 cursor-pointer hover:bg-gray-50 flex items-center relative border border-dashed border-gray-200 rounded-md ml-12"
              onClick={() => toggleNote('admission')}
            >
              <div className="w-1/4">
                <h3 className="text-lg font-medium text-gray-800">Admission Note</h3>
              </div>
              <div className="w-1/4">
                <div className="text-gray-500 text-sm">History of Present Illness</div>
                <div className="text-gray-500 text-sm mt-1">Missing Signature</div>
              </div>
              <div className="w-1/6">
                <div className="w-12 h-12 rounded-full bg-[#3D9DE1] flex items-center justify-center flex-shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 7.00002C16 9.20916 14.2091 11 12 11C9.79086 11 8 9.20916 8 7.00002C8 4.79088 9.79086 3.00002 12 3.00002C14.2091 3.00002 16 4.79088 16 7.00002Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <div className="w-1/6">
                <div className="bg-blue-50 text-[#42A7F0] px-4 py-1 rounded-full text-sm text-center inline-block">In Progress</div>
              </div>
              <div className="w-1/6 text-right">
                <button className="bg-gray-50 text-gray-500 px-4 py-1 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors">VIEW</button>
              </div>
            </div>
            
            {/* Expanded Details for Admission Note */}
            {expandedNote === 'admission' && (
              <div className="bg-[#F8FBFF] px-8 py-7 mx-12 mb-4 mt-2 rounded-md border border-dashed border-gray-200 rounded-md p-6 mx-4 mt-2 ml-12">
                <div className="flex">
                  <div className="flex-none mr-5">
                    <Image 
                      src="/greater-signal.svg"
                      alt="Greater than icon"
                      width={30}
                      height={30}
                      className="h-auto"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="text-[#42A7F0] text-md font-normal">
                      Missing data under &ldquo;Chief Complaint&rdquo; Header.
                    </div>
                    <ul className="list-disc pl-8 mt-2">
                      <li className="text-[#42A7F0] text-sm font-normal leading-tight">The doctor is not providing any signs or symptoms.</li>
                    </ul>
                    
                    <div className="text-[#42A7F0] text-sm font-normal mt-2">
                      Signature Missing
                    </div>
                    <ul className="list-disc pl-8 mt-2">
                      <li className="text-[#42A7F0] text-sm font-normal leading-tight">The Admission note was shared with no signature.</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ER Note */}
          <div className="relative mx-4 my-2">
            <div className="pl-16 pr-6 py-6 cursor-pointer hover:bg-gray-50 flex items-center border border-dashed border-gray-200 rounded-md ml-12">
              <div className="w-1/4">
                <h3 className="text-lg font-medium text-gray-800">ER Note</h3>
              </div>
              <div className="w-1/4">
                <div className="text-gray-500 text-sm">Triage Note</div>
              </div>
              <div className="w-1/6">
                <div className="w-12 h-12 rounded-full bg-[#3D9DE1] flex items-center justify-center flex-shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 7.00002C16 9.20916 14.2091 11 12 11C9.79086 11 8 9.20916 8 7.00002C8 4.79088 9.79086 3.00002 12 3.00002C14.2091 3.00002 16 4.79088 16 7.00002Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <div className="w-1/6">
                <div className="bg-blue-50 text-[#42A7F0] px-4 py-1 rounded-full text-sm text-center inline-block">In Progress</div>
              </div>
              <div className="w-1/6 text-right">
                <button className="bg-gray-50 text-gray-500 px-4 py-1 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors">VIEW</button>
              </div>
            </div>
          </div>

          {/* Clinical Query */}
          <div className="pl-16 pr-6 py-8 relative">
            <div className="absolute left-3 top-8 z-10">
              <Image 
                src="/pin-point.svg" 
                alt="Pin point icon" 
                width={60} 
                height={60}
              />
            </div>
            <div className="flex-1 ml-6">
              <div className="text-gray-800 font-medium mb-1">Clinical query was initiated by AI and remiders are all set:</div>
              <div className="text-sm text-gray-400 flex items-center">
                Added at 2:23 PM by 
                <div className="w-6 h-6 ml-2 rounded-full overflow-hidden">
                  <Image 
                    src="/images/Ellipse 5.png" 
                    alt="User avatar" 
                    width={24} 
                    height={24} 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Documents with Issues */}
          <div className="relative mx-4 my-2">
            <div className="relative pl-16 pr-6 py-8">
              <div className="absolute left-3 top-8 z-10">
                <Image 
                  src="/attachment.svg" 
                  alt="Attachment icon" 
                  width={60} 
                  height={60}
                  style={{ marginLeft: '-8px' }}
                />
              </div>
              <div className="flex-1">
                <div className="text-gray-800 font-medium mb-1">3 Documents were found with discrepencies or missing mandatory fields:</div>
                <div className="text-sm text-gray-400 flex items-center">
                  Added at 2:23 PM by 
                  <div className="w-6 h-6 ml-2 rounded-full overflow-hidden">
                    <Image 
                      src="/images/Ellipse 5.png" 
                      alt="User avatar" 
                      width={24} 
                      height={24} 
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-dashed border-gray-200 rounded-md p-6 mx-4 mt-2 ml-12">
              <div className="flex items-center space-x-14">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <Image 
                      src="/pdf-icon.svg"
                      alt="PDF icon"
                      width={24}
                      height={24}
                      className="h-8 w-8"
                    />
                  </div>
                  <div>
                    <div className="text-blue-500 text-sm font-medium">Finance KPI Guidelines</div>
                    <div className="text-xs text-gray-400">1.3 MB</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <Image 
                      src="/doc-icon.svg"
                      alt="Document icon"
                      width={24}
                      height={24}
                      className="h-8 w-8"
                    />
                  </div>
                  <div>
                    <div className="text-blue-500 text-sm font-medium">Client UAT Testing Results</div>
                    <div className="text-xs text-gray-400">1.3 MB</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <Image 
                      src="/ppt-icon.svg"
                      alt="PowerPoint icon"
                      width={24}
                      height={24}
                      className="h-8 w-8"
                    />
                  </div>
                  <div>
                    <div className="text-blue-500 text-sm font-medium">Finance Reports</div>
                    <div className="text-xs text-gray-400">1.3 MB</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* View All Button */}
          <div className="px-6 py-6 flex justify-center">
            <button className="text-blue-500 font-medium flex items-center hover:underline">
              View All Activities
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1">
                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 