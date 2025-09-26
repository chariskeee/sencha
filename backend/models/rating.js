var mongoose = require('./db');

var RatingSchema = new mongoose.Schema(
  {
    value: { type: Number, min: 1, max: 5, required: true },
    reviewer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    comment: { type: String },
  },
  {
    versionKey: false,
    timestamps: true
  }
);

var Rating = mongoose.model('Rating', RatingSchema, 'ratings');

module.exports = Rating;
