
import React, { useEffect } from 'react';
import { 
  Flame, 
  Wind, 
  CheckCircle2, 
  Truck, 
  Info, 
  ArrowRight,
  ShieldCheck,
  PackageCheck,
  Database,
  Mail,
  ShoppingBag,
  ChefHat
} from 'lucide-react';
import Navbar from './components/Navbar';
import NutriscoreBadge from './components/NutriscoreBadge';
import { LOGISTIC_DATA, NUTRITIONAL_VALUES, PREPARATION_METHODS } from './constants';

const App: React.FC = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const CATALOG_URL = "https://sembrando-catalog-ssef.vercel.app/";

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="relative pt-12 pb-24 overflow-hidden bg-gradient-to-b from-[#FDCB02]/10 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left reveal">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-50 text-[#006837] text-xs font-black uppercase tracking-widest mb-6 border border-green-100">
              <ShieldCheck className="w-4 h-4 mr-2" />
              Sabor Original • Calidad Premium
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-6 text-[#006837]">
              Auténtica <br />
              Receta que <br />
              <span className="text-[#FDCB02] drop-shadow-sm drop-shadow-black/5">Enamora</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Empanada Colombiana de Carne certificada con <span className="text-[#006837] font-bold border-b-4 border-[#FDCB02]">NutriScore A</span>. 
              El equilibrio perfecto entre tradición y nutrición.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 items-center">
              <a 
                href={CATALOG_URL} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-[#006837] text-white px-10 py-5 rounded-2xl font-black text-lg flex items-center hover:bg-black transition-all shadow-2xl shadow-green-900/20 active:scale-95"
              >
                REALIZAR PEDIDO
                <ArrowRight className="ml-2 w-6 h-6" />
              </a>
              <NutriscoreBadge />
            </div>
          </div>
          
          <div className="flex-1 relative reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="absolute inset-0 bg-[#FDCB02] rounded-full blur-[120px] opacity-20 animate-pulse"></div>
            <div className="relative group">
              {/* Representación visual estilizada del Packaging Amarillo */}
              <div className="relative mx-auto max-w-[420px] aspect-[2/3] bg-[#FDCB02] rounded-[2.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(253,203,2,0.3)] border-[6px] border-white transform group-hover:rotate-1 group-hover:scale-[1.02] transition-all duration-700">
                <div className="absolute top-0 left-0 w-full h-1/3 bg-[#FDCB02] flex flex-col items-center justify-center p-8">
                   <div className="text-[#006837] font-black text-5xl italic tracking-tighter mb-1">D'Origen</div>
                   <div className="text-[#006837] text-xs font-bold tracking-[0.3em]">A TU MESA !!</div>
                </div>
                <div className="absolute top-[32%] left-0 w-full h-[40%] overflow-hidden border-y-4 border-[#006837]/10">
                   <img 
                    src="https://images.unsplash.com/photo-1628191010210-a59771599553?q=80&w=600&auto=format&fit=crop" 
                    alt="Empanadas D'Origen"
                    className="w-full h-full object-cover opacity-95 group-hover:scale-110 transition-transform duration-1000"
                   />
                </div>
                <div className="absolute bottom-0 left-0 w-full h-[28%] bg-white/5 backdrop-blur-md p-6 flex flex-col items-center justify-center">
                   <div className="bg-[#006837] text-[#FDCB02] px-6 py-1.5 rounded-full text-sm font-black mb-3 uppercase tracking-tighter">Empanada de Carne</div>
                   <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-[#008b47] rounded-lg flex items-center justify-center text-white font-black text-xl italic shadow-inner">A</div>
                      <span className="text-white font-bold text-xs uppercase tracking-widest opacity-80">Nutri-Score</span>
                   </div>
                </div>
              </div>
              
              {/* Badge de Formato */}
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-[2rem] shadow-2xl border border-gray-100 rotate-[-8deg] group-hover:rotate-0 transition-all hidden md:block z-10">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">PACK FAMILIAR</p>
                <div className="flex items-baseline space-x-1">
                  <span className="text-3xl font-black text-[#006837]">10</span>
                  <span className="text-lg font-bold text-[#006837]/60">UDS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section id="producto" className="py-24 bg-[#006837] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-1 reveal">
              <h2 className="text-4xl font-black mb-6 leading-tight uppercase tracking-tighter">
                Calidad que se <br />
                <span className="text-[#FDCB02]">Siente</span>
              </h2>
              <p className="text-green-100 text-lg leading-relaxed">
                Nuestra misión es llevar la tradición colombiana al estándar de nutrición más alto de Europa.
              </p>
            </div>
            <div className="lg:col-span-2 grid md:grid-cols-2 gap-6 reveal" style={{ transitionDelay: '0.2s' }}>
              {[
                { title: "Nutrición A", desc: "La única empanada frita con calificación A. Baja en sodio y grasas saturadas.", icon: <CheckCircle2 /> },
                { title: "Masa de Maíz", desc: "Utilizamos maíz amarillo de grano entero para un crujido inconfundible.", icon: <ChefHat /> },
                { title: "Relleno Real", desc: "Ternera de primera cocinada con cebolla frita y especias naturales.", icon: <Flame /> },
                { title: "B2B / Horeca", desc: "Formato optimizado para alta rotación en hostelería y retail.", icon: <PackageCheck /> }
              ].map((item, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:bg-[#FDCB02] hover:text-black transition-all cursor-default group">
                  <div className="text-[#FDCB02] group-hover:text-black mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                  <h4 className="text-xl font-bold mb-2 uppercase">{item.title}</h4>
                  <p className="text-green-50/70 group-hover:text-black/70 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Preparation Section */}
      <section id="preparacion" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <h2 className="text-4xl font-black text-[#006837] mb-4 uppercase tracking-tighter">Cómo prepararlas</h2>
            <div className="w-24 h-2 bg-[#FDCB02] mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {PREPARATION_METHODS.map((method, idx) => (
              <div key={idx} className="reveal group" style={{ transitionDelay: `${idx * 0.2}s` }}>
                <div className="bg-gray-50 p-12 rounded-[3rem] border border-gray-100 hover:border-[#FDCB02]/30 transition-all flex flex-col h-full hover:shadow-xl hover:shadow-[#FDCB02]/5">
                  <div className="p-5 bg-white rounded-2xl w-fit text-[#FDCB02] mb-8 shadow-sm group-hover:scale-110 transition-transform">
                    {method.icon === 'flame' ? <Flame className="w-10 h-10" /> : <Wind className="w-10 h-10" />}
                  </div>
                  <h4 className="text-2xl font-black mb-2 uppercase text-[#006837] tracking-tighter">{method.title}</h4>
                  <p className="text-[#006837] font-black text-4xl mb-6">{method.temp} <span className="text-lg text-gray-400 font-medium">/ {method.time}</span></p>
                  <p className="text-gray-500 leading-relaxed italic text-lg">{method.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Section (The Catalog Redirect) */}
      <section id="distribucion" className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#006837] rounded-[4rem] shadow-2xl overflow-hidden reveal">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 lg:p-24 bg-black text-white relative">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                  <ShoppingBag className="w-64 h-64" />
                </div>
                <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight tracking-tighter uppercase">
                  Gestión de <br />
                  <span className="text-[#FDCB02]">Pedidos</span>
                </h2>
                <div className="space-y-8 relative z-10">
                  <div className="flex items-center space-x-6">
                    <div className="p-4 bg-white/10 rounded-2xl"><Truck className="text-[#FDCB02]" /></div>
                    <p className="text-xl font-bold">Logística nacional especializada en frío.</p>
                  </div>
                  <div className="flex items-center space-x-6">
                    <div className="p-4 bg-white/10 rounded-2xl"><Database className="text-[#FDCB02]" /></div>
                    <p className="text-xl font-bold">Distribución optimizada Horeca & Retail.</p>
                  </div>
                </div>

                <div className="mt-20 grid grid-cols-2 gap-4">
                  {LOGISTIC_DATA.map((format, idx) => (
                    <div key={idx} className="p-5 border border-white/10 rounded-3xl bg-white/5">
                      <p className="text-[10px] text-[#FDCB02] font-black uppercase mb-1 tracking-widest">{format.type}</p>
                      <p className="text-sm font-bold opacity-80 uppercase">{format.packaging}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-12 lg:p-24 bg-white flex flex-col justify-center items-center text-center">
                <div className="mb-12">
                  <h3 className="text-3xl font-black text-[#006837] mb-4 uppercase tracking-tighter">Realiza tu compra hoy</h3>
                  <p className="text-gray-500 text-lg font-medium max-w-sm">Accede a nuestro catálogo oficial para gestionar tu pedido de forma inmediata.</p>
                </div>
                
                <div className="w-full max-w-md space-y-6">
                  {/* Botón Principal al Catálogo */}
                  <a 
                    href={CATALOG_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#FDCB02] text-black font-black py-7 rounded-[2rem] flex items-center justify-center text-2xl hover:bg-black hover:text-white transition-all shadow-xl shadow-yellow-400/20 group active:scale-95"
                  >
                    <ShoppingBag className="w-8 h-8 mr-3 group-hover:scale-110 transition-transform" /> Realiza tu pedido
                  </a>
                  
                  {/* Botón de Email simplificado */}
                  <a 
                    href="mailto:pedidos@dorigen.com" 
                    className="w-full bg-[#006837] text-white font-black py-5 rounded-[2rem] flex items-center justify-center text-xl hover:bg-black transition-all active:scale-95"
                  >
                    <Mail className="w-6 h-6 mr-3" /> Email
                  </a>
                </div>
                
                <p className="mt-12 text-gray-400 text-[11px] font-black uppercase tracking-[0.3em]">
                  Distribuidores Nacionales • Portugal • Retail
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center items-center mb-10">
             <div className="relative group cursor-pointer">
              <span className="text-3xl font-black tracking-tighter text-[#006837]">D'Origen</span>
              <div className="absolute -top-1 -right-4 flex space-x-1">
                <div className="w-3 h-3 bg-[#FDCB02] rounded-full group-hover:animate-bounce"></div>
                <div className="w-2 h-2 bg-[#006837] rounded-full group-hover:animate-pulse"></div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-10 mb-12 font-bold text-gray-400 uppercase text-xs tracking-[0.2em]">
            <a href="#" className="hover:text-black transition-colors">Aviso Legal</a>
            <a href="#" className="hover:text-black transition-colors">Política de Privacidad</a>
            <a href="#" className="hover:text-black transition-colors">Certificación ALS</a>
          </div>
          <p className="text-gray-300 text-[11px] font-bold uppercase tracking-widest leading-loose">
            © {new Date().getFullYear()} D'Origen Alimentación. <br />
            Empanadas Premium Certificadas • Sabor Colombiano Original
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
