import React from 'react';

interface SummaryCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, icon }) => {
  return (
    <div className="bg-surface rounded-xl border border-stroke p-5">
        <div className="flex justify-between items-center mb-1">
            <p className="text-base font-medium text-on-surface-secondary">{title}</p>
            {icon}
        </div>
        <p className="text-3xl font-bold text-on-surface">{value}</p>
    </div>
  );
};

export default SummaryCard;