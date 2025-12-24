
import React from 'react';

const REVIEWS = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'Food Blogger',
    text: 'The Double Smash is literally life-changing. I drove 45 minutes just to get a bite of that crispy edge goodness. Totally worth it!',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfPNvHrKCgRYhOQQNtmEM1Nrqu4DC34xUhGTUoMfBw4WYyskYMPXDEnL8eCOr2Xho0d1aNgJlWi8xQ-yAsbj17ctlnjOMN7rW5bkl_58z_xFVlrZf6J-h6TXCFkgim0GLayKZYaSw0VHyAJr6C75LUWO-Rg-z13b_jncBwTjTMDFac4USze-OwFzsACsyiI5oiu5hWKWczMqHej92alirfPCqHkRcUynYd_3VB-5gz9qhDKzDzIqu9INdMJAh9ACpmGg3jgWpqVEQ',
    accent: 'smash-red'
  },
  {
    id: 2,
    name: 'Mike Thompson',
    role: 'Local Guide',
    text: "I've tried every burger joint in town, but Mert's hits different. The sauce is a secret weapon. The vibe is immaculate. 10/10!",
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAy9J-K_OkG8uTcoUC0uNcDvfif9nIOzvXQD4rgTKuHXDD3LEaaeFklFsuszt7qCoA1TZ52MCxU6IINzxWUcQwIDGzWxoH7ma8P2QOWdCgsgqbXCRaR6Ao3J6O1Gucc2eHEOngrQdRe1vnCw_ZnbRkcbGQ9fs59sxjoK1jQqSZemBs9F_9xNko2Kx4QWRHwFprxnvv6j-mEVdCaeaY0L55NiOfVPtx2DHuElg9IgF8tgWH8aQgnxAac-6ou3iSltz9TDrEMC3CLFJU',
    accent: 'primary',
    isTop: true
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Verified Buyer',
    text: "Finally, a place that understands that fries are just as important as the burger. The spicy cheese fries are addictive. Great service!",
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2y0F27fMZaOnE1vHI3uNDw3b6bmf2WtEL3UwTWKrZTgHvrwnZ1HXHAC9_vAEVVC6pQd6XnzfjnxHc16VQei52q6jzAop2tu8Ag4GrHUtHMF9_BWy58hNMypBpOYQFRYmofMavDQKvRZCr2_cZFAH2mizrtOSzwBQLwVE6COqdez0CE35WKffiaOFmj9SO7NpJje-x-TKZcOZGpyJnBb67EQDMo1sHyVeBtXiOi4vR8PlEI6dob6WzdxRH9bPOTIK_7O-qxNLpcrc',
    accent: 'smash-red'
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-charred-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-cubes-pattern pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h3 className="text-primary font-oswald font-bold text-xl tracking-[0.3em] uppercase mb-4">Real Taste. Real Talk.</h3>
          <h2 className="text-5xl md:text-7xl font-display text-white uppercase leading-none">
            WHAT PEOPLE ARE<br/>
            <span className="text-smash-red">SMASHING</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {REVIEWS.map((review) => (
            <div 
              key={review.id} 
              className={`relative bg-white rounded-2xl p-8 border-2 border-smash-red shadow-[8px_8px_0px_0px_#C8102E] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none duration-300 ${review.isTop ? 'md:-mt-6' : ''}`}
            >
              {review.isTop && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-smash-red border-2 border-smash-red px-4 py-1.5 rounded-full shadow-lg flex items-center space-x-1 rotate-2">
                  <span className="material-icons-round text-sm">local_fire_department</span>
                  <span className="font-oswald font-bold text-sm uppercase tracking-wider">Top Fan</span>
                </div>
              )}
              
              <div className="flex text-smash-red mb-4 mt-2">
                {Array(5).fill(0).map((_, i) => (
                  <span key={i} className="material-icons-round text-2xl">star</span>
                ))}
              </div>

              <p className="text-charred-black font-body text-lg leading-relaxed mb-8 italic">
                "{review.text}"
              </p>

              <div className="flex items-center mt-auto border-t-2 border-gray-100 pt-6">
                <img 
                  alt={review.name} 
                  className={`w-14 h-14 rounded-full border-2 p-0.5 bg-white object-cover mr-4 ${review.isTop ? 'border-primary' : 'border-smash-red'}`} 
                  src={review.img} 
                />
                <div>
                  <h4 className="font-oswald font-bold text-xl text-smash-red uppercase tracking-wide">{review.name}</h4>
                  <p className="text-sm text-gray-500 font-body font-medium">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <a href="#" className="inline-flex items-center space-x-3 text-white font-oswald font-bold text-xl uppercase tracking-widest hover:text-primary transition-colors group">
            <span className="border-b-2 border-primary pb-1">READ ALL 5,234 REVIEWS</span>
            <span className="material-icons-round text-primary group-hover:translate-x-2 transition-transform">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  );
};
