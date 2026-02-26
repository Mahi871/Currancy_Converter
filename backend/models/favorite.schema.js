// Favorite Cryptocurrency Model Schema (MongoDB)
// Use this when integrating MongoDB

const favoriteSchema = {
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
  addedAt: {
    type: 'date',
    default: () => new Date(),
  },
}

// Sample Mongoose Implementation
/*
const mongoose = require('mongoose')

const favoriteSchema = new mongoose.Schema({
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
  addedAt: {
    type: Date,
    default: Date.now,
  },
})

favoriteSchema.index({ userId: 1, cryptoId: 1 }, { unique: true })

module.exports = mongoose.model('Favorite', favoriteSchema)
*/

module.exports = favoriteSchema
