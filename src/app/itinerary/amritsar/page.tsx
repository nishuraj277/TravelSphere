import React from 'react';
import { Construction } from 'lucide-react';

export default function TProfile() {
  return (
    <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-slate-100 flex flex-col items-center justify-center space-y-4">
      <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
        <Construction size={32} />
      </div>
      <h3 className="text-xl font-bold text-slate-900">Profile Page</h3>
      <p className="text-slate-500 text-sm max-w-sm">
        This section is currently under development. Check back soon!
      </p>
    </div>
  );
}