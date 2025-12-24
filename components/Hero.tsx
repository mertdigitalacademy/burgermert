
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-smash-red min-h-[90vh] flex items-center">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-15 bg-hero-pattern"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-1.5 rounded-smash border-l-4 border-primary">
              <span className="text-xs font-oswald font-bold uppercase tracking-widest text-white">The Ultimate Late Night Fuel</span>
            </div>
            
            <h1 className="font-oswald font-bold text-6xl md:text-7xl lg:text-8xl leading-none text-crisp-white uppercase drop-shadow-2xl transform -skew-x-2">
              SMASH IT<br/>
              <span className="text-primary italic">REAL GOOD</span><br/>
              TONIGHT
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 font-medium max-w-lg mx-auto lg:mx-0 leading-relaxed font-body">
              Urban style smash burgers, seasoned to perfection and seared to crisp. 100% Angus beef, fresh toppings, and our signature secret sauce.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button className="w-full sm:w-auto bg-primary hover:bg-white text-smash-red px-10 py-5 rounded-smash font-oswald font-bold text-xl uppercase tracking-widest shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
                Order Now
              </button>
              <button className="w-full sm:w-auto bg-transparent text-white hover:bg-white/10 px-8 py-5 rounded-smash font-oswald font-bold text-xl uppercase tracking-widest border-2 border-white transition-all duration-300">
                View Menu
              </button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-6 pt-10">
              <div className="flex -space-x-4">
                {[1, 2, 3].map((i) => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/${i + 50}/100/100`} 
                    alt="Reviewer" 
                    className="w-12 h-12 rounded-full border-4 border-smash-red shadow-lg"
                  />
                ))}
                <div className="w-12 h-12 rounded-full border-4 border-smash-red bg-charred-black flex items-center justify-center text-xs font-bold text-white shadow-lg">
                  +5k
                </div>
              </div>
              <div className="text-left">
                <div className="flex text-primary">
                  {Array(5).fill(0).map((_, i) => (
                    <span key={i} className="material-icons-round text-sm">star</span>
                  ))}
                </div>
                <p className="text-sm font-bold text-white/80 uppercase tracking-widest font-oswald">Local Favorite</p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center items-center h-full">
            <div className="relative w-full max-w-lg aspect-square">
              <div className="absolute inset-0 bg-white rounded-full scale-90 shadow-2xl opacity-10 blur-3xl"></div>
              <img 
                alt="Delicious large burger" 
                className="animate-float relative z-20 w-full h-full object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)]" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBf03uJ07bROJOqfX5eds990jv4xOzsKKMKhvEnAl29ZejlREeTsQuI9dyVmUPK-r7mtj7TbHURChFaDW0WjhaLs1JDTdvsyuhuogBH4eqyf-2H_0XJ-iUSl5S5EAJRrzXaLcBCJa7dYKy2Hln0U3TdgGjck2dt3LRa0TwVeNrnilSNRXnpAcGJsa4b00YBBOi6zZ8vyP5M0RadGEYAiIgv81sj7mmWlAnkxxdwawjTv2wSQ0SpR9bN9pZNTUcyrb9eUEv5YoJhSp4"
              />
              
              <div className="absolute -right-4 top-10 z-30 animate-bounce">
                <div className="bg-primary text-charred-black w-28 h-28 rounded-full flex flex-col items-center justify-center shadow-2xl border-4 border-white transform rotate-12">
                  <span className="text-xs font-bold uppercase font-oswald tracking-widest">Smash</span>
                  <span className="font-display text-5xl leading-none">$9</span>
                </div>
              </div>

              <div className="absolute -left-8 bottom-20 z-30 hidden lg:block">
                <div className="bg-charred-black/80 backdrop-blur-md px-6 py-4 rounded-smash shadow-2xl flex items-center gap-4 transform -rotate-3 border border-white/20">
                  <span className="material-icons-round text-primary text-3xl">local_fire_department</span>
                  <div>
                    <p className="text-xs text-white/50 font-bold uppercase font-oswald tracking-widest">Spice Level</p>
                    <p className="text-base font-bold text-white font-oswald uppercase">Spicy Habanero</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-10 pointer-events-none">
        <svg className="relative block w-full h-[60px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path fill="#FDFBF7" d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
};
