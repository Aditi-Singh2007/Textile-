import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true }, // Bedsheets, Curtains, Rugs, Cushions
  fabric: { type: String, required: true }, // Egyptian Cotton, Belgian Linen, Cotton Velvet, Silk
  price: { type: Number, required: true },
  threadCount: { type: String, default: '' },
  rating: { type: Number, default: 4.8 },
  reviewsCount: { type: Number, default: 24 },
  image: { type: String, required: true },
  description: { type: String, default: '' },
  swatches: [{ hex: String, name: String }],
  inStock: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);
export default Product;
