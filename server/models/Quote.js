import mongoose from 'mongoose';

const quoteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  company: { type: String, default: '' },
  phone: { type: String, default: '' },
  fabricType: { type: String, default: 'Custom' },
  quantity: { type: Number, default: 1 },
  dimensions: { type: String, default: '' },
  details: { type: String, required: true },
  estimatedPrice: { type: Number, default: 0 },
  status: { 
    type: String, 
    enum: ['New Request', 'Under Review', 'Quote Sent', 'Approved', 'Declined'], 
    default: 'New Request' 
  },
  createdAt: { type: Date, default: Date.now }
});

const Quote = mongoose.models.Quote || mongoose.model('Quote', quoteSchema);
export default Quote;
