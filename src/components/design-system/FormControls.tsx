import React from 'react';
import { Typography } from './Typography';
import '../../styles/designSystem.css';

// Checkbox Component
interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  helperText,
  error,
  className = '',
  ...props
}) => {
  return (
    <div className="space-y-1">
      <label className="flex items-center cursor-pointer">
        <input
          type="checkbox"
          className={`h-4 w-4 text-[#322266] border-gray-300 rounded focus:ring-[#322266] focus:ring-2 ${
            error ? 'border-red-300' : ''
          } ${className}`}
          {...props}
        />
        {label && (
          <Typography variant="body2" color="gray-700" className="ml-2">
            {label}
          </Typography>
        )}
      </label>
      {error && (
        <Typography variant="caption" color="gray-500" className="text-red-600">
          {error}
        </Typography>
      )}
      {helperText && !error && (
        <Typography variant="caption" color="gray-500">
          {helperText}
        </Typography>
      )}
    </div>
  );
};

// Radio Button Component
interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Radio: React.FC<RadioProps> = ({
  label,
  helperText,
  error,
  className = '',
  ...props
}) => {
  return (
    <div className="space-y-1">
      <label className="flex items-center cursor-pointer">
        <input
          type="radio"
          className={`h-4 w-4 text-[#322266] border-gray-300 focus:ring-[#322266] focus:ring-2 ${
            error ? 'border-red-300' : ''
          } ${className}`}
          {...props}
        />
        {label && (
          <Typography variant="body2" color="gray-700" className="ml-2">
            {label}
          </Typography>
        )}
      </label>
      {error && (
        <Typography variant="caption" color="gray-500" className="text-red-600">
          {error}
        </Typography>
      )}
      {helperText && !error && (
        <Typography variant="caption" color="gray-500">
          {helperText}
        </Typography>
      )}
    </div>
  );
};

// Select Component
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  error?: string;
  options: Array<{ value: string; label: string }>;
}

export const Select: React.FC<SelectProps> = ({
  label,
  helperText,
  error,
  options,
  className = '',
  ...props
}) => {
  return (
    <div className="space-y-1">
      {label && (
        <Typography variant="body2" weight="medium" color="gray-700" component="label">
          {label}
        </Typography>
      )}
      <select
        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#322266] focus:border-[#322266] transition-colors duration-200 text-gray-900 bg-white ${
          error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'
        } ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} className="text-gray-900 bg-white">
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <Typography variant="caption" className="text-red-600">
          {error}
        </Typography>
      )}
      {helperText && !error && (
        <Typography variant="caption" color="gray-500">
          {helperText}
        </Typography>
      )}
    </div>
  );
};

// Textarea Component
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  helperText,
  error,
  className = '',
  ...props
}) => {
  return (
    <div className="space-y-1">
      {label && (
        <Typography variant="body2" weight="medium" color="gray-700" component="label">
          {label}
        </Typography>
      )}
      <textarea
        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#322266] focus:border-[#322266] resize-none transition-colors duration-200 ${
          error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'
        } ${className}`}
        {...props}
      />
      {error && (
        <Typography variant="caption" className="text-red-600">
          {error}
        </Typography>
      )}
      {helperText && !error && (
        <Typography variant="caption" color="gray-500">
          {helperText}
        </Typography>
      )}
    </div>
  );
};

// Enhanced Input Component (extends the existing one)
interface EnhancedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const EnhancedInput: React.FC<EnhancedInputProps> = ({
  label,
  helperText,
  error,
  leftIcon,
  rightIcon,
  className = '',
  ...props
}) => {
  return (
    <div className="space-y-1">
      {label && (
        <Typography variant="body2" weight="medium" color="gray-700" component="label">
          {label}
        </Typography>
      )}
      <div className="relative">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {leftIcon}
          </div>
        )}
        <input
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#322266] focus:border-[#322266] transition-colors duration-200 ${
            error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'
          } ${leftIcon ? 'pl-10' : ''} ${rightIcon ? 'pr-10' : ''} ${className}`}
          {...props}
        />
        {rightIcon && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            {rightIcon}
          </div>
        )}
      </div>
      {error && (
        <Typography variant="caption" className="text-red-600">
          {error}
        </Typography>
      )}
      {helperText && !error && (
        <Typography variant="caption" color="gray-500">
          {helperText}
        </Typography>
      )}
    </div>
  );
};

// Form Controls Showcase Component
export const FormControlsShowcase: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-6">
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
        <div className="space-y-4">
          <Typography variant="body2" weight="medium" color="gray-700">
            Checkboxes
          </Typography>
          <div className="space-y-2">
            <Checkbox label="Option 1 (checked)" defaultChecked />
            <Checkbox label="Option 2" />
            <Checkbox label="Option 3" />
          </div>
        </div>
      </div>
      
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
        <div className="space-y-4">
          <Typography variant="body2" weight="medium" color="gray-700">
            Radio Buttons
          </Typography>
          <div className="space-y-2">
            <Radio name="radio-group" label="Option A (selected)" defaultChecked />
            <Radio name="radio-group" label="Option B" />
            <Radio name="radio-group" label="Option C" />
          </div>
        </div>
      </div>
    </div>
  );
};

// Input Fields Showcase Component
export const InputFieldsShowcase: React.FC = () => {
  const searchIcon = (
    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );

  return (
    <div className="grid grid-cols-2 gap-6">
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
        <div className="space-y-4">
          <EnhancedInput
            label="Text Input"
            placeholder="Enter text here..."
            type="text"
          />
          
          <EnhancedInput
            label="Password Input"
            placeholder="Enter password..."
            type="password"
          />
          
          <EnhancedInput
            label="Search Input"
            placeholder="Search..."
            type="search"
            leftIcon={searchIcon}
          />
        </div>
      </div>
      
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
        <div className="space-y-4">
          <EnhancedInput
            label="Email Input"
            placeholder="Enter email..."
            type="email"
          />
          
          <Textarea
            label="Textarea"
            placeholder="Enter message..."
            rows={3}
          />
          
          <Select
            label="Select Dropdown"
            options={[
              { value: '', label: 'Choose an option' },
              { value: 'option1', label: 'Option 1' },
              { value: 'option2', label: 'Option 2' },
              { value: 'option3', label: 'Option 3' },
            ]}
          />
        </div>
      </div>
    </div>
  );
}; 