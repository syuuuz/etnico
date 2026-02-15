
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center group cursor-pointer">
            <div className="relative">
              <span className="text-2xl font-black tracking-tighter text-[#006837]">D'Origen</span>
              <div className="absolute -top-1 -right-4 flex space-x-0.5">
                <div className="w-3 h-3 bg-[#FDCB02] rounded-full"></div>
                <div className="w-2 h-2 bg-[#006837] rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="hidden md:flex space-x-8 font-bold text-xs tracking-widest text-gray-500">
            <a href="#producto" className="hover:text-[#006837] transition-colors">EL PRODUCTO</a>
            <a href="#preparacion" className="hover:text-[#006837] transition-colors">COCINADO</a>
            <a href="#nutricion" className="hover:text-[#006837] transition-colors">CALIDAD</a>
            <a href="#distribucion" className="hover:text-[#006837] transition-colors">PEDIDOS</a>
          </div>
          <button className="bg-[#006837] text-white px-6 py-2 rounded-full font-bold text-sm hover:scale-105 transition-all shadow-lg shadow-green-900/10">
            CONTACTAR
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
