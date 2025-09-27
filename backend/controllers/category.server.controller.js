const Category = require ('../models/category');

exports.seed = async (req, res) => {
  try {
    await ensureDefaultCategories();
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ message: 'Failed to seed categories' });
  }
};

exports.get = async (req, res) => {
  try {
    const categories = await Category.find({}).sort({ name: 1 });
    res.json(categories.map(c => ({ _id: c._id, name: c.name })));
  } catch (e) {
    res.status(500).json({ message: 'Failed to fetch categories' });
  }
};



