"use client";

import React from 'react';
import Image from 'next/image';
import {
  Typography,
  TypographyShowcase,
  ColorShowcase,
  Button,
  BadgeShowcase,
  IconShowcase,
  AvatarShowcase,
  RadialProgress,
  ProgressShowcase,
  ChartPlaceholder,
  NavigationControls,
  TabsShowcase,
  FormControlsShowcase,
  InputFieldsShowcase,
  Alert,
  Card
} from '@/components/design-system';
import { TableShowcase } from '@/components/design-system/TableShowcase';
import '@/styles/designSystem.css';

export default function DesignSystemPage() {
  return (
    <div className="bg-white min-h-screen p-8 font-[Poppins]">
      {/* Header */}
      <div className="max-w-5xl mx-auto">
        {/* Title Section with Logo */}
        <div className="bg-gray-100 p-4 rounded-md flex justify-between items-center mb-10">
          <Typography variant="h2" weight="medium" color="primary">
            Design System PowerDoc
          </Typography>
          <div>
            <Image 
              src="/power.svg" 
              alt="PowerDoc Logo" 
              width={160} 
              height={50} 
              className="h-auto"
            />
          </div>
        </div>

        {/* Description */}
        <div className="mb-12">
          <Typography variant="body1" color="gray-700" className="leading-relaxed">
            This design systems is created to streamline the product development process by establishing a 
            shared design language and reusable components, leading to increased efficiency, consistency, 
            and faster work.
          </Typography>
        </div>

        {/* Main Colors Section */}
        <section className="mb-16">
          <Typography variant="h3" weight="medium" color="gray-800" className="mb-6">
            Main Colors in PowerDoc
          </Typography>
          <ColorShowcase />
        </section>

        {/* Typography Section */}
        <section className="mb-16">
          <Typography variant="h3" weight="medium" color="gray-800" className="mb-6">
            Typography in PowerDoc
          </Typography>
          <TypographyShowcase />
        </section>

        {/* Components Section */}
        <section className="mb-16">
          <Typography variant="h3" weight="medium" color="gray-800" className="mb-6">
            Components PowerDoc
          </Typography>
          
          {/* PowerDoc Logo */}
          <div className="mb-10">
            <Image 
              src="/power.svg" 
              alt="PowerDoc Logo" 
              width={240} 
              height={60} 
              className="h-auto"
            />
          </div>
          
          {/* Main Components Grid */}
          <div className="grid grid-cols-2 gap-6 mb-10">
            {/* Left Column - Buttons */}
            <Card className="p-6">
              <Typography variant="h4" weight="medium" color="gray-800" className="mb-4">
                Buttons
              </Typography>
              <div className="space-y-6">
                {/* Primary Buttons */}
                <div className="space-y-3">
                  <Typography variant="caption" color="gray-500">Primary Buttons</Typography>
                  <div className="space-y-3">
                    <Button size="lg" fullWidth>Continue</Button>
                    <Button size="md" fullWidth>Continue</Button>
                    <Button size="sm" fullWidth>Continue</Button>
                  </div>
                </div>
                
                {/* Secondary Buttons */}
                <div className="space-y-3">
                  <Typography variant="caption" color="gray-500">Secondary Buttons</Typography>
                  <div className="space-y-3">
                    <Button variant="secondary" size="lg" fullWidth>Continue</Button>
                    <Button variant="secondary" size="md" fullWidth>Continue</Button>
                    <Button variant="secondary" size="sm" fullWidth>Continue</Button>
                  </div>
                </div>
                
                {/* Outline Buttons */}
                <div className="space-y-3">
                  <Typography variant="caption" color="gray-500">Outline Buttons</Typography>
                  <div className="space-y-3">
                    <Button variant="outline" size="lg" fullWidth>Continue</Button>
                    <Button variant="outline" size="md" fullWidth>Continue</Button>
                    <Button variant="outline" size="sm" fullWidth>Continue</Button>
                  </div>
                </div>
              </div>
            </Card>
            
            {/* Right Column - Navigation Controls */}
            <NavigationControls />
          </div>
          
          {/* Second Row - User Avatars, Icons, and Progress Bar */}
          <div className="grid grid-cols-3 gap-6 mb-10">
            {/* User Avatars */}
            <Card className="p-6 flex justify-center">
              <AvatarShowcase />
            </Card>
            
            {/* Status Icons */}
            <Card className="p-6 flex justify-center items-center">
              <IconShowcase />
            </Card>
            
            {/* Progress/Chart Indicators */}
            <Card className="p-6 flex justify-center items-center">
              <RadialProgress 
                segments={[
                  { value: 80, color: '#E83A6F' },
                  { value: 64, color: '#322266' }
                ]}
              />
            </Card>
          </div>
          
          {/* Third Row - Chart */}
          <Card className="p-6 mb-10">
            <ChartPlaceholder />
          </Card>
          
          {/* Icon Rows */}
          <IconShowcase />
        </section>
        
        {/* Pictures & Illustrations Section */}
        <section className="mb-16">
          <Typography variant="h3" weight="medium" color="gray-800" className="mb-6">
            Pictures & Illustrations in PowerDoc
          </Typography>
          
          <div className="grid grid-cols-3 gap-8">
            <div>
              <Image 
                src="/images/Frame 1261155548.png" 
                alt="PowerDoc Interface Frame" 
                width={300} 
                height={200} 
                className="rounded-md object-cover"
              />
            </div>
            
            <div>
              <Image 
                src="/images/quick-start-project.png" 
                alt="Quick Start Project Illustration" 
                width={300} 
                height={200} 
                className="rounded-md object-cover"
              />
            </div>
            
            <div>
              <Image 
                src="/psmmc.svg" 
                alt="PSMMC Logo" 
                width={300} 
                height={200} 
                className="rounded-md object-contain bg-gray-50 p-4"
              />
            </div>
          </div>
          
          {/* Additional User Profile Images */}
          <div className="grid grid-cols-5 gap-4 mt-8">
            <div>
              <Image 
                src="/images/Ellipse 5.png" 
                alt="User Profile 1" 
                width={120} 
                height={120} 
                className="rounded-full object-cover"
              />
            </div>
            <div>
              <Image 
                src="/images/Ellipse 5-1.png" 
                alt="User Profile 2" 
                width={120} 
                height={120} 
                className="rounded-full object-cover"
              />
            </div>
            <div>
              <Image 
                src="/images/Ellipse 5-2.png" 
                alt="User Profile 3" 
                width={120} 
                height={120} 
                className="rounded-full object-cover"
              />
            </div>
            <div>
              <Image 
                src="/images/Ellipse 5-3.png" 
                alt="User Profile 4" 
                width={120} 
                height={120} 
                className="rounded-full object-cover"
              />
            </div>
            <div>
              <Image 
                src="/images/Ellipse 5-4.png" 
                alt="User Profile 5" 
                width={120} 
                height={120} 
                className="rounded-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Form Components Section */}
        <section className="mb-16">
          <Typography variant="h3" weight="medium" color="gray-800" className="mb-6">
            Form Components
          </Typography>
          
          {/* Input Fields */}
          <div className="mb-10">
            <Typography variant="h4" weight="medium" color="gray-800" className="mb-4">
              Input Fields
            </Typography>
            <InputFieldsShowcase />
          </div>

          {/* Form Controls */}
          <div className="mb-10">
            <Typography variant="h4" weight="medium" color="gray-800" className="mb-4">
              Form Controls
            </Typography>
            <FormControlsShowcase />
          </div>
        </section>

        {/* Tables Section */}
        <section className="mb-16">
          <Typography variant="h3" weight="medium" color="gray-800" className="mb-6">
            Tables
          </Typography>
          
          <TableShowcase />
        </section>

        {/* UI Components Section */}
        <section className="mb-16">
          <Typography variant="h3" weight="medium" color="gray-800" className="mb-6">
            UI Components
          </Typography>
          
          {/* Badges and Labels */}
          <div className="mb-10">
            <Typography variant="h4" weight="medium" color="gray-800" className="mb-4">
              Badges & Labels
            </Typography>
            <Card className="p-6">
              <BadgeShowcase />
            </Card>
          </div>

          {/* Alerts */}
          <div className="mb-10">
            <Typography variant="h4" weight="medium" color="gray-800" className="mb-4">
              Alerts
            </Typography>
            <div className="space-y-4">
              <Alert variant="success" title="Success">
                Your changes have been saved successfully.
              </Alert>
              
              <Alert variant="warning" title="Warning">
                Please review your input before proceeding.
              </Alert>
              
              <Alert variant="error" title="Error">
                There was an error processing your request.
              </Alert>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-10">
            <Typography variant="h4" weight="medium" color="gray-800" className="mb-4">
              Tabs
            </Typography>
            <TabsShowcase />
          </div>

          {/* Loading States */}
          <div className="mb-10">
            <Typography variant="h4" weight="medium" color="gray-800" className="mb-4">
              Loading States
            </Typography>
            <ProgressShowcase />
          </div>
        </section>
      </div>
    </div>
  );
} 