import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'slider' | 'card';
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export function Button({ 
  children, 
  variant = 'slider', 
  onClick, 
  className = '', 
  disabled = false 
}: ButtonProps) {
  const baseStyles = "h-14 rounded-lg transition-all duration-200 hover:opacity-90 active:scale-[0.98] flex items-center justify-center";
  
  const variantStyles = {
    slider: "px-[22px] bg-primary text-primary-foreground",
    card: "w-[367px] bg-primary text-primary-foreground"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
}