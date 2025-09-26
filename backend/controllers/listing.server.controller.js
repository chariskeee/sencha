const Listing = require('../models/listing');
const User = require('../models/user');
const Category = require('../models/category');

exports.create = async (req, res) => {
  try {
    const { title, description, user, category } = req.body;
    if (!title || !description || !user || !category) {
      return res.status(400).json({ message: 'title, description, user, and category are required' });
    }

    const userDoc = await User.findById(user);
    if (!userDoc) {
      return res.status(400).json({ message: 'Invalid user id' });
    }

    const categoryDoc = await Category.findById(category);
    if (!categoryDoc) {
      return res.status(400).json({ message: 'Invalid category id' });
    }

    const doc = await Listing.create({ title, description, user, category });
    res.status(201).json(doc);
  } catch (e) {
    res.status(500).json({ message: 'Failed to create listing', error: e && e.message ? e.message : undefined });
  }
};

exports.list = async (req, res) => {
  try {
    const docs = await Listing.find({})
      .sort({ createdAt: -1 })
      .populate('user')
      .populate('category');
    res.json(docs);
  } catch (e) {
    res.status(500).json({ message: 'Failed to fetch listings' });
  }
};

exports.listByCategoryName = async (req, res) => {
  try {
    const { name } = req.params;
    if (!name) return res.status(400).json({ message: 'Category name is required' });

    const category = await Category.findOne({ name: new RegExp(`^${name}$`, 'i') });
    if (!category) return res.status(404).json({ message: 'Category not found' });

    const docs = await Listing.find({ category: category._id })
      .sort({ createdAt: -1 })
      .populate('user')
      .populate('category');
    res.json(docs);
  } catch (e) {
    res.status(500).json({ message: 'Failed to fetch listings by category' });
  }
};

exports.seed = async (req, res) => {
  try {
    const { user } = req.body;
    if (!user) return res.status(400).json({ message: 'user is required' });

    const userDoc = await User.findById(user);
    if (!userDoc) return res.status(400).json({ message: 'Invalid user id' });

    const names = ['Item', 'Time', 'Hobby', 'Tutoring'];
    const categories = await Category.find({ name: { $in: names } });

    const nameToCat = new Map(categories.map(c => [c.name.toLowerCase(), c]));

    const samples = [];
    for (const name of names) {
      const cat = nameToCat.get(name.toLowerCase());
      if (!cat) continue;
      samples.push({
        title: `${name} sample listing`,
        description: `Sample description for ${name} category`,
        user,
        category: cat._id
      });
    }

    if (samples.length === 0) return res.status(400).json({ message: 'No categories available to seed' });

    const created = await Listing.insertMany(samples);
    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ message: 'Failed to seed listings', error: e && e.message ? e.message : undefined });
  }
};

exports.get = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await Listing.findById(id).populate('user').populate('category');
    if (!doc) return res.status(404).json({ message: 'Listing not found' });
    res.json(doc);
  } catch (e) {
    res.status(500).json({ message: 'Failed to fetch listing' });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category } = req.body;

    if (category) {
      const categoryDoc = await Category.findById(category);
      if (!categoryDoc) {
        return res.status(400).json({ message: 'Invalid category id' });
      }
    }

    const doc = await Listing.findByIdAndUpdate(
      id,
      { $set: { title, description, category } },
      { new: true }
    ).populate('user').populate('category');
    if (!doc) return res.status(404).json({ message: 'Listing not found' });
    res.json(doc);
  } catch (e) {
    res.status(500).json({ message: 'Failed to update listing' });
  }
};

exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await Listing.findByIdAndDelete(id);
    if (!doc) return res.status(404).json({ message: 'Listing not found' });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ message: 'Failed to delete listing' });
  }
};
