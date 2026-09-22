import express from 'express';
import Order from '../models/Order.js';
import { initialOrders } from '../seedData.js';

const router = express.Router();
let memoryOrders = [...initialOrders];

// GET /api/orders
router.get('/', async (req, res) => {
  try {
    let orders;
    try {
      orders = await Order.find().sort({ createdAt: -1 });
      if (!orders || orders.length === 0) {
        orders = memoryOrders;
      }
    } catch {
      orders = memoryOrders;
    }
    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/orders
router.post('/', async (req, res) => {
  try {
    const { customerName, email, phone, address, items, totalAmount, orderType } = req.body;
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    
    const newOrderObj = {
      orderId,
      customerName,
      email,
      phone,
      address,
      items,
      totalAmount,
      orderType: orderType || (items.some(i => i.isCustom) ? 'Custom' : 'Standard'),
      status: 'Pending',
      createdAt: new Date()
    };

    let savedOrder;
    try {
      const order = new Order(newOrderObj);
      savedOrder = await order.save();
    } catch {
      savedOrder = { _id: 'ord_' + Date.now(), ...newOrderObj };
      memoryOrders.unshift(savedOrder);
    }

    res.status(201).json({ success: true, message: 'Order created successfully', data: savedOrder });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// PUT /api/orders/:id/status
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    let updatedOrder;
    try {
      updatedOrder = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    } catch {
      const order = memoryOrders.find(o => o._id === req.params.id || o.orderId === req.params.id);
      if (order) {
        order.status = status;
        updatedOrder = order;
      }
    }

    if (!updatedOrder) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.json({ success: true, message: 'Order status updated', data: updatedOrder });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
