
import React from 'react';

const NutriscoreBadge: React.FC = () => {
  return (
    <div className="inline-flex items-center bg-[#008b47] rounded-lg overflow-hidden shadow-sm border border-white/20">
      <div className="px-3 py-1 bg-white flex flex-col items-center justify-center">
        <span className="text-[10px] font-black text-gray-400 leading-none">NUTRI-SCORE</span>
      </div>
      <div className="px-4 py-1 bg-[#008b47]">
        <span className="text-white font-black text-2xl italic leading-none">A</span>
      </div>
    </div>
  );
};

export default NutriscoreBadge;
