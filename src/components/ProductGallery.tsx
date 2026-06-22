import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  { 
    label: 'Cappuccino Latte', 
    category: 'Coffee', 
    description: 'Rich espresso with velvety steamed milk and a perfect foam top.',
    img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800' 
  },
  { 
    label: 'Belgian Chocolate Shake', 
    category: 'Beverages', 
    description: 'Indulgent thick chocolate shake made with premium Belgian cocoa.',
    img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=800' 
  },
  { 
    label: 'Hearty Breakfast Sandwich', 
    category: 'Breakfast', 
    description: 'Freshly toasted sandwich loaded with eggs, cheese & your choice of filling.',
    img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800' 
  },
  { 
    label: 'Fresh Bagels', 
    category: 'Bakery', 
    description: 'Soft, chewy bagels served with rich cream cheese spreads.',
    img: 'https://images.unsplash.com/photo-1559564426-4c0aec4b70d4?q=80&w=800' 
  },
  { 
    label: 'Cozy Coffee Shop Vibes', 
    category: 'The Vibe', 
    description: 'Warm interiors, aroma of fresh coffee, and a welcoming atmosphere perfect for work or catch-ups.',
    img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1200', 
    wide: true 
  },
  { 
    label: 'Spaghetti & Mac n Cheese', 
    category: 'Mains', 
    description: 'Comforting pasta classics made with rich sauces and fresh ingredients.',
    img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=800' 
  },
  { 
    label: 'Irish Coffee', 
    category: 'Beverages', 
    description: 'Classic Irish coffee with whiskey, cream, and a kick of warmth.',
    img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800' 
  },
];

export function ProductGallery() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const items = gsap.utils.toArray('.gallery-item');
    gsap.from(items, {
      y: 40,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        once: true
      }
    });
  }, { scope: containerRef });

  return (
    <div className="bg-white py-16 md:py-24 flex flex-col items-center justify-center overflow-hidden" ref={containerRef}>
      <div className="w-[90%] md:w-[65%]">
        
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-[0.25em] text-[11px] font-bold font-manrope">Coffee & Bites</span>
          <h2 className="font-luxurious text-4xl md:text-5xl text-black mt-2">
            Town Favorites
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto my-4" />
          <p className="text-neutral-500 font-manrope text-sm max-w-lg mx-auto leading-relaxed">
            From rich cappuccinos and Belgian chocolate shakes to hearty breakfast sandwiches and fresh bagels — discover Jaipur's favorite coffee shop.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-4 md:gap-x-6">
          {ITEMS.slice(0, 4).map((item) => (
            <GalleryCard key={item.label} item={item} />
          ))}

          <GalleryCard item={ITEMS[4]} extraClasses="col-span-2" />
          <GalleryCard item={ITEMS[5]} />
          <GalleryCard item={ITEMS[6]} />
        </div>

      </div>
    </div>
  );
}

function GalleryCard({ item, extraClasses = '' }: { key?: string; item: any; extraClasses?: string }) {
  const [isLoaded, setIsLoaded] = React.useState(false);

  return (
    <div className={`p-1 gallery-item flex flex-col group ${extraClasses}`}>
      <div 
        className="overflow-hidden rounded-sm relative bg-neutral-100 shadow-sm" 
        style={{ aspectRatio: item.wide ? '8/3' : '3/4' }}
      >
        {!isLoaded && (
          <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-100 via-neutral-200 to-neutral-100 -translate-x-full animate-[shimmer_1.5s_infinite]" />
            <div className="w-6 h-6 border-2 border-gold/20 border-t-gold rounded-full animate-spin" />
          </div>
        )}

        <img 
          src={item.img}
          alt={item.label}
          loading="lazy"
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover object-center transition-all duration-[4000ms] group-hover:scale-[1.15] group-hover:ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          } transition-opacity duration-700 ease-out`}
        />
        
        <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded text-[9px] uppercase tracking-wider text-white font-manrope font-semibold">
          {item.category}
        </div>
      </div>

      <div className="text-left mt-3">
        <h3 className="text-black text-[15px] font-manrope font-semibold tracking-wide">
          {item.label}
        </h3>
        <p className="text-neutral-500 text-xs font-manrope mt-1.5 leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  );
}
