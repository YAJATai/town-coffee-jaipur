import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const FILTERS = [
  { id: 'all', label: 'All Items' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'beverages', label: 'Beverages' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'mains', label: 'Mains & Desserts' },
];

const MENU_CATEGORIES = [
  {
    id: "coffee",
    title: "Coffee",
    description: "Handcrafted coffee made with premium beans.",
    items: [
      { name: "Cappuccino", price: "199", desc: "Rich espresso with velvety steamed milk and foam" },
      { name: "Latte", price: "219", desc: "Smooth espresso with steamed milk & a light foam top" },
      { name: "Irish Coffee", price: "349", desc: "Classic Irish coffee with whiskey, cream & brown sugar" },
      { name: "Iced Coffee", price: "179", desc: "Chilled brewed coffee served over ice" },
      { name: "Cold Brew", price: "229", desc: "Slow-steeped 24-hour cold brew, smooth & bold" }
    ]
  },
  {
    id: "beverages",
    title: "Other Beverages",
    description: "Refreshing drinks & indulgent shakes.",
    items: [
      { name: "Belgian Chocolate Shake", price: "299", desc: "Thick & creamy shake made with premium Belgian cocoa" },
      { name: "Fresh Juice", price: "199", desc: "Seasonal fresh-squeezed juice of your choice" },
      { name: "Hot Chocolate", price: "219", desc: "Rich & creamy hot chocolate with marshmallows" },
      { name: "Masala Chai", price: "149", desc: "Authentic Indian spiced tea" }
    ]
  },
  {
    id: "breakfast",
    title: "Breakfast",
    description: "Hearty breakfasts to start your day right.",
    items: [
      { name: "Hearty Breakfast Sandwich", price: "450", desc: "Toasted sandwich with eggs, cheese & your choice of filling" },
      { name: "Fresh Bagel with Cream Cheese", price: "349", desc: "Soft bagel toasted with rich cream cheese spread" },
      { name: "Bagel with Smoked Salmon", price: "499", desc: "Classic bagel with cream cheese & smoked salmon" },
      { name: "Butter Croissant", price: "199", desc: "Flaky, golden-baked French croissant" }
    ]
  },
  {
    id: "mains",
    title: "Mains & Desserts",
    description: "Hearty comfort food & sweet treats.",
    items: [
      { name: "Spaghetti Marinara", price: "399", desc: "Classic spaghetti in rich tomato herb sauce" },
      { name: "Mac n Cheese", price: "449", desc: "Creamy baked macaroni with three-cheese blend" },
      { name: "Cheesecake", price: "299", desc: "Creamy New York-style cheesecake with berry compote" },
      { name: "Chocolate Brownie", price: "249", desc: "Warm fudgy brownie with vanilla ice cream" }
    ]
  }
];

export function FullMenu() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredCategories = MENU_CATEGORIES.filter(cat => 
    activeFilter === 'all' || cat.id === activeFilter
  );

  return (
    <div className="bg-[#fcfbf9] w-full py-24 md:py-32 flex justify-center border-t border-neutral-100">
      <div className="w-[90%] md:w-[70%] max-w-5xl">
        
        <div className="text-center mb-10 md:mb-16 flex flex-col items-center">
           <span className="text-gold uppercase tracking-[0.25em] text-[11px] font-bold font-manrope">Coffee & Eats</span>
           <h2 className="font-luxurious text-4xl md:text-[52px] text-black mt-3 mb-6">
             The Menu
           </h2>
           <div className="w-16 h-[1px] bg-gold/50 mb-10" />

           <div className="flex flex-wrap justify-center gap-3">
             {FILTERS.map(filter => (
               <button
                 key={filter.id}
                 onClick={() => setActiveFilter(filter.id)}
                 className={`font-manrope text-xs font-bold uppercase tracking-widest px-6 py-2.5 rounded-full transition-all duration-300 ${
                   activeFilter === filter.id 
                    ? 'bg-neutral-900 text-gold shadow-md' 
                    : 'bg-white text-neutral-500 border border-neutral-200 hover:border-gold/50 hover:text-neutral-900'
                 }`}
               >
                 {filter.label}
               </button>
             ))}
           </div>
        </div>

        <motion.div layout className="flex flex-col gap-20">
          <AnimatePresence>
            {filteredCategories.map((category) => (
              <motion.div 
                key={category.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="flex flex-col md:flex-row gap-8 md:gap-16"
              >
                
                <div className="md:w-[35%] flex flex-col gap-2 shrink-0">
                  <motion.h3 layout className="font-luxurious text-2xl md:text-[28px] text-black">
                    {category.title}
                  </motion.h3>
                  <motion.p layout className="font-manrope text-sm text-neutral-500 leading-relaxed italic pr-4">
                    {category.description}
                  </motion.p>
                </div>

                <motion.div layout className="md:w-[65%] flex flex-col gap-8">
                  {category.items.map((item, itemIdx) => (
                    <motion.div key={itemIdx} layout className="flex flex-col">
                      <div className="flex justify-between items-baseline gap-4 w-full">
                        <h4 className="font-manrope font-bold text-[15px] text-neutral-900 tracking-wide uppercase">
                          {item.name}
                        </h4>
                        <div className="flex-grow border-b border-dotted border-neutral-300 relative -top-1" />
                        {item.price && (
                          <span className="font-manrope font-bold text-[15px] text-gold shrink-0">
                            ₹{item.price}
                          </span>
                        )}
                      </div>
                      {item.desc && (
                        <p className="font-manrope text-[13px] text-neutral-500 mt-2 leading-relaxed max-w-[90%]">
                          {item.desc}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </motion.div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 pt-10 border-t border-neutral-200 text-center">
          <p className="font-manrope text-[10px] text-neutral-400 uppercase tracking-wider">
            ₹200–1,000 per person • Dine-in • Takeaway • No-contact delivery • Order online
          </p>
          <p className="font-manrope text-[11px] text-gold font-semibold mt-2">
            #TownCoffee 💯
          </p>
        </div>

      </div>
    </div>
  );
}
