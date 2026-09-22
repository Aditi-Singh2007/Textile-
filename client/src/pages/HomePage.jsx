import React from 'react';
import { ArrowRight, Ruler, Layers, Edit3, Sparkles } from 'lucide-react';

export default function HomePage({ setActivePage, openQuoteModal }) {
  return (
    <div class="space-y-layer">
      
      {/* Hero Section */}
      <section class="relative h-[650px] md:h-[780px] w-full flex items-center justify-center overflow-hidden">
        <div class="absolute inset-0 w-full h-full">
          <img 
            class="w-full h-full object-cover object-center"
            alt="Luxurious sunlit bedroom draped in immaculate textured linens"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtH9RHGTySrmrtkwcO5rKGUe56dWUoLGHcR8W4ImfdZZxwYRc_auRR1AMZSEkko5bhdR3Xt2nskaLmct4awzsnoHQxy2x9DeRp6FJJMXOcYpFUm3cIMSqLQv0BtfbCZYCtpIx-XcU5qRZ0kj2cjtoszTvrYC5BylRgAagLOLZcqkrjEXNXGr9E-1lDS6ipXXYP6hSPErqyyvHOZntVG89jDUB9X0YPlTmAwRNyZW9RkwOoc9cdHSoj"
          />
          <div class="absolute inset-0 bg-primary/25 mix-blend-multiply"></div>
        </div>

        <div class="relative z-10 max-w-screen-xl mx-auto px-4 md:px-bolt text-center flex flex-col items-center">
          <span class="inline-flex items-center gap-1.5 bg-surface/90 text-primary font-label-sm text-xs px-4 py-1.5 rounded-full mb-weave shadow-sm uppercase tracking-widest">
            <Sparkles class="w-3.5 h-3.5 text-secondary" /> Heritage Craftsmanship Meets Bespoke Luxury
          </span>

          <h1 class="font-display-lg text-4xl md:text-display-lg text-on-primary mb-weave leading-tight drop-shadow-md">
            Your Home. Your Fabric. Your Design.
          </h1>

          <p class="font-body-lg text-base md:text-body-lg text-inverse-on-surface max-w-2xl mb-layer opacity-90 leading-relaxed">
            Discover signature home textiles or craft bespoke bedding and drapes tailored precisely to your dimensions.
          </p>

          <div class="flex flex-wrap justify-center gap-weave">
            <button 
              onClick={() => setActivePage('shop')}
              class="bg-primary text-on-primary font-label-sm text-label-sm px-8 py-4 rounded hover:bg-primary-container transition-all duration-300 ambient-shadow"
            >
              Shop Collection
            </button>
            <button 
              onClick={() => setActivePage('studio')}
              class="bg-secondary-container text-on-secondary-container font-label-sm text-label-sm px-8 py-4 rounded hover:bg-secondary-fixed-dim transition-all duration-300 ambient-shadow flex items-center gap-2 font-semibold"
            >
              <Sparkles class="w-4 h-4" />
              Customize Your Product
            </button>
            <button 
              onClick={openQuoteModal}
              class="border border-on-primary text-on-primary font-label-sm text-label-sm px-8 py-4 rounded hover:bg-on-primary hover:text-primary transition-all duration-300 backdrop-blur-sm bg-primary/10"
            >
              Request Bulk Order
            </button>
          </div>
        </div>
      </section>

      {/* Featured Categories Bento Grid */}
      <section class="py-layer px-4 md:px-bolt max-w-screen-2xl mx-auto">
        <div class="text-center mb-layer">
          <h2 class="font-headline-md text-headline-md text-primary mb-thread">Curated Collections</h2>
          <p class="font-body-md text-body-md text-on-surface-variant">Elevate every room with our signature textiles.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-weave auto-rows-[280px]">
          {/* Bedsheets (Large) */}
          <div 
            onClick={() => setActivePage('shop')}
            class="group relative rounded-lg overflow-hidden md:col-span-2 md:row-span-2 hover-lift cursor-pointer"
          >
            <img 
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt="Premium bedsheets in serene muted earth tones"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCa-dwBSbhsCfDb_bd95Kv1rRTVXaAkKDpY8ZGECHbX23De_hr0mhPP1G2gAk8tCr_enQTXxRyXnQ6lAHIcnlyMbAtLvAL4YfdzwoiFQN_OHwAjunb74lBReutKX-GcnJ_uqSIwobgpc6c_ONGAeYf75TBqXqeYXmvOp8itsE2uwp1TGboNrO2VCikK0rSTnQ48qda6D-FjIIQhsNLm_4zcsWYv7KokdMEkaQvHz9wHQTgcOvD3z1gs"
            />
            <div class="absolute inset-0 scrim"></div>
            <div class="absolute bottom-0 left-0 p-fold w-full">
              <h3 class="font-headline-sm text-headline-sm text-on-primary mb-thread">Bedsheets & Linen Sets</h3>
              <p class="font-body-md text-body-md text-inverse-on-surface opacity-80 group-hover:opacity-100 transition-opacity">
                Egyptian Cotton & European Flax Linen
              </p>
            </div>
          </div>

          {/* Cushions */}
          <div 
            onClick={() => setActivePage('shop')}
            class="group relative rounded-lg overflow-hidden hover-lift cursor-pointer"
          >
            <img 
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt="Textured throw cushions on a light beige velvet sofa"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKy-BZRIL77sEypSk9SIt_wI-8jIdjCLF18BBw0v-W_l4L4vuAUWV3KlhdCbU8ABHuS-fQVRQyACnlKRPsjPMfKzDUx4rHtmOCTzqBLvmkrOx2urwjIJcM2-TEJu-WeSJBfIMNNhlQGPDUo2-11IhRO2FetTEpcKo3UhI6ZZiaSEVn1NjR4KmkvXdI1RYtiMTOJ3Vq-sMu4Nt_9goVQp1Rpf-i5pcNS7JVEb0Picr8ptixOgFST7Np"
            />
            <div class="absolute inset-0 scrim"></div>
            <div class="absolute bottom-0 left-0 p-fold w-full">
              <h3 class="font-headline-sm text-headline-sm text-on-primary">Plush Cushions</h3>
            </div>
          </div>

          {/* Rugs */}
          <div 
            onClick={() => setActivePage('shop')}
            class="group relative rounded-lg overflow-hidden md:row-span-2 hover-lift cursor-pointer"
          >
            <img 
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt="Handwoven wool rug featuring subtle geometric patterns"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBft8JJS_5EJsHfkx9Ulj5ThCp4FhphaolsS97Xw6FKKxJvQGgaegRj-9k01MUPfdb6w5iFbJcKJVtFSN49vcKk14O7YQ15Ar549HiZEhPpi4Fm7-Zsdy0gEYjulzJ7y0R1evEfI-deyLXD3iTBpMJGo5ojl-5WS4WQqgtIuDu959qXpIyAIO7q1FIKnoc4XTLS1qWaxCTJ0IiGRdpEz6OtRqAp_JzLCN4aJR2YuLJcj2X42U6AGhpY"
            />
            <div class="absolute inset-0 scrim"></div>
            <div class="absolute bottom-0 left-0 p-fold w-full">
              <h3 class="font-headline-sm text-headline-sm text-on-primary mb-thread">Rugs</h3>
              <p class="font-body-md text-body-md text-inverse-on-surface opacity-80">Handwoven Wool & Flax</p>
            </div>
          </div>

          {/* Curtains */}
          <div 
            onClick={() => setActivePage('shop')}
            class="group relative rounded-lg overflow-hidden hover-lift cursor-pointer"
          >
            <img 
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt="Heavy linen curtains gracefully draping"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWezpZTr41Y8YlYE_BqXMTUcvTFvUp9C2iCZSFKd8I4K6w_fe0Cslv-NqeMOVNbsuKpqslTfnydwcHoFxdb-htiUO5W75_EhIIg4RnvQIx2968f3VUSpqi8ku67gOeapGn9PA5b30vFuG7JXSAMvaTFk-05oAgAGuL_7FwLoDR3fEyuSp_hj3CVXtPeoCX1LI5PZ9wpOXRqOm7OB6l-Psk5G2YUvkdp9P4klEgXi2OOdsEYEJBOy-J"
            />
            <div class="absolute inset-0 scrim"></div>
            <div class="absolute bottom-0 left-0 p-fold w-full">
              <h3 class="font-headline-sm text-headline-sm text-on-primary">Draped Curtains</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Customization Section Showcase */}
      <section class="py-layer bg-surface-container-low border-y border-outline-variant/20 mt-bolt">
        <div class="max-w-screen-2xl mx-auto px-4 md:px-bolt flex flex-col md:flex-row items-center gap-layer">
          <div class="w-full md:w-1/2">
            <img 
              class="rounded-lg ambient-shadow w-full h-[450px] md:h-[500px] object-cover" 
              alt="Fabric swatches, measuring tape, and spool of thread on oak cutting table"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuiuoWyVWD_oizlxn_rHHfFv5nFoBCz_vCXI3t9L3HOyOaFvvMUCqXJN3PF8SgA7FtJ1dQETnjLyT5fk6lZPH5lhl9LNOSOjgbVzkyNLqmJwQWJDZPCEEVG2biwif0y0_vIAVw1-NN1XiPFJzXbwHz9_2oMCUWnItnQ6zgyyB6s8guNx22IhyHPDoa2wTB0l5A5e07SmL1Sg2Vr0G9uDFQ4gZj41e-7iQbtYF1s04o4ACjRAIJOUn0"
            />
          </div>

          <div class="w-full md:w-1/2 flex flex-col justify-center space-y-fold">
            <div>
              <span class="font-label-sm text-label-sm text-secondary uppercase tracking-widest">The Customization Studio</span>
              <h2 class="font-display-lg text-3xl md:text-display-lg-mobile text-primary leading-tight mt-1">Make It Yours.</h2>
            </div>
            
            <p class="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
              True luxury is bespoke. Select from our library of ethically sourced fabrics, specify your exact dimensions, and add personalized embroidery.
            </p>

            <div class="space-y-weave">
              <div class="flex items-center gap-weave">
                <div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                  <Ruler class="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 class="font-headline-sm text-base text-primary">Custom Dimensions</h4>
                  <p class="font-body-md text-xs text-on-surface-variant">Perfect fit for non-standard mattresses or unique window frames.</p>
                </div>
              </div>

              <div class="flex items-center gap-weave">
                <div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                  <Layers class="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 class="font-headline-sm text-base text-primary">Fabric Selection</h4>
                  <p class="font-body-md text-xs text-on-surface-variant">Choose from Percale, Sateen, European Flax Linen, or Bamboo Silk.</p>
                </div>
              </div>

              <div class="flex items-center gap-weave">
                <div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                  <Edit3 class="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 class="font-headline-sm text-base text-primary">Monogramming</h4>
                  <p class="font-body-md text-xs text-on-surface-variant">Hand-finished embroidery in distinct serif and script styles.</p>
                </div>
              </div>
            </div>

            <div>
              <button 
                onClick={() => setActivePage('studio')}
                class="bg-secondary text-on-secondary font-label-sm text-label-sm px-8 py-4 rounded hover:bg-on-secondary-fixed-variant transition-all duration-300 ambient-shadow inline-flex items-center gap-2"
              >
                Start Customizing in Studio
                <ArrowRight class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
