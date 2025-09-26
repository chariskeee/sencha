var mongoose = require ('mongoose');
require ('dotenv').config ();

const uri = process.env.MONGODB_URI;

mongoose
  .connect (uri)
  .then (() => console.log (`MongoDB connected: ${uri}}`))
  .catch (err => console.error ('MongoDB connection error:', err));

module.exports = mongoose;
