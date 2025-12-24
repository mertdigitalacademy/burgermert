
import React, { useState } from 'react';

export const DiscountForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setSubmitted(true);
  };

  return (
    <section id="discount" className="py-20 bg-background-light">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-smash-red flex flex-col md:flex-row transition-all duration-500">
          <div className="md:w-1/3 bg-smash-red p-10 flex flex-col justify-center items-center text-center">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-smash-red mb-6 shadow-xl animate-pulse">
              <span className="material-icons-round text-5xl">local_offer</span>
            </div>
            <h3 className="text-white font-display text-4xl uppercase leading-none mb-2 transform -rotate-3">Get 20% Off</h3>
            <p className="text-white/80 font-oswald uppercase tracking-widest text-sm">On your first smash</p>
          </div>

          <div className="md:w-2/3 p-10 md:p-14 bg-white relative">
            {!submitted ? (
              <div className="animate-fade-in">
                <h2 className="font-display text-4xl text-charred-black uppercase mb-4">Join the Inner Circle</h2>
                <p className="text-gray-600 font-body text-lg mb-8 leading-relaxed">
                  Get exclusive deals, secret menu items, and a special discount code delivered straight to your inbox.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      required
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-6 py-4 rounded-xl border-2 border-gray-100 focus:border-smash-red focus:ring-0 font-body text-lg transition-colors"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email Address"
                      className="w-full px-6 py-4 rounded-xl border-2 border-gray-100 focus:border-smash-red focus:ring-0 font-body text-lg transition-colors"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-smash-red hover:bg-charred-black text-white py-5 rounded-xl font-oswald font-bold text-xl uppercase tracking-widest shadow-xl transition-all duration-300 transform hover:-translate-y-1 active:scale-95"
                  >
                    SEND MY CODE
                  </button>
                </form>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 animate-fade-in">
                <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-6 shadow-inner border-2 border-green-100">
                  <span className="material-icons-round text-5xl">check_circle</span>
                </div>
                <h3 className="font-display text-5xl text-charred-black uppercase mb-3">Smashed It!</h3>
                <p className="text-gray-600 font-body text-xl max-w-sm mx-auto leading-relaxed">
                  Awesome <span className="text-smash-red font-bold">{formData.name}</span>, your code <span className="font-oswald font-bold text-smash-red bg-red-50 px-2 py-0.5 rounded">SMASH20</span> is ready!
                </p>
                <button 
                   onClick={() => setSubmitted(false)}
                   className="mt-8 text-sm font-oswald font-bold text-gray-400 hover:text-smash-red uppercase tracking-widest transition-colors flex items-center gap-2"
                >
                  <span className="material-icons-round text-lg">arrow_back</span>
                  BACK TO FORM
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
