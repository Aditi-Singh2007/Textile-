import React from 'react';

export default function Footer({ openQuoteModal, setActivePage }) {
  return (
    <footer class="bg-surface-container-low border-t border-outline-variant/20 full-width mt-bolt">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-weave px-bolt py-layer max-w-screen-2xl mx-auto">
        <div class="col-span-1 md:col-span-1 flex flex-col gap-weave">
          <span class="font-display-lg text-headline-sm text-primary">Loom & Luxe</span>
          <p class="font-body-md text-body-md text-on-surface-variant opacity-80 mt-2">
            © 2026 Loom & Luxe. Handcrafted Heritage & Bespoke Textiles.
          </p>
        </div>
        
        <div class="col-span-1 md:col-span-3 flex flex-wrap gap-fold justify-start md:justify-end items-center">
          <button onClick={() => setActivePage('shop')} class="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200 cursor-pointer">
            Fabric Guide
          </button>
          <button onClick={() => setActivePage('shop')} class="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200 cursor-pointer">
            Size Guide
          </button>
          <button onClick={() => setActivePage('shop')} class="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200 cursor-pointer">
            Care Guide
          </button>
          <button onClick={openQuoteModal} class="font-label-sm text-label-sm text-secondary hover:text-primary font-semibold transition-colors duration-200 cursor-pointer">
            Bulk Orders & Custom Quote
          </button>
          <button onClick={() => setActivePage('admin')} class="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200 cursor-pointer">
            Admin Portal
          </button>
        </div>
      </div>
    </footer>
  );
}
