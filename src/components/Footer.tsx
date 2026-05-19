import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

export default function Footer() {
  return (
    <footer className="border-t border-border py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo + brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <AppLogo size={28} className="transition-transform duration-300 group-hover:scale-105" />
          <span className="font-display text-base font-semibold tracking-tight text-foreground hidden sm:block">
            LensStudio
          </span>
        </Link>

        {/* Links */}
        <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 min-h-[44px] flex items-center">Home</Link>
          <Link href="/services-pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 min-h-[44px] flex items-center">Services</Link>
          <Link href="/booking" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 min-h-[44px] flex items-center">Book</Link>
          <Link href="#portfolio" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 min-h-[44px] flex items-center">Portfolio</Link>
          <Link href="#contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 min-h-[44px] flex items-center">Contact</Link>
        </nav>

        {/* Social + copyright */}
        <div className="flex items-center gap-4">
          <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-200">
            <Icon name="CameraIcon" size={15} />
          </a>
          <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-200">
            <Icon name="ChatBubbleLeftIcon" size={15} />
          </a>
          <span className="text-xs text-muted-foreground ml-2">© 2026 LensStudio</span>
        </div>
      </div>
    </footer>
  );
}