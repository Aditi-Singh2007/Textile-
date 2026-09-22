import React, { useState, useEffect } from 'react';
import { Star, Eye, ShoppingBag, Search, Filter } from 'lucide-react';
import axios from 'axios';
import QuickViewModal from '../components/QuickViewModal';
import { initialProducts } from '../../server/seedData.js';

export default function ShopPage({ onAddToCart }) {
  const [products, setProducts] = useState(initialProducts);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFabric, setSelectedFabric] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('/api/products');
      if (res.data.success && res.data.data.length > 0) {
        setProducts(res.data.data);
      }
    } catch {
      // Memory fallback uses initialProducts
    }
  };

  const categories = ['All', 'Bedsheets', 'Curtains', 'Rugs', 'Cushions'];
  const fabrics = ['All', 'Egyptian Cotton', 'European Flax Linen', 'Cotton Velvet', 'Wool & Flax'];

  const filteredProducts = products.filter(p => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesFab = selectedFabric === 'All' || p.fabric === selectedFabric;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.fabric.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesFab && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'low-high') return a.price - b.price;
    if (sortBy === 'high-low') return b.price - a.price;
    if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
    return 0; // popularity
  });

  return (
    <div class="max-w-screen-2xl mx-auto w-full px-4 md:px-bolt py-layer">
      
      {/* Header Banner */}
      <div class="mb-layer border-b border-outline-variant/30 pb-fold flex flex-col md:flex-row justify-between md:items-end gap-fold">
        <div>
          <span class="font-label-sm text-xs text-secondary uppercase tracking-widest">Heritage Catalog</span>
          <h1 class="font-display-lg text-3xl md:text-headline-md text-primary mt-1">Textile Collection</h1>
          <p class="text-on-surface-variant font-body-md text-sm mt-1">
            Ethically sourced materials tailored with editorial precision.
          </p>
        </div>

        {/* Search Input */}
        <div class="relative min-w-[260px]">
          <Search class="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text"
            placeholder="Search fabrics, bedsheets..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            class="w-full bg-surface-container-low border border-outline-variant/40 rounded-full pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div class="flex flex-col md:flex-row gap-bolt">
        
        {/* Sidebar Filters */}
        <aside class="w-full md:w-64 flex-shrink-0 space-y-fold bg-surface-container-low/40 p-fold rounded-xl border border-outline-variant/20 h-fit">
          <div class="flex items-center gap-2 border-b border-outline-variant/20 pb-stitch">
            <Filter class="w-4 h-4 text-primary" />
            <h3 class="font-headline-sm text-headline-sm text-primary">Filters</h3>
          </div>

          {/* Category Filter */}
          <div>
            <h4 class="font-label-sm text-xs uppercase tracking-wider text-on-surface-variant mb-stitch">Category</h4>
            <div class="space-y-stitch">
              {categories.map(cat => (
                <label key={cat} class="flex items-center gap-stitch cursor-pointer text-sm text-on-surface hover:text-primary">
                  <input 
                    type="radio" 
                    name="category"
                    checked={selectedCategory === cat}
                    onChange={() => setSelectedCategory(cat)}
                    class="text-primary focus:ring-primary"
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Fabric Filter */}
          <div>
            <h4 class="font-label-sm text-xs uppercase tracking-wider text-on-surface-variant mb-stitch">Fabric Base</h4>
            <div class="space-y-stitch">
              {fabrics.map(fab => (
                <label key={fab} class="flex items-center gap-stitch cursor-pointer text-sm text-on-surface hover:text-primary">
                  <input 
                    type="radio" 
                    name="fabric"
                    checked={selectedFabric === fab}
                    onChange={() => setSelectedFabric(fab)}
                    class="text-primary focus:ring-primary"
                  />
                  <span>{fab}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Catalog Grid */}
        <section class="flex-grow">
          {/* Controls Bar */}
          <div class="flex justify-between items-center mb-layer">
            <div class="text-on-surface-variant font-label-sm text-xs">
              Showing <strong>{filteredProducts.length}</strong> items
            </div>

            <div>
              <select 
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                class="bg-surface border-b border-outline-variant py-1 px-2 focus:ring-0 focus:border-primary cursor-pointer font-label-sm text-xs text-on-surface"
              >
                <option value="popular">Sort by Popularity</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Product Cards Grid */}
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-weave">
            {filteredProducts.map(product => (
              <div key={product._id || product.id} class="group relative flex flex-col justify-between bg-surface-container-lowest rounded-lg p-stitch border border-outline-variant/15 hover-lift">
                
                {/* Product Image */}
                <div class="relative bg-surface-container-low rounded overflow-hidden aspect-[4/5] mb-weave">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {product.threadCount && (
                    <div class="absolute top-stitch right-stitch bg-secondary text-white px-2 py-0.5 rounded-full font-label-sm text-[10px] tracking-wider shadow">
                      {product.threadCount}
                    </div>
                  )}

                  {/* Quick Action Overlay Buttons */}
                  <div class="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-weave">
                    <button 
                      onClick={() => setQuickViewProduct(product)}
                      class="bg-surface text-primary p-2.5 rounded-full shadow hover:scale-110 transition-transform"
                      title="Quick View"
                    >
                      <Eye class="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => onAddToCart(product)}
                      class="bg-primary text-white p-2.5 rounded-full shadow hover:scale-110 transition-transform"
                      title="Add to Bag"
                    >
                      <ShoppingBag class="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Product Details */}
                <div class="flex flex-col gap-thread px-stitch pb-stitch">
                  <span class="text-[10px] font-label-sm text-secondary uppercase tracking-widest">{product.category}</span>
                  <h5 class="font-headline-sm text-base text-primary font-semibold">{product.name}</h5>
                  <p class="text-on-surface-variant text-xs">{product.fabric}</p>

                  <div class="flex items-center gap-1 text-secondary mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} class="w-3.5 h-3.5 fill-secondary text-secondary" />
                    ))}
                    <span class="text-[11px] text-on-surface-variant ml-1 font-body-md">({product.reviewsCount || 42})</span>
                  </div>

                  <div class="flex justify-between items-center mt-weave pt-stitch border-t border-outline-variant/15">
                    <p class="font-label-sm text-base font-bold text-primary">${product.price?.toFixed(2)}</p>
                    
                    {product.swatches && (
                      <div class="flex gap-1">
                        {product.swatches.map((sw, idx) => (
                          <div 
                            key={idx} 
                            style={{ backgroundColor: sw.hex }} 
                            class="w-3.5 h-3.5 rounded-full border border-outline-variant"
                            title={sw.name}
                          ></div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

      </div>

      {/* Quick View Modal */}
      <QuickViewModal 
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={onAddToCart}
      />
    </div>
  );
}
