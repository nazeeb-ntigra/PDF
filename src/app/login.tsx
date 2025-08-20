"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, FormEvent, useState, useEffect } from "react";
import { LoginSkeleton } from "@/components/SkeletonLoader";
import {
  Typography,
  Button,
  EnhancedInput
} from "@/components/design-system";

export default function Login() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);

  useEffect(() => {
    // Simulate page loading
    const timer = setTimeout(() => {
      setIsPageLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = useCallback((e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate login processing
    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  }, [router]);

  if (isPageLoading) {
    return <LoginSkeleton />;
  }

  return (
    <div className="flex flex-col lg:flex-row w-screen h-screen">
      {/* Left Side */}
      <div className="w-full lg:w-1/2 h-auto lg:h-screen bg-gray-100 flex flex-col items-center px-4">
        {/* POWER DOC Logo */}
        <div className="mt-10 lg:mt-20 mb-10 lg:mb-20">
          <Image 
            src="/power.svg" 
            alt="POWER DOC Logo" 
            width={300} 
            height={45} 
            className="lg:w-[508px] lg:h-[76px]" 
            priority 
          />
        </div>
        
        {/* Main Heading */}
        <Typography 
          variant="h2" 
          weight="bold" 
          color="primary" 
          className="text-center mb-4 leading-tight"
        >
          Welcome to the AI-Powered<br />RCM Platform
        </Typography>
        
        {/* Subheading */}
        <Typography 
          variant="h5" 
          weight="semibold" 
          color="secondary" 
          className="text-center mb-16 lg:mb-20"
        >
          Price Sultan Medical Military City <br />(PSMMC)
        </Typography>
        
        {/* Illustration */}
        <div className="flex-1 w-full flex items-end justify-center mb-10 lg:mb-16">
          <Image
            src="/meeting.svg"
            alt="Welcome Illustration"
            width={400}
            height={270}
            className="max-w-[400px] w-full h-auto"
            priority
          />
        </div>
      </div>
      
      {/* Right Side */}
      <div className="w-full lg:w-1/2 h-auto lg:h-screen bg-white flex flex-col items-center px-6 py-10 lg:py-0">
        <div className="w-full max-w-md lg:mt-20">
          {/* Sign In Heading */}
          <Typography 
            variant="h3" 
            weight="bold" 
            color="primary" 
            className="text-center mb-12"
          >
            Sign In
          </Typography>
          

          
          {/* Form */}
          <form className="w-full flex flex-col gap-6 mt-10 px-10 pt-[2.5rem]" autoComplete="off" onSubmit={handleSubmit}>
            <EnhancedInput
              id="email"
              name="email"
              type="email"
              label="Email"
              placeholder="Enter your email."
              required
              className="bg-gray-50 px-6 py-3.5 border-none focus:ring-2 focus:ring-[#322266]/20"
              style={{ borderRadius: 30 }}
            />
            
            <EnhancedInput
              id="password"
              name="password"
              type="password"
              label="Password"
              placeholder="Enter Your Password"
              required
              className="bg-gray-50 px-6 py-3.5 border-none focus:ring-2 focus:ring-[#322266]/20"
              style={{ borderRadius: 30 }}
            />
            
            <div className="flex justify-end text-xs mb-8">
              <a href="#" className="hover:underline">
                <Typography variant="caption" color="primary" weight="semibold">
                  Forgot Password ?
                </Typography>
              </a>
            </div>
            
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
              className="rounded-full py-3.5 mt-6 mb-12 font-semibold text-lg"
              style={{ borderRadius: 30, backgroundColor: '#322256', color: 'white' }}
            >
              {loading ? "Processing..." : "Continue"}
            </Button>
          </form>
          
          {/* PSMMC Logo */}
          <div className="w-full flex justify-center mb-8 mt-8">
            <Image 
              src="/psmmc.svg" 
              alt="PSMMC Logo" 
              width={120} 
              height={120} 
              className="lg:w-[120px] lg:h-[120px]" 
              priority 
            />
          </div>
          
          {/* Footer */}
          <div className="text-center mt-10 lg:mt-20">
            <Typography 
              variant="body1" 
              weight="bold" 
              color="gray-400" 
              className="text-base lg:text-lg drop-shadow-md"
            >
              © 2025 NTIGRA AI. All rights reserved.
            </Typography>
          </div>
        </div>
      </div>
    </div>
  );
} 