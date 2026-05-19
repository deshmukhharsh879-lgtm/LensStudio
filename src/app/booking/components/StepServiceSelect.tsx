'use client';
import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import { BookingData } from './BookingFlow';

const services = [
{
  id: 'Wedding',
  icon: 'HeartIcon',
  description: 'Full-day coverage for your wedding day',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ddc01218-1772101675340.png",
  imageAlt: 'Wedding ceremony silhouette against golden backlight, cinematic wedding photography',
  packages: ['Essential — $3,200', 'Signature — $5,400', 'Cinematic — $8,800']
},
{
  id: 'Event',
  icon: 'BuildingOfficeIcon',
  description: 'Corporate events, galas, and celebrations',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ad96f834-1772164918489.png",
  imageAlt: 'Corporate gala in dramatic dark venue with stage lighting',
  packages: ['Half Day — $1,800', 'Full Day — $3,200', 'Multi-Day — Custom']
},
{
  id: 'Portrait',
  icon: 'UserIcon',
  description: 'Personal branding, editorial, and headshots',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_18d86304a-1767894558504.png",
  imageAlt: 'Dramatic studio portrait with strong directional lighting, cinematic portrait photography',
  packages: ['Classic — $650', 'Editorial — $1,200', 'Campaign — $2,400']
}];


interface Props {
  data: BookingData;
  onChange: (d: Partial<BookingData>) => void;
  onNext: () => void;
}

export default function StepServiceSelect({ data, onChange, onNext }: Props) {
  const canContinue = data.serviceType && data.packageName;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-3xl font-semibold italic text-foreground mb-2">Select Your Service</h2>
        <p className="text-sm text-muted-foreground">Choose the type of photography session you need.</p>
      </div>

      {/* Service type cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {services.map((svc) =>
        <button
          key={svc.id}
          onClick={() => onChange({ serviceType: svc.id, packageName: '' })}
          className={`relative overflow-hidden rounded-sm border text-left transition-all duration-300 group focus:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
          data.serviceType === svc.id ?
          'border-primary shadow-[0_0_30px_rgba(200,150,90,0.15)]' :
          'border-border hover:border-primary/40'}`
          }
          style={{ background: 'var(--card)' }}>
          
            {data.serviceType === svc.id &&
          <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center z-10">
                <Icon name="CheckIcon" size={12} className="text-primary-foreground" />
              </div>
          }
            <div className="relative h-36 overflow-hidden">
              <AppImage
              src={svc.image}
              alt={svc.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700" />
            
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-1">
                <Icon name={svc.icon as 'HeartIcon'} size={16} className="text-primary" />
                <h3 className="font-display text-lg font-semibold italic text-foreground">{svc.id}</h3>
              </div>
              <p className="text-xs text-muted-foreground">{svc.description}</p>
            </div>
          </button>
        )}
      </div>

      {/* Package select */}
      {data.serviceType &&
      <div className="space-y-3">
          <h3 className="font-display text-xl font-semibold italic text-foreground">
            Choose a Package
          </h3>
          <div className="space-y-2">
            {services.find((s) => s.id === data.serviceType)?.packages.map((pkg) => {
            const [name] = pkg.split(' — ');
            return (
              <button
                key={pkg}
                onClick={() => onChange({ packageName: pkg })}
                className={`w-full flex items-center justify-between px-5 py-4 rounded-sm border text-sm transition-all duration-200 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                data.packageName === pkg ?
                'border-primary text-foreground' :
                'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'}`
                }
                style={{ background: data.packageName === pkg ? 'rgba(200,150,90,0.06)' : 'var(--card)' }}>
                
                  <span className="font-medium">{pkg}</span>
                  {data.packageName === pkg &&
                <Icon name="CheckCircleIcon" size={18} className="text-primary" />
                }
                </button>);

          })}
          </div>
        </div>
      }

      <div className="flex justify-end pt-4">
        <button
          onClick={onNext}
          disabled={!canContinue}
          className={`btn-primary ${!canContinue ? 'opacity-40 cursor-not-allowed' : ''}`}>
          
          Continue
          <Icon name="ArrowRightIcon" size={16} />
        </button>
      </div>
    </div>);

}