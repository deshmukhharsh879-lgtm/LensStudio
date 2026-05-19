import React from 'react';
import Icon from '@/components/ui/AppIcon';

const addons = [
  { icon: 'FilmIcon', name: 'Highlight Film', description: 'Cinematic 3–5 min video reel', price: '+$1,200' },
  { icon: 'BookOpenIcon', name: 'Premium Album', description: '30-page lay-flat print album', price: '+$850' },
  { icon: 'ClockIcon', name: 'Extra Hour', description: 'Additional coverage hour', price: '+$350' },
  { icon: 'UserGroupIcon', name: 'Second Shooter', description: 'Additional photographer', price: '+$600' },
  { icon: 'PrinterIcon', name: 'Print Package', description: '20 fine art prints (8×10)', price: '+$480' },
  { icon: 'SparklesIcon', name: 'Rush Editing', description: '2-week turnaround guarantee', price: '+$400' },
];

export default function AddOns() {
  return (
    <section className="py-20 px-6 border-y border-border bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="section-label block mb-3">Customize Your Package</span>
          <h2 className="text-3xl font-display font-semibold italic text-foreground">Add-On Services</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {addons.map((addon) => (
            <div
              key={addon.name}
              className="service-card p-5 text-center group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-sm mx-auto mb-3 flex items-center justify-center transition-colors duration-300 group-hover:bg-primary/20" style={{ background: 'rgba(200,150,90,0.08)' }}>
                <Icon name={addon.icon as 'FilmIcon'} size={18} className="text-primary" />
              </div>
              <h4 className="text-sm font-semibold text-foreground mb-1">{addon.name}</h4>
              <p className="text-xs text-muted-foreground mb-3 leading-snug">{addon.description}</p>
              <span className="text-primary font-black text-sm">{addon.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}