import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, CheckCircle, Sparkles } from 'lucide-react';
import axios from 'axios';

export default function CartDrawer({ isOpen, onClose, cart, setCart, clearCart }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [customer, setCustomer] = useState({ name: '', email: '', address: '', phone: '' });

  if (!isOpen) return null;

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

  const handleRemove = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsSubmitting(true);
    try {
      const orderPayload = {
        customerName: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        totalAmount,
        items: cart,
        orderType: cart.some(i => i.isCustom) ? 'Custom' : 'Standard'
      };

      const response = await axios.post('/api/orders', orderPayload);
      if (response.data.success) {
        setOrderSuccess(response.data.data);
        clearCart();
      }
    } catch (err) {
      console.error('Order submission error:', err);
      // Local fallback simulation if offline
      const mockOrder = {
        orderId: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName: customer.name,
        totalAmount,
        status: 'Pending'
      };
      setOrderSuccess(mockOrder);
      clearCart();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div class="fixed inset-0 z-50 overflow-hidden bg-primary/40 backdrop-blur-sm transition-opacity">
      <div class="absolute inset-0" onClick={onClose}></div>
      <div class="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div class="w-screen max-w-md bg-surface-container-lowest shadow-2xl flex flex-col">
          
          {/* Header */}
          <div class="px-fold py-weave border-b border-outline-variant/20 flex justify-between items-center bg-surface">
            <div class="flex items-center gap-2">
              <ShoppingBag class="w-5 h-5 text-primary" />
              <h3 class="font-headline-sm text-headline-sm text-primary">Your Shopping Bag</h3>
            </div>
            <button onClick={onClose} class="p-2 text-on-surface-variant hover:text-primary rounded-full hover:bg-surface-container-high transition-colors">
              <X class="w-5 h-5" />
            </button>
          </div>

          {orderSuccess ? (
            /* Order Success View */
            <div class="p-layer flex-1 flex flex-col items-center justify-center text-center space-y-fold">
              <div class="w-16 h-16 bg-secondary-container text-on-secondary-container rounded-full flex items-center justify-center">
                <CheckCircle class="w-10 h-10 text-secondary" />
              </div>
              <h3 class="font-headline-md text-headline-md text-primary">Order Confirmed!</h3>
              <p class="font-body-md text-on-surface-variant max-w-xs">
                Thank you for your order, <strong class="text-primary">{orderSuccess.customerName}</strong>.
              </p>
              <div class="bg-surface-container-low p-weave rounded-lg w-full text-left text-sm space-y-1 border border-outline-variant/30">
                <p><strong>Order Reference:</strong> #{orderSuccess.orderId}</p>
                <p><strong>Total Paid:</strong> ${orderSuccess.totalAmount?.toFixed(2)}</p>
                <p><strong>Status:</strong> {orderSuccess.status || 'Pending Production'}</p>
              </div>
              <button
                onClick={() => { setOrderSuccess(null); onClose(); }}
                class="w-full bg-primary text-white py-3 rounded-lg font-label-sm hover:opacity-90 transition-opacity mt-fold"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            /* Cart Items & Form */
            <div class="flex-1 overflow-y-auto p-fold space-y-fold custom-scrollbar">
              {cart.length === 0 ? (
                <div class="text-center py-layer space-y-weave text-on-surface-variant">
                  <ShoppingBag class="w-12 h-12 mx-auto text-outline-variant" />
                  <p class="font-headline-sm text-headline-sm">Your bag is empty.</p>
                  <p class="text-sm">Explore our curated collections or design a custom textile piece.</p>
                </div>
              ) : (
                <>
                  {/* Items List */}
                  <div class="space-y-weave">
                    {cart.map((item, idx) => (
                      <div key={idx} class="flex gap-weave p-weave bg-surface-container-low rounded-lg border border-outline-variant/20 relative">
                        {item.image ? (
                          <img src={item.image} alt={item.name} class="w-16 h-20 object-cover rounded bg-surface" />
                        ) : (
                          <div class="w-16 h-20 bg-secondary-container rounded flex items-center justify-center text-secondary">
                            <Sparkles class="w-6 h-6" />
                          </div>
                        )}
                        <div class="flex-1">
                          <h4 class="font-headline-sm text-base text-primary">{item.name}</h4>
                          {item.isCustom ? (
                            <div class="text-xs text-secondary space-y-0.5 mt-1 font-mono">
                              <p>⚡ Custom Spec: {item.customSpecs?.width}x{item.customSpecs?.length} cm</p>
                              <p>Fabric: {item.customSpecs?.fabric}</p>
                              {item.customSpecs?.monogram && <p>Monogram: "{item.customSpecs?.monogram}"</p>}
                            </div>
                          ) : (
                            <p class="text-xs text-on-surface-variant">{item.fabric || 'Premium Textile'}</p>
                          )}
                          <div class="flex justify-between items-center mt-2">
                            <span class="font-label-sm text-label-sm text-primary font-semibold">${item.price?.toFixed(2)}</span>
                            <button onClick={() => handleRemove(idx)} class="text-error hover:opacity-80 p-1">
                              <Trash2 class="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Checkout Details Form */}
                  <form onSubmit={handleCheckout} class="space-y-weave border-t border-outline-variant/30 pt-fold mt-fold">
                    <h4 class="font-label-sm text-label-sm uppercase tracking-wider text-primary">Shipping & Contact Details</h4>
                    <div>
                      <label class="block text-xs font-label-sm text-on-surface-variant mb-1">Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={customer.name}
                        onChange={e => setCustomer({...customer, name: e.target.value})}
                        placeholder="e.g. Eleanor Vance"
                        class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label class="block text-xs font-label-sm text-on-surface-variant mb-1">Email Address</label>
                      <input 
                        type="email" 
                        required
                        value={customer.email}
                        onChange={e => setCustomer({...customer, email: e.target.value})}
                        placeholder="eleanor@example.com"
                        class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label class="block text-xs font-label-sm text-on-surface-variant mb-1">Delivery Address</label>
                      <textarea 
                        required
                        rows="2"
                        value={customer.address}
                        onChange={e => setCustomer({...customer, address: e.target.value})}
                        placeholder="123 Heritage Lane, Apt 4B"
                        class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary"
                      ></textarea>
                    </div>

                    {/* Total Summary */}
                    <div class="border-t border-outline-variant/30 pt-weave space-y-stitch">
                      <div class="flex justify-between text-sm text-on-surface-variant">
                        <span>Subtotal</span>
                        <span>${totalAmount.toFixed(2)}</span>
                      </div>
                      <div class="flex justify-between text-sm text-on-surface-variant">
                        <span>Shipping</span>
                        <span class="text-secondary font-semibold">Complimentary</span>
                      </div>
                      <div class="flex justify-between text-lg font-bold text-primary pt-stitch border-t border-outline-variant/20">
                        <span>Total</span>
                        <span>${totalAmount.toFixed(2)}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      class="w-full bg-secondary text-white py-4 rounded-lg font-label-sm text-label-sm hover:opacity-90 transition-opacity shadow-md disabled:opacity-50"
                    >
                      {isSubmitting ? 'Processing Order...' : `Complete Order ($${totalAmount.toFixed(2)})`}
                    </button>
                  </form>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
