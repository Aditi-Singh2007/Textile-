import express from 'express';
import Quote from '../models/Quote.js';
import { initialQuotes } from '../seedData.js';

const router = express.Router();
let memoryQuotes = [...initialQuotes];

// GET /api/quotes
router.get('/', async (req, res) => {
  try {
    let quotes;
    try {
      quotes = await Quote.find().sort({ createdAt: -1 });
      if (!quotes || quotes.length === 0) {
        quotes = memoryQuotes;
      }
    } catch {
      quotes = memoryQuotes;
    }
    res.json({ success: true, count: quotes.length, data: quotes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/quotes
router.post('/', async (req, res) => {
  try {
    const quoteData = req.body;
    let savedQuote;
    try {
      const quote = new Quote(quoteData);
      savedQuote = await quote.save();
    } catch {
      savedQuote = { _id: 'q_' + Date.now(), ...quoteData, status: 'New Request', createdAt: new Date() };
      memoryQuotes.unshift(savedQuote);
    }
    res.status(201).json({ success: true, message: 'Quote request submitted successfully', data: savedQuote });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// PUT /api/quotes/:id
router.put('/:id', async (req, res) => {
  try {
    const { status, estimatedPrice } = req.body;
    let updatedQuote;
    try {
      updatedQuote = await Quote.findByIdAndUpdate(req.params.id, { status, estimatedPrice }, { new: true });
    } catch {
      const q = memoryQuotes.find(item => item._id === req.params.id);
      if (q) {
        if (status) q.status = status;
        if (estimatedPrice !== undefined) q.estimatedPrice = estimatedPrice;
        updatedQuote = q;
      }
    }
    if (!updatedQuote) return res.status(404).json({ success: false, message: 'Quote not found' });
    res.json({ success: true, message: 'Quote updated', data: updatedQuote });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
