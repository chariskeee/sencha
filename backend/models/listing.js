var mongoose = require('./db');

var ListingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true }
  },
  {
    versionKey: false,
    timestamps: true
  }
);

var Listing = mongoose.model('Listing', ListingSchema, 'listings');

module.exports = Listing;
