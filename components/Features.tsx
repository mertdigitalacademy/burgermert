
import React from 'react';

const FEATURE_ITEMS = [
  {
    id: 1,
    title: 'FAST DELIVERY',
    description: 'Fresh and juicy in under 30 minutes, or the next one is on us.',
    icon: 'timer',
    color: 'border-smash-red',
    iconBg: 'bg-red-50 text-smash-red'
  },
  {
    id: 2,
    title: 'FRESH CUTS',
    description: '100% Angus Beef, never frozen. Ground daily for maximum flavor.',
    icon: 'agriculture',
    color: 'border-primary',
    iconBg: 'bg-yellow-50 text-primary'
  },
  {
    id: 3,
    title: 'ORIGINAL TASTE',
    description: 'Our secret smash technique creates those crispy, buttery edges.',
    icon: 'verified',
    color: 'border-charred-black',
    iconBg: 'bg-gray-100 text-charred-black'
  }
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-background-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-smash-red font-display text-4xl md:text-5xl uppercase tracking-tighter">
            WHY WE'RE <span className="text-charred-black underline decoration-primary underline-offset-8">DIFFERENT</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURE_ITEMS.map((feature) => (
            <div 
              key={feature.id} 
              className={`group flex flex-col p-10 rounded-2xl bg-white shadow-sm border-b-8 ${feature.color} hover:shadow-xl transition-all duration-300 hover:-translate-y-2`}
            >
              <div className={`w-16 h-16 rounded-2xl ${feature.iconBg} flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform`}>
                <span className="material-icons-round text-3xl">{feature.icon}</span>
              </div>
              <h3 className="font-oswald font-bold uppercase text-2xl text-charred-black mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 font-body leading-relaxed text-lg">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
