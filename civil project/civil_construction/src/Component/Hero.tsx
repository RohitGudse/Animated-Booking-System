import React from 'react';

export const Hero= () => {
  return (
    <section 
      id="home" 
      className="relative pt-24 pb-32 md:pt-36 md:pb-48 overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.6)), url("https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1600")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-black/60"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fade-in-up">
            Building Tomorrow's
            <span className="text-yellow-400 block mt-2">Foundations Today</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-lg animate-fade-in-up animation-delay-200">
            With over 20 years of experience, we deliver exceptional quality in 
            civil construction, infrastructure development, and commercial building projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-400">
            <a 
              href="#services" 
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium px-8 py-3 rounded-md transition-all duration-300 text-center"
            >
              Our Services
            </a>
            <a 
              href="#projects" 
              className="group bg-transparent border-2 border-white text-white font-medium px-8 py-3 rounded-md hover:bg-white hover:text-blue-900 transition-all duration-300 flex items-center justify-center gap-2"
            >
        
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};