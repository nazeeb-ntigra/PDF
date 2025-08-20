"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const [expanded, setExpanded] = useState(false);
  const pathname = usePathname();

  const toggleSidebar = () => {
    setExpanded(!expanded);
  };

  const sidebarItems = [
    { icon: "/dashboard.svg", label: "Dashboard", href: "/dashboard" },
    { icon: "/finance.svg", label: "CDI", href: "/cdi", hasDropdown: true },
    { icon: "/user.svg", label: "Employees", href: "/patients", hasDropdown: true },
    { icon: "/user-group.svg", label: "Users", href: "/users", hasDropdown: true },
    { icon: "/folders.svg", label: "Categories", href: "/categories", hasDropdown: true },
    { icon: "/gift.svg", label: "Users Ads", href: "/user-ads", hasDropdown: true },
    { icon: "/gift.svg", label: "Add Ad", href: "/add-ad", hasDropdown: true },
    { icon: "/gift.svg", label: "Countries", href: "/countries", hasDropdown: true },
    { icon: "/ad.svg", label: "System Ads", href: "/system-ads", hasDropdown: true },
    { icon: "/contact.svg", label: "Contact Us", href: "/contact", hasDropdown: true },
  ];

  return (
    <aside
      style={{
        width: expanded ? "240px" : "80px",
        background: "#fff",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        borderRight: "1px solid transparent",
        transition: "width 0.3s ease",
        position: "relative",
        zIndex: 10,
        overflowX: "hidden",
      }}
    >
      {/* Logo */}
      <div 
        style={{ 
          padding: expanded ? "24px 24px 20px" : "24px 20px 20px", 
          borderBottom: "1px solid transparent",
          cursor: "pointer"
        }}
        onClick={toggleSidebar}
      >
        {expanded ? (
          <Image src="/power.svg" alt="POWER DOC" width={160} height={30} />
        ) : (
          <div style={{ 
            display: "flex", 
            justifyContent: "center", 
            alignItems: "center"
          }}>
            <Image src="/mini-logo.svg" alt="Logo" width={40} height={40} />
          </div>
        )}
      </div>

      {/* Navigation Items */}
      <nav style={{ 
        display: "flex", 
        flexDirection: "column", 
        padding: expanded ? "12px 0" : "12px 0"
      }}>
        {sidebarItems.map((item, index) => (
          <Link 
            key={index} 
            href={item.href}
            style={{ 
              display: "flex", 
              alignItems: "center", 
              padding: expanded ? "12px 24px" : "12px 0",
              color: (pathname === item.href || (item.href === "/cdi" && pathname === "/dashboard/general-analytics") || (item.href === "/patients" && pathname === "/patients")) ? "#362E6C" : "#64748B",
              fontWeight: (pathname === item.href || (item.href === "/cdi" && pathname === "/dashboard/general-analytics") || (item.href === "/patients" && pathname === "/patients")) ? 600 : 500,
              fontSize: "16px",
              textDecoration: "none",
              background: (pathname === item.href || (item.href === "/cdi" && pathname === "/dashboard/general-analytics") || (item.href === "/patients" && pathname === "/patients")) ? "rgba(54, 46, 108, 0.05)" : "transparent",
              justifyContent: expanded ? "flex-start" : "center",
              position: "relative"
            }}
          >
            <div style={{ 
              width: "40px", 
              height: "40px", 
              display: "flex", 
              justifyContent: "center", 
              alignItems: "center", 
              borderRadius: "10px",
              background: (pathname === item.href || (item.href === "/cdi" && pathname === "/dashboard/general-analytics") || (item.href === "/patients" && pathname === "/patients")) ? "rgba(54, 46, 108, 0.08)" : "#F7F7FA",
              flexShrink: 0
            }}>
              <Image 
                src={item.icon} 
                alt={item.label} 
                width={20} 
                height={20}
                style={{
                  opacity: (pathname === item.href || (item.href === "/cdi" && pathname === "/dashboard/general-analytics") || (item.href === "/patients" && pathname === "/patients")) ? 1 : 0.8
                }}
              />
            </div>
            
            {expanded && (
              <span style={{ 
                marginLeft: "12px",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis"
              }}>
                {item.label}
              </span>
            )}
            
            {expanded && item.hasDropdown && (
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                style={{ 
                  marginLeft: "auto",
                  opacity: 0.7
                }}
              >
                <path d="M6 9L12 15L18 9" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </Link>
        ))}
      </nav>

      {/* Toggle Button (at the bottom) */}
      <div 
        onClick={toggleSidebar}
        style={{
          position: "absolute",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "40px",
          height: "40px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#F1F1F4",
          borderRadius: "50%",
          cursor: "pointer"
        }}
      >
        <svg 
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          style={{
            transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.3s ease"
          }}
        >
          <path d="M15 18L9 12L15 6" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </aside>
  );
} 