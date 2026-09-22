import React, { useState } from 'react';
import { Sparkles, Check, ZoomIn, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CustomStudioPage({ onAddToCart, openQuoteModal }) {
  const [step, setStep] = useState(1);
  
  // Customization Specs
  const [width, setWidth] = useState(120);
  const [length, setLength] = useState(200);
  const [drop, setDrop] = useState(30);
  const [fabric, setFabric] = useState('Belgian Linen');
  const [color, setColor] = useState({ name: 'Oatmeal', hex: '#E5E0D8' });
  const [threadCount, setThreadCount] = useState('400 TC');
  const [monogram, setMonogram] = useState('');

  const fabricOptions = [
    {
      id: 'Belgian Linen',
      name: 'Belgian Linen',
      subtitle: 'Heavyweight • Breathable',
      pricePerM: 45,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTJZWlhLfGNK4ZDkQiW0gE9W69ThWheUY8v3nU0s7aQ4tuuRdHdEuwmMYp4RQu6IC7ZO-8W6ynDe3O84De8TAdoE7o3Kw5y-ZSkAZ6NrWp6tFZ-8DNJh8IfG23jww7tUbMXmrkakvuWOLIqHgi6iEfdq7MYUedCYyhkV3cWT7r426WCqorL6KMk-koVlK-0dMSydb_HW1KsQPP-ZtdvuM0303M9BhdofKY0pGHAVzJrmo7uDxfVl7r'
    },
    {
      id: 'Mulberry Silk',
      name: 'Mulberry Silk',
      subtitle: 'Lustrous • Delicate',
      pricePerM: 85,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgSeCBJADCZ1vY9kn32WCWV8-M7PeSVqZ13NDTChcXS0ATG-NXBFuJiVMtY3Zti3H3ykQYT87a40RocVh1tFAm1iEPrRGx_c_7ebHkTRwLIcVOuFPoK4o9hyrqgX9lnP81NODs6XKZ-VOkp34MKs3HMTplq99aXhKXHUhjOKJ9j8nmINZ7lJgaityw9T81UCi-PAUV4w07q8ItjB_V-obMPd-hxzjZv7RMM0ftUAlSPPs2LPMxHwVY'
    },
    {
      id: 'Egyptian Cotton',
      name: 'Egyptian Sateen Cotton',
      subtitle: 'Crisp • Silky Smooth',
      pricePerM: 60,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTBEPZsJEkT5JZWsSR88rUkpB1Z5T-MJXzCyJuDG23eak6b4zSdLKOm3FiuxKNSGSyW_xigHZENb-EhSSTrvqKVm3qXV7LmHqyvvdBKxO7irM4kx97cdM-6obFPH0MiMf3QWMmQR7CBeyMlxCC-nr-4bK_w9QuQHOCSEGyIPur-hYOrS4KICc_wRQvNGDqUA1T8fl911NyuH9im4wTvJXGVLk8c2DvhBeKoOTlOrM0yHL85bLBsURG'
    }
  ];

  const colorSwatches = [
    { name: 'Oatmeal', hex: '#E5E0D8' },
    { name: 'Sage Green', hex: '#8DA47E' },
    { name: 'Charcoal', hex: '#4A4A4A' },
    { name: 'Soft Terracotta', hex: '#C79D89' },
    { name: 'Midnight Blue', hex: '#2A3644' },
    { name: 'Pure White', hex: '#FFFFFF' }
  ];

  // Dynamic Price Calculation
  const selectedFabricObj = fabricOptions.find(f => f.id === fabric) || fabricOptions[0];
  const areaSqM = ((width / 100) * (length / 100));
  const basePrice = 120;
  const fabricCost = Math.round(areaSqM * selectedFabricObj.pricePerM);
  const customSizeFee = width > 150 || length > 220 ? 45 : 25;
  const monogramFee = monogram.trim().length > 0 ? 30 : 0;
  const totalPrice = basePrice + fabricCost + customSizeFee + monogramFee;

  const handleAddCustomToCart = () => {
    const customItem = {
      _id: `custom_${Date.now()}`,
      name: `Bespoke ${fabric} Textile Set`,
      price: totalPrice,
      quantity: 1,
      isCustom: true,
      image: selectedFabricObj.image,
      customSpecs: {
        width,
        length,
        drop,
        fabric,
        color: color.name,
        monogram,
        threadCount
      }
    };
    onAddToCart(customItem);
  };

  return (
    <div class="flex flex-col h-[calc(100vh-80px)] overflow-hidden bg-background">
      
      <main class="flex-grow flex flex-col md:flex-row h-full overflow-hidden">
        
        {/* Left Panel: Options Customizer */}
        <aside class="w-full md:w-1/3 lg:w-[420px] bg-surface-container-lowest border-r border-outline-variant/30 flex flex-col h-full z-10 shadow-lg">
          
          {/* Stepper Header */}
          <div class="px-fold py-weave border-b border-outline-variant/20 bg-surface">
            <div class="flex items-center justify-between font-label-sm text-xs text-on-surface-variant mb-2">
              <span class="font-bold text-secondary flex items-center gap-1">
                <Sparkles class="w-3.5 h-3.5" /> STEP {step} OF 4
              </span>
              <span class="text-primary font-semibold">
                {step === 1 && 'Dimensions'}
                {step === 2 && 'Fabric Selection'}
                {step === 3 && 'Color Palette'}
                {step === 4 && 'Monogram & Details'}
              </span>
            </div>
            <div class="flex space-x-1">
              {[1, 2, 3, 4].map(s => (
                <div 
                  key={s} 
                  onClick={() => setStep(s)}
                  class={`h-1.5 flex-1 rounded-full cursor-pointer transition-all ${
                    s <= step ? 'bg-primary' : 'bg-surface-variant'
                  }`}
                ></div>
              ))}
            </div>
          </div>

          {/* Options Scrollable Content */}
          <div class="flex-grow overflow-y-auto custom-scrollbar p-fold space-y-layer">
            
            {/* Step 1: Dimensions */}
            {step === 1 && (
              <section class="space-y-weave">
                <h2 class="font-headline-sm text-headline-sm text-primary">1. Custom Dimensions</h2>
                <p class="font-body-md text-on-surface-variant text-xs">Enter precise measurements for your bespoke fit.</p>

                <div class="grid grid-cols-2 gap-weave pt-weave">
                  <div>
                    <label class="block font-label-sm text-xs text-on-surface mb-thread">WIDTH (CM)</label>
                    <input 
                      type="number"
                      value={width}
                      onChange={e => setWidth(Number(e.target.value))}
                      class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm focus:border-primary focus:ring-0 font-body-md"
                    />
                  </div>
                  <div>
                    <label class="block font-label-sm text-xs text-on-surface mb-thread">LENGTH (CM)</label>
                    <input 
                      type="number"
                      value={length}
                      onChange={e => setLength(Number(e.target.value))}
                      class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm focus:border-primary focus:ring-0 font-body-md"
                    />
                  </div>
                  <div class="col-span-2">
                    <label class="block font-label-sm text-xs text-on-surface mb-thread">HEIGHT / DROP (CM)</label>
                    <input 
                      type="number"
                      value={drop}
                      onChange={e => setDrop(Number(e.target.value))}
                      class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm focus:border-primary focus:ring-0 font-body-md"
                    />
                  </div>
                </div>

                <button 
                  onClick={() => setStep(2)} 
                  class="w-full bg-primary text-white py-3 rounded-lg font-label-sm text-xs mt-fold flex items-center justify-center gap-2"
                >
                  Next: Select Fabric <ArrowRight class="w-4 h-4" />
                </button>
              </section>
            )}

            {/* Step 2: Fabric Base */}
            {step === 2 && (
              <section class="space-y-weave">
                <h2 class="font-headline-sm text-headline-sm text-primary flex items-center justify-between">
                  2. Fabric Base
                </h2>
                <div class="space-y-3">
                  {fabricOptions.map(item => (
                    <div 
                      key={item.id}
                      onClick={() => setFabric(item.id)}
                      class={`p-4 rounded-lg border relative cursor-pointer transition-all ${
                        fabric === item.id 
                          ? 'bg-surface-container border-primary shadow-sm' 
                          : 'bg-surface border-outline-variant/20 hover:border-outline-variant'
                      }`}
                    >
                      {fabric === item.id && (
                        <div class="absolute top-4 right-4 text-primary">
                          <Check class="w-5 h-5" />
                        </div>
                      )}
                      <div class="flex items-start space-x-3">
                        <img src={item.image} alt={item.name} class="w-14 h-14 rounded object-cover" />
                        <div>
                          <h3 class="font-headline-sm text-sm text-primary font-semibold">{item.name}</h3>
                          <p class="font-label-sm text-xs text-on-surface-variant mt-0.5">{item.subtitle}</p>
                          <span class="inline-block text-[10px] font-bold text-secondary mt-1 bg-secondary-container px-2 py-0.5 rounded">
                            +${item.pricePerM}/m²
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div class="flex gap-weave pt-weave">
                  <button onClick={() => setStep(1)} class="flex-1 border border-outline-variant py-2.5 rounded font-label-sm text-xs">Back</button>
                  <button onClick={() => setStep(3)} class="flex-1 bg-primary text-white py-2.5 rounded font-label-sm text-xs">Next: Color</button>
                </div>
              </section>
            )}

            {/* Step 3: Color Swatches */}
            {step === 3 && (
              <section class="space-y-weave">
                <h2 class="font-headline-sm text-headline-sm text-primary">3. Color Palette</h2>
                <p class="font-body-md text-on-surface-variant text-xs">Select your preferred dye swatch shade.</p>

                <div class="grid grid-cols-3 gap-weave py-weave">
                  {colorSwatches.map(sw => (
                    <button
                      key={sw.name}
                      onClick={() => setColor(sw)}
                      class={`flex flex-col items-center gap-1.5 p-2 rounded-lg border transition-all ${
                        color.name === sw.name ? 'border-primary bg-surface-container shadow' : 'border-transparent'
                      }`}
                    >
                      <div 
                        style={{ backgroundColor: sw.hex }} 
                        class={`w-10 h-10 rounded-full border border-outline-variant shadow-sm ${
                          color.name === sw.name ? 'swatch-active' : ''
                        }`}
                      ></div>
                      <span class="text-[11px] font-label-sm text-on-surface text-center">{sw.name}</span>
                    </button>
                  ))}
                </div>

                <div class="flex gap-weave pt-weave">
                  <button onClick={() => setStep(2)} class="flex-1 border border-outline-variant py-2.5 rounded font-label-sm text-xs">Back</button>
                  <button onClick={() => setStep(4)} class="flex-1 bg-primary text-white py-2.5 rounded font-label-sm text-xs">Next: Monogram</button>
                </div>
              </section>
            )}

            {/* Step 4: Monogramming & Final Specs */}
            {step === 4 && (
              <section class="space-y-weave">
                <h2 class="font-headline-sm text-headline-sm text-primary">4. Monogram & Details</h2>
                
                <div>
                  <label class="block text-xs font-label-sm text-on-surface mb-1">Personalized Monogram (Optional)</label>
                  <input 
                    type="text"
                    maxLength="6"
                    placeholder="e.g. A.K. or LUXE"
                    value={monogram}
                    onChange={e => setMonogram(e.target.value)}
                    class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm focus:border-primary uppercase font-mono tracking-widest"
                  />
                  <span class="text-[10px] text-on-surface-variant mt-1 block">Hand-stitched initial embroidery (+$30)</span>
                </div>

                <div>
                  <label class="block text-xs font-label-sm text-on-surface mb-1">Thread Density</label>
                  <select 
                    value={threadCount}
                    onChange={e => setThreadCount(e.target.value)}
                    class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm focus:border-primary"
                  >
                    <option>300 TC Standard</option>
                    <option>400 TC Luxury Sateen</option>
                    <option>600 TC Egyptian Royal</option>
                  </select>
                </div>
              </section>
            )}

          </div>
        </aside>

        {/* Right Panel: Interactive Canvas Preview */}
        <section class="flex-grow bg-surface-container-low relative flex flex-col justify-center items-center p-4 md:p-bolt overflow-hidden">
          
          <div class="absolute top-fold left-fold z-20">
            <span class="bg-surface border border-outline-variant/30 text-primary px-3 py-1 rounded-full font-label-sm text-xs shadow-sm flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color.hex }}></span>
              {fabric} • {color.name}
            </span>
          </div>

          {/* Visual Mockup Container */}
          <div class="relative w-full max-w-2xl aspect-[4/3] rounded-xl shadow-2xl overflow-hidden z-10 group border border-outline-variant/20">
            <img 
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt="Live visual representation of custom fabric"
              src={selectedFabricObj.image}
            />
            
            {/* Color Overlay Mix Blend */}
            <div 
              class="absolute inset-0 mix-blend-multiply opacity-30 transition-all duration-300"
              style={{ backgroundColor: color.hex }}
            ></div>

            {/* Spec Overlay Badge */}
            <div class="absolute bottom-4 left-4 bg-primary/90 text-white px-3 py-1.5 rounded-full font-label-sm text-xs backdrop-blur-sm shadow flex items-center gap-2">
              <span>Dimensions: {width} x {length} cm</span>
              {monogram && <span class="border-l border-white/40 pl-2 text-secondary-fixed">Initials: "{monogram}"</span>}
            </div>
          </div>

          <p class="mt-fold font-label-sm text-xs text-outline tracking-widest uppercase">
            Live Visualizer — 100% Scaled Representation
          </p>
        </section>

      </main>

      {/* Bottom Pricing Action Bar */}
      <div class="bg-surface border-t border-outline-variant/30 py-3 px-4 md:px-bolt z-40">
        <div class="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          <div class="flex items-center space-x-fold">
            <div>
              <p class="font-label-sm text-[10px] text-on-surface-variant uppercase">Estimated Total</p>
              <p class="font-headline-md text-2xl text-primary font-bold">${totalPrice.toFixed(2)}</p>
            </div>
            <div class="hidden md:block h-8 w-px bg-outline-variant/40"></div>
            <div class="hidden md:flex text-xs font-body-md text-on-surface-variant space-x-4">
              <span>Base: ${basePrice}</span>
              <span>Fabric ({areaSqM.toFixed(1)}m²): +${fabricCost}</span>
              <span>Size Fee: +${customSizeFee}</span>
              {monogramFee > 0 && <span class="text-secondary font-semibold">Monogram: +${monogramFee}</span>}
            </div>
          </div>

          <div class="flex items-center space-x-weave w-full md:w-auto">
            <button 
              onClick={openQuoteModal}
              class="px-5 py-2.5 border border-primary text-primary font-label-sm text-xs rounded hover:bg-surface-variant transition-colors"
            >
              Request Custom Quote
            </button>

            <button 
              onClick={handleAddCustomToCart}
              class="flex-1 md:flex-none px-7 py-2.5 bg-secondary text-white font-label-sm text-xs rounded hover:opacity-90 transition-opacity shadow flex items-center gap-2"
            >
              <ShoppingBag class="w-4 h-4" />
              Add Custom Piece to Bag
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
