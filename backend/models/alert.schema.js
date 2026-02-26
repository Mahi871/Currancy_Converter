// Price Alert Model Schema (MongoDB)
// Use this when integrating MongoDB

const alertSchema = {
  id: {
    type: 'string',
    required: true,
  },
  userId: {
    type: 'string',
    required: true,
    index: true,
  },
  cryptoId: {
    type: 'string',
    required: true,
  },
  name: {
    type: 'string',
    required: true,
  },
  symbol: {
    type: 'string',
    required: true,
  },
  type: {
    type: 'string',
    enum: ['above', 'below', 'change'],
    required: true,
  },
  targetPrice: {
    type: 'number',
    default: null,
  },
  changePercent: {
    type: 'number',
    default: null,
  },
  isActive: {
    type: 'boolean',
    default: true,
  },
  createdAt: {
    type: 'date',
    default: () => new Date(),
  },
  triggeredAt: {
    type: 'date',
    default: null,
  },
}

// Sample Mongoose Implementation
/*
const mongoose = require('mongoose')

const alertSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true,
  },
  cryptoId: {
    type: String,
    required: true,
  },
  name: String,
  symbol: String,
  type: {
    type: String,
    enum: ['above', 'below', 'change'],
    required: true,
  },
  targetPrice: Number,
  changePercent: Number,
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  triggeredAt: Date,
})

module.exports = mongoose.model('Alert', alertSchema)
*/

module.exports = alertSchema
