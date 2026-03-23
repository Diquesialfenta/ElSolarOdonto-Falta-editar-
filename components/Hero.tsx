import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative min-h-[95vh] flex items-center overflow-hidden pt-32 lg:pt-20" style={{ backgroundImage: `linear-gradient(135deg, rgba(255,255,255,0.50) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0.50) 100%), url('https://cdn.builder.io/api/v1/image/assets%2F0c1e8104db844149b5d700c6dc73dc6a%2F25dbfb9c8afe42a498ad37aa7950a8d3?format=webp&width=1600&height=2400')`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
      {/* BACKGROUND DESIGN ELEMENTS - INTENSIFIED */}
      <div className="absolute top-0 right-0 w-[45%] h-full bg-brand-green/5 hidden lg:block -z-10 border-l-[16px] border-brand-orange/20"></div>
      
      {/* Floating Blobs with Brand Colors */}
      <div className="absolute -top-[10%] -left-[5%] w-[600px] h-[600px] bg-brand-green/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[30%] right-[10%] w-[500px] h-[500px] bg-brand-orange/15 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* Intense Pattern Overlay */}
      <div className="absolute bottom-20 left-20 w-48 h-48 opacity-20 hidden lg:block">
         <svg width="100%" height="100%" fill="#fbc02d">
            <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse">
               <circle cx="3" cy="3" r="2.5" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#dots)" />
         </svg>
      </div>

      <div className="w-full max-w-[1600px] mx-auto px-10 md:px-14 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center relative z-10">
        
        {/* Left Side: Content */}
        <div className="lg:col-span-7 flex flex-col items-start order-2 lg:order-1 animate-fade-in-up">
          
          <div className="inline-flex items-center space-x-2 sm:space-x-3 mb-6 sm:mb-8 bg-brand-orange/20 px-3 sm:px-6 py-2 sm:py-3 rounded-2xl border-2 border-brand-orange/30 shadow-orange-glow">
            <span className="flex h-2 w-2 sm:h-3 sm:w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 sm:h-3 sm:w-3 bg-brand-green"></span>
            </span>
            <span className="text-[9px] sm:text-[11px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-gray-800">Excelencia Odontológica</span>
          </div>
          
          <div className="mb-10 relative w-full overflow-visible">
            <h1 className="flex flex-col relative z-10 overflow-visible">
              <div className="inline-block relative overflow-visible pr-6 sm:pr-12 lg:pr-24">
                <span className="text-[8vw] sm:text-[7vw] lg:text-[8.5rem] font-display text-gray-900 tracking-normal leading-[0.8] uppercase inline-block break-words sm:whitespace-nowrap">
                  EL <span className="text-gradient">SOLAR</span>
                </span>
                {/* Underline accent */}
                <div className="absolute -bottom-2 left-0 w-1/2 h-4 bg-brand-green/10 rounded-full"></div>
              </div>
              <div className="flex items-center mt-4 sm:mt-6 flex-wrap">
                <div className="h-2 w-16 sm:w-24 bg-brand-orange rounded-full mr-3 sm:mr-6 shadow-orange-glow"></div>
                <span className="text-sm sm:text-xl lg:text-3xl font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] text-brand-green">
                  Odontología
                </span>
              </div>
            </h1>
            <div className="absolute -top-12 -left-8 w-40 h-40 bg-brand-green opacity-10 rounded-full blur-3xl hidden sm:block"></div>
          </div>

          <div className="relative mb-8 sm:mb-14 pl-6 sm:pl-10 group">
            <div className="absolute left-0 top-0 bottom-0 w-2 sm:w-3 bg-gradient-to-b from-brand-orange via-brand-green to-brand-orange rounded-full shadow-green-glow"></div>
            <div className="space-y-2 sm:space-y-3">
              <h2 className="font-display text-3xl sm:text-5xl md:text-6xl text-gray-700 leading-tight tracking-tight">
                Cambiamos tu Sonrisa,
              </h2>
              <h2 className="font-display text-lg sm:text-3xl md:text-5xl text-brand-green uppercase tracking-tight flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0">
                <span>Cambiamos tu vida</span>
                <span className="hidden sm:inline ml-6 h-1.5 w-20 bg-brand-orange rounded-full shadow-orange-glow"></span>
              </h2>
            </div>
          </div>

          <p className="text-sm sm:text-lg md:text-2xl text-gray-800 font-semibold max-w-xl leading-relaxed mb-8 sm:mb-16" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            Transformamos sonrisas con la tecnología más avanzada de <span className="text-gray-900 font-black border-b-4 border-brand-green pb-1">Arequipa</span>. Tu bienestar es nuestra prioridad absoluta.
          </p>

          <div className="flex flex-col w-full gap-4 sm:gap-8 sm:flex-row sm:w-auto">
            <a href="https://wa.me/51940491201?text=Hola%20El%20Solar.%20Quisiera%20agendar%20una%20cita%20lo%20antes%20posible.%20¿Cuáles%20son%20los%20horarios%20disponibles?" target="_blank" rel="noopener noreferrer" className="gradient-brand text-white px-8 sm:px-14 py-4 sm:py-7 rounded-[2.5rem] font-black text-sm sm:text-xl shadow-orange-glow hover:scale-105 hover:brightness-110 transition-all duration-500 flex items-center justify-center group overflow-hidden relative cursor-pointer">
              <span className="relative z-10 uppercase tracking-widest">Agendar Cita</span>
              <svg className="w-4 h-4 sm:w-6 sm:h-6 ml-2 sm:ml-4 group-hover:translate-x-2 transition-transform relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:left-[100%] transition-all duration-700"></div>
            </a>
            <a href="https://wa.me/51940491201?text=Hola%20El%20Solar.%20Me%20gustaría%20conocer%20más%20sobre%20sus%20servicios%20dentales.%20¿Cuál%20es%20el%20mejor%20tratamiento%20para%20mi%20caso?" target="_blank" rel="noopener noreferrer" className="bg-white border-4 border-brand-green text-brand-green px-8 sm:px-14 py-4 sm:py-7 rounded-[2.5rem] font-black text-sm sm:text-xl hover:bg-brand-green/5 transition-all duration-500 shadow-sm uppercase tracking-widest cursor-pointer">
              Nuestros Servicios
            </a>
          </div>
        </div>

        {/* Right Side: Image with Intense Framing */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center relative">
          {/* Intense Color Background Shapes */}
          <div className="absolute -top-12 -right-12 w-full h-full bg-brand-orange/20 rounded-[5rem] rotate-6 -z-10 blur-sm hidden sm:block"></div>
          <div className="absolute -bottom-10 -left-10 w-full h-full border-[15px] border-brand-green/20 rounded-[5rem] -rotate-6 -z-10 hidden sm:block"></div>

          <div className="relative w-full aspect-[4/5] lg:aspect-[3.5/4] max-w-[300px] sm:max-w-[550px] group">
            <div className="relative z-10 w-full h-full rounded-[3rem] sm:rounded-[5rem] overflow-hidden shadow-green-glow border-[8px] sm:border-[15px] border-white ring-2 ring-brand-orange/30">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fa21aaf0716cb47fa95d2b3c7aee4a160%2Faa9e84d8d6c14d088ca682297490a99c?format=webp&width=800&height=1200"
                alt="El Solar Odontología"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-green/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            {/* Design accents */}
            <div className="absolute -bottom-12 -right-12 w-36 h-36 bg-brand-orange rounded-[4rem] -z-10 shadow-orange-glow animate-bounce-slow hidden sm:block"></div>
            <div className="absolute -top-10 -left-10 w-24 h-24 bg-brand-green rounded-full -z-10 shadow-green-glow animate-pulse hidden sm:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
