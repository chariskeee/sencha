/**
 * 
 */
var mongoose = require ('./db');

var UserSchema = new mongoose.Schema (
  {
    // _id: mongoose.Schema.Types.ObjectId,
    firstname: String,
    lastname: String,
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      validate: {
        validator: function (value) {
          // Password must include uppercase, lowercase, number, and special character
          return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test (
            value
          );
        },
        message: 'Password must include uppercase, lowercase, number, and symbol.',
      },
    },
    createdAt: Date,
  },
  {
    versionKey: false,
    timestamps: true,
  }
);

var User = mongoose.model ('User', UserSchema, 'user');

module.exports = User;
