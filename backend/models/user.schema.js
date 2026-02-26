// User Model Schema (MongoDB)
// Use this when integrating MongoDB

const userSchema = {
  id: {
    type: 'string',
    required: true,
    unique: true,
    index: true,
  },
  email: {
    type: 'string',
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: 'string',
    required: true,
    minlength: 6,
  },
  createdAt: {
    type: 'date',
    default: () => new Date(),
  },
  updatedAt: {
    type: 'date',
    default: () => new Date(),
  },
  lastLogin: {
    type: 'date',
    default: null,
  },
  isActive: {
    type: 'boolean',
    default: true,
  },
}

// Sample Mongoose Implementation
/*
const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
})

module.exports = mongoose.model('User', userSchema)
*/

module.exports = userSchema
