import React, { useState, useEffect } from 'react';
import { 
  Database, RefreshCw, ShoppingCart, DollarSign, Clock, FileText, 
  Plus, CheckCircle, AlertTriangle, ChevronRight, Package 
} from 'lucide-react';
import axios from 'axios';
import { initialOrders, initialQuotes, initialProducts } from '../../server/seedData.js';

export default function AdminPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [quotes, setQuotes] = useState(initialQuotes);
  const [products, setProducts] = useState(initialProducts);
  const [dbStatus, setDbStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddProductModal, setShowAddProductModal] = useState(false);

  // New Product Form State
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Bedsheets',
    fabric: 'Belgian Linen',
    price: 195,
    threadCount: '400 TC',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTBEPZsJEkT5JZWsSR88rUkpB1Z5T-MJXzCyJuDG23eak6b4zSdLKOm3FiuxKNSGSyW_xigHZENb-EhSSTrvqKVm3qXV7LmHqyvvdBKxO7irM4kx97cdM-6obFPH0MiMf3QWMmQR7CBeyMlxCC-nr-4bK_w9QuQHOCSEGyIPur-hYOrS4KICc_wRQvNGDqUA1T8fl911NyuH9im4wTvJXGVLk8c2DvhBeKoOTlOrM0yHL85bLBsURG',
    description: ''
  });

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      // Check API & DB Health
      const healthRes = await axios.get('/api/health');
      setDbStatus(healthRes.data.database);

      // Fetch Orders
      const ordersRes = await axios.get('/api/orders');
      if (ordersRes.data.success && ordersRes.data.data.length > 0) {
        setOrders(ordersRes.data.data);
      }

      // Fetch Quotes
      const quotesRes = await axios.get('/api/quotes');
      if (quotesRes.data.success && quotesRes.data.data.length > 0) {
        setQuotes(quotesRes.data.data);
      }

      // Fetch Products
      const productsRes = await axios.get('/api/products');
      if (productsRes.data.success && productsRes.data.data.length > 0) {
        setProducts(productsRes.data.data);
      }
    } catch (err) {
      console.warn('Backend server offline or starting up, using local state.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`/api/orders/${orderId}/status`, { status: newStatus });
    } catch {}
    setOrders(prev => prev.map(o => (o._id === orderId || o.orderId === orderId) ? { ...o, status: newStatus } : o));
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/products', newProduct);
      if (res.data.success) {
        setProducts(prev => [res.data.data, ...prev]);
      } else {
        setProducts(prev => [{ _id: `prod_${Date.now()}`, ...newProduct }, ...prev]);
      }
    } catch {
      setProducts(prev => [{ _id: `prod_${Date.now()}`, ...newProduct }, ...prev]);
    } finally {
      setShowAddProductModal(false);
      setNewProduct({
        name: '', category: 'Bedsheets', fabric: 'Belgian Linen', price: 195, threadCount: '400 TC',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTBEPZsJEkT5JZWsSR88rUkpB1Z5T-MJXzCyJuDG23eak6b4zSdLKOm3FiuxKNSGSyW_xigHZENb-EhSSTrvqKVm3qXV7LmHqyvvdBKxO7irM4kx97cdM-6obFPH0MiMf3QWMmQR7CBeyMlxCC-nr-4bK_w9QuQHOCSEGyIPur-hYOrS4KICc_wRQvNGDqUA1T8fl911NyuH9im4wTvJXGVLk8c2DvhBeKoOTlOrM0yHL85bLBsURG', description: ''
      });
    }
  };

  const totalSalesVal = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  return (
    <div class="flex h-[calc(100vh-80px)] overflow-hidden bg-background">
      
      {/* Admin Sidebar */}
      <aside class="w-64 bg-surface-container-low border-r border-outline-variant/30 flex-col hidden md:flex h-full flex-shrink-0">
        <div class="p-fold border-b border-outline-variant/30">
          <h2 class="font-display-lg text-headline-sm text-primary">Loom & Luxe</h2>
          <p class="text-xs text-on-surface-variant font-label-sm">Admin Control Portal</p>
        </div>

        <nav class="flex-1 overflow-y-auto py-weave px-weave space-y-stitch">
          <button 
            onClick={() => setActiveTab('dashboard')}
            class={`w-full flex items-center gap-weave px-4 py-3 rounded-lg font-label-sm text-xs transition-colors ${
              activeTab === 'dashboard' ? 'bg-primary text-white' : 'text-on-surface-variant hover:bg-surface-container-highest'
            }`}
          >
            <ShoppingCart class="w-4 h-4" /> Dashboard Overview
          </button>

          <button 
            onClick={() => setActiveTab('orders')}
            class={`w-full flex items-center gap-weave px-4 py-3 rounded-lg font-label-sm text-xs transition-colors ${
              activeTab === 'orders' ? 'bg-primary text-white' : 'text-on-surface-variant hover:bg-surface-container-highest'
            }`}
          >
            <Package class="w-4 h-4" /> Orders Management ({orders.length})
          </button>

          <button 
            onClick={() => setActiveTab('products')}
            class={`w-full flex items-center gap-weave px-4 py-3 rounded-lg font-label-sm text-xs transition-colors ${
              activeTab === 'products' ? 'bg-primary text-white' : 'text-on-surface-variant hover:bg-surface-container-highest'
            }`}
          >
            <FileText class="w-4 h-4" /> Products Catalog ({products.length})
          </button>

          <button 
            onClick={() => setActiveTab('quotes')}
            class={`w-full flex items-center gap-weave px-4 py-3 rounded-lg font-label-sm text-xs transition-colors ${
              activeTab === 'quotes' ? 'bg-primary text-white' : 'text-on-surface-variant hover:bg-surface-container-highest'
            }`}
          >
            <Clock class="w-4 h-4" /> Custom Quotes ({quotes.length})
          </button>
        </nav>

        {/* Database Connection Status Widget */}
        <div class="p-weave border-t border-outline-variant/30 bg-surface-container/50 text-xs space-y-1">
          <div class="flex items-center justify-between font-label-sm">
            <span class="text-on-surface-variant flex items-center gap-1">
              <Database class="w-3.5 h-3.5 text-secondary" /> Database Status
            </span>
            <button onClick={fetchAdminData} title="Refresh DB Status" class="p-1 hover:text-primary">
              <RefreshCw class={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
          <div class="flex items-center gap-1.5 pt-1">
            <span class={`w-2.5 h-2.5 rounded-full ${dbStatus?.connected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
            <span class="font-semibold text-primary">
              {dbStatus?.connected ? 'MongoDB Active' : 'Memory / Fallback Mode'}
            </span>
          </div>
          <p class="text-[10px] text-on-surface-variant truncate">
            URI: {dbStatus?.mongodb_url || 'mongodb://127.0.0.1:27017/loom_and_luxe'}
          </p>
        </div>
      </aside>

      {/* Main Admin Content Area */}
      <main class="flex-1 overflow-y-auto p-4 md:p-layer space-y-layer custom-scrollbar">
        
        {/* Top Bar */}
        <div class="flex justify-between items-end border-b border-outline-variant/20 pb-fold">
          <div>
            <h2 class="font-headline-md text-headline-md text-primary">
              {activeTab === 'dashboard' && 'Dashboard Overview'}
              {activeTab === 'orders' && 'Orders Management'}
              {activeTab === 'products' && 'Textile Products Catalog'}
              {activeTab === 'quotes' && 'Custom Bulk Requests'}
            </h2>
            <p class="text-on-surface-variant text-sm font-body-md mt-0.5">
              Live operational metrics & database status synchronization.
            </p>
          </div>

          <div class="flex gap-weave">
            <button 
              onClick={() => setShowAddProductModal(true)}
              class="bg-secondary text-white px-4 py-2.5 rounded-lg font-label-sm text-xs flex items-center gap-1.5 shadow hover:opacity-90 transition-opacity"
            >
              <Plus class="w-4 h-4" /> Add Product
            </button>
          </div>
        </div>

        {/* Overview Stats Cards Grid */}
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-weave">
          <div class="bg-surface-container-lowest p-fold rounded-xl border border-outline-variant/20 shadow-sm flex flex-col justify-between">
            <div class="flex justify-between items-center text-on-surface-variant">
              <span class="font-label-sm text-xs uppercase tracking-wider">Total Sales</span>
              <DollarSign class="w-5 h-5 text-secondary" />
            </div>
            <div class="mt-weave">
              <span class="font-headline-md text-2xl font-bold text-primary">${totalSalesVal.toFixed(2)}</span>
              <p class="text-[11px] text-emerald-700 font-semibold mt-1">+14.2% from last month</p>
            </div>
          </div>

          <div class="bg-surface-container-lowest p-fold rounded-xl border border-outline-variant/20 shadow-sm flex flex-col justify-between">
            <div class="flex justify-between items-center text-on-surface-variant">
              <span class="font-label-sm text-xs uppercase tracking-wider">Orders</span>
              <ShoppingCart class="w-5 h-5 text-secondary" />
            </div>
            <div class="mt-weave">
              <span class="font-headline-md text-2xl font-bold text-primary">{orders.length}</span>
              <p class="text-[11px] text-on-surface-variant mt-1">Standard & Bespoke</p>
            </div>
          </div>

          <div class="bg-surface-container-lowest p-fold rounded-xl border border-outline-variant/20 shadow-sm flex flex-col justify-between">
            <div class="flex justify-between items-center text-on-surface-variant">
              <span class="font-label-sm text-xs uppercase tracking-wider">Custom Requests</span>
              <Clock class="w-5 h-5 text-secondary" />
            </div>
            <div class="mt-weave">
              <span class="font-headline-md text-2xl font-bold text-primary">{quotes.length}</span>
              <p class="text-[11px] text-amber-700 font-semibold mt-1">Requires review</p>
            </div>
          </div>

          <div class="bg-surface-container-lowest p-fold rounded-xl border border-outline-variant/20 shadow-sm flex flex-col justify-between">
            <div class="flex justify-between items-center text-on-surface-variant">
              <span class="font-label-sm text-xs uppercase tracking-wider">MongoDB DB Status</span>
              <Database class="w-5 h-5 text-secondary" />
            </div>
            <div class="mt-weave">
              <span class="font-headline-md text-lg font-bold text-primary flex items-center gap-1.5">
                {dbStatus?.connected ? 'Connected' : 'Memory Mode'}
              </span>
              <p class="text-[11px] text-on-surface-variant mt-1 font-mono">Port 5000</p>
            </div>
          </div>
        </div>

        {/* Orders Table View */}
        <div class="bg-surface-container-lowest rounded-xl border border-outline-variant/20 overflow-hidden shadow-sm">
          <div class="p-fold border-b border-outline-variant/20 flex justify-between items-center">
            <h3 class="font-headline-sm text-headline-sm text-primary">Recent Orders & Custom Jobs</h3>
            <span class="font-label-sm text-xs text-on-surface-variant">Showing {orders.length} orders</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead class="bg-surface-container-low text-on-surface-variant font-label-sm text-xs uppercase tracking-wider border-b border-outline-variant/20">
                <tr>
                  <th class="p-weave font-semibold">Order ID</th>
                  <th class="p-weave font-semibold">Customer</th>
                  <th class="p-weave font-semibold">Type</th>
                  <th class="p-weave font-semibold">Status</th>
                  <th class="p-weave font-semibold">Amount</th>
                  <th class="p-weave font-semibold">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-outline-variant/10 text-on-surface text-sm">
                {orders.map((ord, idx) => (
                  <tr key={idx} class="hover:bg-surface-container-low/50 transition-colors">
                    <td class="p-weave font-mono font-semibold">{ord.orderId}</td>
                    <td class="p-weave">
                      <div>
                        <p class="font-semibold text-primary">{ord.customerName}</p>
                        <p class="text-xs text-on-surface-variant">{ord.email}</p>
                      </div>
                    </td>
                    <td class="p-weave">
                      <span class={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                        ord.orderType === 'Custom' ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-variant text-on-surface-variant'
                      }`}>
                        {ord.orderType || 'Standard'}
                      </span>
                    </td>
                    <td class="p-weave">
                      <select
                        value={ord.status || 'Pending'}
                        onChange={e => handleUpdateOrderStatus(ord._id || ord.orderId, e.target.value)}
                        class="bg-surface border border-outline-variant/40 rounded px-2 py-1 text-xs focus:ring-primary font-label-sm"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Production">Production</option>
                        <option value="Quality Check">Quality Check</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                    <td class="p-weave font-bold">${ord.totalAmount?.toFixed(2)}</td>
                    <td class="p-weave">
                      <button 
                        onClick={() => alert(`Order Details:\nID: ${ord.orderId}\nCustomer: ${ord.customerName}\nItems: ${JSON.stringify(ord.items, null, 2)}`)}
                        class="text-xs font-semibold text-secondary hover:underline"
                      >
                        View Spec
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Custom Quotes Review Panel */}
        <div class="bg-surface-container-lowest rounded-xl border border-outline-variant/20 p-fold shadow-sm space-y-fold">
          <h3 class="font-headline-sm text-headline-sm text-primary">Custom Trade Quotes & Bulk Requests</h3>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-weave">
            {quotes.map((q, idx) => (
              <div key={idx} class="p-fold bg-surface-container-low rounded-lg border border-outline-variant/20 space-y-stitch">
                <div class="flex justify-between items-start">
                  <h4 class="font-headline-sm text-base text-primary font-bold">{q.title}</h4>
                  <span class="bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                    {q.status}
                  </span>
                </div>
                <p class="text-xs text-on-surface-variant font-semibold">From: {q.customerName} ({q.company || 'Private Client'})</p>
                <p class="text-xs text-on-surface-variant line-clamp-3 leading-relaxed">{q.details}</p>
                <div class="pt-stitch border-t border-outline-variant/20 flex justify-between items-center text-xs">
                  <span class="font-mono">Fabric: {q.fabricType}</span>
                  <span class="font-bold text-primary">Est. ${q.estimatedPrice?.toFixed(2) || 'Quote TBD'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>

      {/* Add Product Modal */}
      {showAddProductModal && (
        <div class="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-fold">
          <div class="bg-surface-container-lowest rounded-xl max-w-md w-full p-layer shadow-2xl border border-outline-variant/30">
            <h3 class="font-headline-sm text-headline-sm text-primary mb-fold">Add Product to Inventory</h3>

            <form onSubmit={handleCreateProduct} class="space-y-weave">
              <div>
                <label class="block text-xs font-label-sm text-on-surface-variant mb-1">Product Title</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Royal Percale Set"
                  value={newProduct.name}
                  onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                  class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm"
                />
              </div>

              <div class="grid grid-cols-2 gap-weave">
                <div>
                  <label class="block text-xs font-label-sm text-on-surface-variant mb-1">Category</label>
                  <select 
                    value={newProduct.category}
                    onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                    class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm"
                  >
                    <option>Bedsheets</option>
                    <option>Curtains</option>
                    <option>Rugs</option>
                    <option>Cushions</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-label-sm text-on-surface-variant mb-1">Price ($)</label>
                  <input 
                    type="number" 
                    required
                    value={newProduct.price}
                    onChange={e => setNewProduct({...newProduct, price: parseFloat(e.target.value)})}
                    class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-label-sm text-on-surface-variant mb-1">Fabric Type</label>
                <input 
                  type="text" 
                  required
                  value={newProduct.fabric}
                  onChange={e => setNewProduct({...newProduct, fabric: e.target.value})}
                  class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label class="block text-xs font-label-sm text-on-surface-variant mb-1">Image URL</label>
                <input 
                  type="text" 
                  required
                  value={newProduct.image}
                  onChange={e => setNewProduct({...newProduct, image: e.target.value})}
                  class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm font-mono text-xs"
                />
              </div>

              <div class="flex gap-weave pt-fold">
                <button 
                  type="button" 
                  onClick={() => setShowAddProductModal(false)}
                  class="flex-1 border border-outline-variant py-2.5 rounded font-label-sm text-xs"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  class="flex-1 bg-primary text-white py-2.5 rounded font-label-sm text-xs"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
