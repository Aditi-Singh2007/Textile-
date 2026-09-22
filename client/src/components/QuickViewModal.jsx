import React from 'react';
import { X, Star, ShoppingBag, Check } from 'lucide-react';

export default function QuickViewModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div class="fixed inset-0 z-50 overflow-y-auto bg-primary/40 backdrop-blur-sm flex items-center justify-center p-fold">
      <div class="bg-surface-container-lowest rounded-xl max-w-2xl w-full p-layer shadow-2xl relative border border-outline-variant/30 overflow-hidden flex flex-col md:flex-row gap-fold">
        <button onClick={onClose} class="absolute top-fold right-fold z-10 text-on-surface-variant hover:text-primary p-2 bg-surface rounded-full shadow">
          <X class="w-5 h-5" />
        </button>

        <div class="w-full md:w-1/2 aspect-[4/5] rounded-lg overflow-hidden bg-surface-container-low">
          <img src={product.image} alt={product.name} class="w-full h-full object-cover" />
        </div>

        <div class="w-full md:w-1/2 flex flex-col justify-between space-y-weave">
          <div>
            <span class="font-label-sm text-xs text-secondary uppercase tracking-widest">{product.category}</span>
            <h3 class="font-headline-md text-headline-md text-primary mt-1">{product.name}</h3>
            
            <div class="flex items-center gap-1 text-secondary mt-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} class="w-4 h-4 fill-secondary text-secondary" />
              ))}
              <span class="text-xs text-on-surface-variant ml-1 font-body-md">({product.reviewsCount || 42} reviews)</span>
            </div>

            <p class="font-display-lg text-2xl font-semibold text-primary mt-weave">${product.price?.toFixed(2)}</p>
            <p class="font-body-md text-sm text-on-surface-variant mt-weave leading-relaxed">
              {product.description || 'Elevate your space with this ethically sourced, handcrafted textile piece. Superior handfeel and quiet luxury craftsmanship.'}
            </p>

            {product.swatches && product.swatches.length > 0 && (
              <div class="mt-fold">
                <span class="font-label-sm text-xs text-on-surface-variant uppercase">Available Colorways</span>
                <div class="flex gap-stitch mt-2">
                  {product.swatches.map((swatch, idx) => (
                    <div 
                      key={idx} 
                      title={swatch.name}
                      style={{ backgroundColor: swatch.hex }}
                      class="w-6 h-6 rounded-full border border-outline-variant/60 shadow-sm"
                    ></div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div class="pt-fold border-t border-outline-variant/20">
            <button
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              class="w-full bg-primary text-on-primary py-3 rounded-lg font-label-sm text-label-sm flex items-center justify-center gap-2 hover:bg-primary-container transition-colors shadow-md"
            >
              <ShoppingBag class="w-4 h-4" />
              Add to Shopping Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
