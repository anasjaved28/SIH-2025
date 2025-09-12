const mongoose = require('mongoose');

const IssueSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, 'Please provide a title'], 
    trim: true 
  },
  description: { 
    type: String, 
    required: [true, 'Please provide a description'] 
  },
  // --- FIX: Added the new category field ---
  category: {
    type: String,
    required: [true, 'Please select a category for the issue'],
    enum: ['pothole', 'streetlight', 'trash', 'water-logging', 'other']
  },
  // --- END FIX ---
  location: {
    type: { 
      type: String, 
      enum: ['Point'], 
      required: true 
    },
    coordinates: { 
      type: [Number], 
      required: true 
    },
  },
  photo: {
    url: String,
    public_id: String,
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'resolved'],
    default: 'pending',
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
}, { 
  // Recommendation: Use timestamps for automatic createdAt/updatedAt
  timestamps: true 
});

// Create a geospatial index for location-based queries
IssueSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Issue', IssueSchema);