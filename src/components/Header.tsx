"use client";
import React, { useState, ReactNode } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface HeaderProps {
  title: string;
  breadcrumb: string;
  children?: ReactNode;
}

const Header: React.FC<HeaderProps> = ({ title, breadcrumb, children }) => {
  const [showSearch, setShowSearch] = useState(false);
  const pathname = usePathname();
  
  // Determine if we're on the CDI page
  const isCDIPage = pathname === "/cdi";
  
  // Set the actual title to display
  const displayTitle = isCDIPage ? "CDI" : title;
  const displayBreadcrumb = isCDIPage ? "Home - CDI" : breadcrumb;

  const toggleSearch = () => {
    setShowSearch(!showSearch);
  };

  return (
    <header style={{ 
      background: "#FCFAF6", 
      color: "#23213D", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "space-between", 
      padding: "0 40px",
      height: "80px",
      borderBottom: "1px solid #F2F2F2"
    }}>
      <div>
        <h1 style={{ 
          fontWeight: 700, 
          fontSize: 24, 
          color: "#362E6C", 
          margin: 0 
        }}>{displayTitle}</h1>
        <div style={{ 
          color: "#94A3B8", 
          fontSize: 14, 
          marginTop: 4 
        }}>{displayBreadcrumb}</div>
      </div>
      
      {/* Right side controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {/* Custom children elements */}
        {children && <div className="mr-4">{children}</div>}
        
        {/* Search Icon */}
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center",
          width: "28px",
          height: "28px",
          cursor: "pointer"
        }} onClick={toggleSearch}>
          <Image 
            src="/header/search-alt-svgrepo-com 1.svg" 
            alt="Search" 
            width={20} 
            height={20}
            style={{ opacity: 0.7 }}
          />
        </div>
        
        {/* Charts/Analytics Icon */}
        <div style={{ 
          display: "flex",
          alignItems: "center", 
          justifyContent: "center",
          width: "28px",
          height: "28px"
        }}>
          <Image 
            src="/header/material-symbols_dashboard-1.svg" 
            alt="Analytics" 
            width={20} 
            height={20}
            style={{ opacity: 0.7 }}
          />
        </div>
        
        {/* Diamond/Apps Icon */}
        <div style={{ 
          display: "flex",
          alignItems: "center", 
          justifyContent: "center",
          width: "28px",
          height: "28px"
        }}>
          <Image 
            src="/header/material-symbols_dashboard-2.svg" 
            alt="Apps" 
            width={20} 
            height={20}
            style={{ opacity: 0.7 }}
          />
        </div>
        
        {/* Chat/Messages Icon */}
        <div style={{ 
          display: "flex",
          alignItems: "center", 
          justifyContent: "center",
          width: "28px",
          height: "28px"
        }}>
          <Image 
            src="/header/chat-line-svgrepo-com 1.svg" 
            alt="Messages" 
            width={20} 
            height={20}
            style={{ opacity: 0.7 }}
          />
        </div>
        
        {/* Grid/Dashboard Icon */}
        <div style={{ 
          display: "flex",
          alignItems: "center", 
          justifyContent: "center",
          width: "28px",
          height: "28px"
        }}>
          <Image 
            src="/header/material-symbols_dashboard-3.svg" 
            alt="Dashboard" 
            width={20} 
            height={20}
            style={{ opacity: 0.7 }}
          />
        </div>
        
        {/* Profile Picture */}
        <div style={{ 
          width: "40px", 
          height: "40px", 
          borderRadius: "50%",
          overflow: "hidden",
          marginLeft: 8
        }}>
          <Image 
            src="/header/image.svg" 
            alt="Profile" 
            width={40} 
            height={40}
          />
        </div>
      </div>
      
      {/* Search Input (conditionally rendered) */}
      {showSearch && (
        <div style={{
          position: "absolute",
          top: "80px",
          right: "40px",
          width: "300px",
          background: "#FFFFFF",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          borderRadius: "8px",
          padding: "16px",
          zIndex: 10
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            background: "#F7F7FA",
            borderRadius: "8px",
            padding: "8px 16px"
          }}>
            <Image 
              src="/header/search-alt-svgrepo-com 1.svg" 
              alt="Search" 
              width={16} 
              height={16}
              style={{ opacity: 0.7 }}
            />
            <input 
              type="text" 
              placeholder="Search..." 
              style={{
                border: "none",
                background: "transparent",
                marginLeft: "8px",
                color: "#64748B",
                fontSize: "14px",
                outline: "none",
                width: "100%"
              }}
              autoFocus
              onBlur={() => setTimeout(() => setShowSearch(false), 200)}
            />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header; 