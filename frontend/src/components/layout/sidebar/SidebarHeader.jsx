// src/components/layout/Sidebar/SidebarHeader.jsx
import React from 'react';
import { APP_CONFIG } from '../../../config/appConfig';

export default function SidebarHeader() {
  return (
    <div className="mb-8 px-2">
      <h1 className="text-xl font-bold text-cafe-brand tracking-tight flex items-center gap-2">
        {APP_CONFIG.name}
      </h1>
      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5 pl-7">
        {APP_CONFIG.slogan}
      </p>
    </div>
  );
}