var mongoose = require('./db');

var CategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true
    }
  },
  {
    versionKey: false,
    timestamps: true
  }
);

var Category = mongoose.model('Category', CategorySchema, 'categories');

async function ensureDefaultCategories() {
  const defaults = [
    { name: 'Item' },
    { name: 'Time' },
    { name: 'Hobby' },
    { name: 'Tutoring' }
  ];

  for (const cat of defaults) {
    await Category.updateOne({ name: cat.name }, { $setOnInsert: cat }, { upsert: true });
  }
}

module.exports = Category;
module.exports.ensureDefaultCategories = ensureDefaultCategories;
