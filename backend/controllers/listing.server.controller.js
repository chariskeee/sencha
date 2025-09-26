const Listing = require('../models/listing');
const User = require('../models/user');
const Category = require('../models/category');

exports.create = async (req, res) => {
  try {
    const { title, description, user, category } = req.body;
    if (!title || !description || !user || !category) {
      return res.status(400).json({ message: 'title, description, user, and category are required' });
    }

    // Validate user exists
    const userDoc = await User.findById(user);
    if (!userDoc) {
      return res.status(400).json({ message: 'Invalid user id' });
    }

    // Validate category exists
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
