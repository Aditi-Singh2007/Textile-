import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  productId: String,
  name: String,
  price: Number,
  quantity: { type: Number, default: 1 },
  isCustom: { type: Boolean, default: false },
  customSpecs: {
    width: Number,
    length: Number,
    drop: Number,
    fabric: String,
    color: String,
    monogram: String,
    threadCount: String
  }
});

const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, default: '' },
  address: { type: String, default: '' },
  items: [orderItemSchema],
  totalAmount: { type: Number, required: true },
  orderType: { type: String, enum: ['Standard', 'Custom'], default: 'Standard' },
  status: { 
    type: String, 
    enum: ['Pending', 'Production', 'Quality Check', 'Shipped', 'Delivered', 'Review Req.'], 
    default: 'Pending' 
  },
  createdAt: { type: Date, default: Date.now }
});

const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);
export default Order;
