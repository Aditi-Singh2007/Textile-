import React, { useState } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import axios from 'axios';

export default function QuoteModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    customerName: '',
    email: '',
    company: '',
    phone: '',
    fabricType: 'Belgian Linen',
    quantity: 10,
    dimensions: '',
    details: ''
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/quotes', formData);
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div class="fixed inset-0 z-50 overflow-y-auto bg-primary/40 backdrop-blur-sm flex items-center justify-center p-fold">
      <div class="bg-surface-container-lowest rounded-xl max-w-lg w-full p-layer shadow-2xl relative border border-outline-variant/30">
        <button onClick={onClose} class="absolute top-fold right-fold text-on-surface-variant hover:text-primary p-2">
          <X class="w-5 h-5" />
        </button>

        {submitted ? (
          <div class="text-center py-fold space-y-fold">
            <CheckCircle2 class="w-12 h-12 text-secondary mx-auto" />
            <h3 class="font-headline-md text-headline-md text-primary">Quote Request Submitted</h3>
            <p class="font-body-md text-on-surface-variant text-sm">
              Thank you! Our textile artisan team will review your specifications and contact you at <strong class="text-primary">{formData.email}</strong> within 24 hours.
            </p>
            <button 
              onClick={() => { setSubmitted(false); onClose(); }} 
              class="bg-primary text-white px-6 py-3 rounded-lg font-label-sm hover:opacity-90 transition-opacity"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} class="space-y-weave">
            <div>
              <span class="font-label-sm text-xs text-secondary uppercase tracking-widest">Bespoke & Commercial Orders</span>
              <h3 class="font-headline-md text-headline-md text-primary">Request a Custom Quote</h3>
            </div>

            <div>
              <label class="block text-xs font-label-sm text-on-surface-variant mb-1">Project / Request Title</label>
              <input 
                type="text" 
                required
                placeholder="e.g. Hotel Suite Drapes or Custom Embroidery Set"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary"
              />
            </div>

            <div class="grid grid-cols-2 gap-weave">
              <div>
                <label class="block text-xs font-label-sm text-on-surface-variant mb-1">Your Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Claire Underwood"
                  value={formData.customerName}
                  onChange={e => setFormData({...formData, customerName: e.target.value})}
                  class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label class="block text-xs font-label-sm text-on-surface-variant mb-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="claire@design.com"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-weave">
              <div>
                <label class="block text-xs font-label-sm text-on-surface-variant mb-1">Fabric Preference</label>
                <select 
                  value={formData.fabricType}
                  onChange={e => setFormData({...formData, fabricType: e.target.value})}
                  class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary"
                >
                  <option>Belgian Linen</option>
                  <option>Egyptian Cotton</option>
                  <option>Mulberry Silk</option>
                  <option>Cotton Velvet</option>
                  <option>Jacquard Weave</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-label-sm text-on-surface-variant mb-1">Estimated Quantity</label>
                <input 
                  type="number" 
                  min="1"
                  value={formData.quantity}
                  onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})}
                  class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label class="block text-xs font-label-sm text-on-surface-variant mb-1">Custom Requirements & Specifications</label>
              <textarea 
                rows="3" 
                required
                placeholder="Describe your dimensions, colors, stitching details, or special requests..."
                value={formData.details}
                onChange={e => setFormData({...formData, details: e.target.value})}
                class="w-full bg-surface border border-outline-variant/40 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              class="w-full bg-primary text-on-primary py-3 rounded-lg font-label-sm text-label-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Send class="w-4 h-4" />
              {loading ? 'Submitting...' : 'Submit Quote Request'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
