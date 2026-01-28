import React from 'react';
import { clsx } from 'clsx';

export const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
    <div>
      <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
      <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
    </div>
    <div className={clsx("p-3 rounded-full text-white", color)}>
      <Icon size={24} />
    </div>
  </div>
);