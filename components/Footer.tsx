
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-charred-black text-white pt-20 pb-10 border-t-8 border-smash-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-smash flex items-center justify-center text-smash-red font-display text-2xl pt-1 shadow-lg transform -rotate-3">
                M
              </div>
              <span className="font-oswald font-bold text-2xl tracking-wide text-white uppercase italic">
                Mert's<span className="text-primary not-italic">Burger</span>
              </span>
            </div>
            <p className="text-white/60 font-body text-lg leading-relaxed max-w-sm">
              The ultimate urban smash burger experience. Born in the city, seared for the world. Every burger is a masterpiece of crisp and juice.
            </p>
          </div>
          
          <div>
            <h4 className="font-oswald font-bold uppercase text-lg mb-6 text-primary tracking-widest">Navigation</h4>
            <ul className="space-y-4 text-white/70 font-oswald uppercase tracking-wider text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-white transition-colors">Menu</a></li>
              <li><a href="#locations" className="hover:text-white transition-colors">Locations</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-oswald font-bold uppercase text-lg mb-6 text-primary tracking-widest">Connect</h4>
            <div className="flex gap-4">
              {['facebook', 'instagram', 'twitter', 'tiktok'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-smash-red transition-all">
                  <span className="material-icons-round text-xl">
                    {social === 'tiktok' ? 'music_note' : social === 'instagram' ? 'camera_alt' : 'public'}
                  </span>
                </a>
              ))}
            </div>
            <p className="mt-6 text-white/50 text-sm font-body">@mertsburger_official</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-oswald uppercase tracking-[0.2em] text-xs text-white/40">
            © 2024 MERT'S BURGER. KEEP IT SMASHED.
          </p>
          <div className="flex gap-6 text-xs font-oswald text-white/30 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
