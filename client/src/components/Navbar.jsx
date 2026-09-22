import React from 'react';
import { ShoppingBag, Heart, User, Sparkles, LayoutDashboard } from 'lucide-react';

export default function Navbar({ activePage, setActivePage, cartCount, openCart }) {
  return (
    <nav class="bg-surface border-b border-outline-variant/30 sticky top-0 z-50 w-full transition-all duration-300">
      <div class="flex justify-between items-center w-full px-4 md:px-bolt py-fold max-w-screen-2xl mx-auto">
        {/* Brand */}
        <div class="flex items-center gap-weave">
          <button 
            onClick={() => setActivePage('home')}
            class="font-display-lg text-2xl md:text-headline-md tracking-tight text-primary text-left focus:outline-none hover:opacity-80 transition-opacity"
          >
            Loom & Luxe
          </button>
        </div>

        {/* Navigation Links */}
        <div class="hidden md:flex items-center gap-fold">
          <button
            onClick={() => setActivePage('shop')}
            class={`font-label-sm text-label-sm transition-all duration-300 pb-thread border-b-2 ${
              activePage === 'shop' ? 'text-primary border-primary' : 'text-on-surface-variant border-transparent hover:text-primary'
            }`}
          >
            Bedsheets & Catalog
          </button>

          <button
            onClick={() => setActivePage('studio')}
            class={`font-label-sm text-label-sm transition-all duration-300 pb-thread border-b-2 flex items-center gap-1.5 ${
              activePage === 'studio' ? 'text-primary border-primary font-semibold' : 'text-secondary border-transparent hover:text-primary'
            }`}
          >
            <Sparkles class="w-3.5 h-3.5" />
            Customization Studio
          </button>

          <button
            onClick={() => setActivePage('shop')}
            class="text-on-surface-variant hover:text-primary transition-all duration-300 font-label-sm text-label-sm pb-thread border-b-2 border-transparent"
          >
            Curtains & Rugs
          </button>

          <button
            onClick={() => setActivePage('admin')}
            class={`font-label-sm text-label-sm transition-all duration-300 pb-thread border-b-2 flex items-center gap-1 ${
              activePage === 'admin' ? 'text-primary border-primary' : 'text-on-surface-variant border-transparent hover:text-primary'
            }`}
          >
            <LayoutDashboard class="w-3.5 h-3.5" />
            Admin Portal
          </button>
        </div>

        {/* Trailing Icons */}
        <div class="flex items-center gap-weave text-primary">
          <button 
            title="Wishlist" 
            onClick={() => setActivePage('shop')}
            class="p-2 hover:opacity-80 transition-all duration-300 active:scale-95 text-on-surface-variant hover:text-primary"
          >
            <Heart class="w-5 h-5" />
          </button>
          
          <button 
            title="Admin Portal"
            onClick={() => setActivePage('admin')}
            class="p-2 hover:opacity-80 transition-all duration-300 active:scale-95 text-on-surface-variant hover:text-primary"
          >
            <User class="w-5 h-5" />
          </button>

          <button 
            title="Shopping Cart"
            onClick={openCart}
            class="relative p-2 bg-surface-container-high rounded-full hover:bg-surface-container-highest transition-all duration-300 active:scale-95 text-primary"
          >
            <ShoppingBag class="w-5 h-5" />
            {cartCount > 0 && (
              <span class="absolute -top-1 -right-1 bg-secondary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Bar Sub-strip */}
      <div class="flex md:hidden justify-around border-t border-outline-variant/20 py-2 bg-surface-container-low text-xs font-medium">
        <button 
          onClick={() => setActivePage('home')}
          class={activePage === 'home' ? 'text-primary font-bold' : 'text-on-surface-variant'}
        >
          Home
        </button>
        <button 
          onClick={() => setActivePage('shop')}
          class={activePage === 'shop' ? 'text-primary font-bold' : 'text-on-surface-variant'}
        >
          Shop
        </button>
        <button 
          onClick={() => setActivePage('studio')}
          class={activePage === 'studio' ? 'text-primary font-bold flex items-center gap-0.5' : 'text-secondary font-semibold flex items-center gap-0.5'}
        >
          <Sparkles class="w-3 h-3" /> Custom
        </button>
        <button 
          onClick={() => setActivePage('admin')}
          class={activePage === 'admin' ? 'text-primary font-bold' : 'text-on-surface-variant'}
        >
          Admin
        </button>
      </div>
    </nav>
  );
}
