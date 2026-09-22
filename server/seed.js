import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import Product from './models/Product.js';
import Order from './models/Order.js';
import Quote from './models/Quote.js';
import { initialProducts, initialOrders, initialQuotes } from './seedData.js';

dotenv.config();

const seedDatabase = async () => {
  console.log('[Seed] Connecting to MongoDB...');
  const connected = await connectDB();
  if (!connected) {
    console.error('[Seed Error] Could not connect to MongoDB. Make sure your MongoDB service or URI is active.');
    process.exit(1);
  }

  try {
    await Product.deleteMany({});
    await Order.deleteMany({});
    await Quote.deleteMany({});

    await Product.insertMany(initialProducts.map(({ _id, ...rest }) => rest));
    await Order.insertMany(initialOrders.map(({ _id, ...rest }) => rest));
    await Quote.insertMany(initialQuotes.map(({ _id, ...rest }) => rest));

    console.log('✅ [Seed Success] Database populated with initial products, orders, and quotes!');
    process.exit(0);
  } catch (error) {
    console.error('❌ [Seed Error]:', error);
    process.exit(1);
  }
};

seedDatabase();
