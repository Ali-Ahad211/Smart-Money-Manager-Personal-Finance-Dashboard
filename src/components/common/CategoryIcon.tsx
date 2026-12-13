import React from 'react';
import {
  Briefcase,
  Car,
  Code,
  Film,
  GraduationCap,
  HeartPulse,
  Layers,
  Receipt,
  ShoppingBag,
  Utensils,
} from 'lucide-react';
import { CATEGORY_CONFIG } from '../../data/initialData';
import { CategoryType } from '../../types/finance';

interface CategoryIconProps {
  category: CategoryType | string;
  size?: number;
  className?: string;
  withBackground?: boolean;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({
  category,
  size = 18,
  className = '',
  withBackground = false,
}) => {
  const catKey = (category as CategoryType) in CATEGORY_CONFIG ? (category as CategoryType) : 'Other';
  const config = CATEGORY_CONFIG[catKey] || CATEGORY_CONFIG.Other;

  const renderIcon = () => {
    switch (catKey) {
      case 'Salary':
        return <Briefcase size={size} />;
      case 'Freelance':
        return <Code size={size} />;
      case 'Food':
        return <Utensils size={size} />;
      case 'Shopping':
        return <ShoppingBag size={size} />;
      case 'Transport':
        return <Car size={size} />;
      case 'Bills':
        return <Receipt size={size} />;
      case 'Entertainment':
        return <Film size={size} />;
      case 'Healthcare':
        return <HeartPulse size={size} />;
      case 'Education':
        return <GraduationCap size={size} />;
      default:
        return <Layers size={size} />;
    }
  };

  if (withBackground) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl p-2.5 transition-colors ${className}`}
        style={{
          backgroundColor: `${config.color}18`,
          color: config.color,
        }}
      >
        {renderIcon()}
      </div>
    );
  }

  return (
    <span style={{ color: config.color }} className={`inline-flex items-center ${className}`}>
      {renderIcon()}
    </span>
  );
};
