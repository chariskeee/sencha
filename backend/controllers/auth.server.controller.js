const bcrypt = require ('bcrypt');
const jwt = require ('jsonwebtoken');
const UserListing = require ('../models/user');
require ('dotenv').config ();
const SECRET_KEY = process.env.JWT_SECRET;
const User = require ('../models/user');

exports.login = async (req, res) => {
  const {email, password} = req.body;
  const user = await User.findOne ({email});
  if (!user)
    return res.status (401).json ({message: 'Invalid email or password'});
  
  const isMatch = await bcrypt.compare (password, user.password);
  if (!isMatch)
    return res.status (401).json ({message: 'Invalid email or password'});

  const token = jwt.sign (
    {_id: user._id, id: user._id, email: user.email, role: 'user'},
    SECRET_KEY,
    {expiresIn: '15m'}
  );
  res.json ({
    message: 'Login successful',
    token,
    user: {
      _id: user._id ? user._id.toString () : undefined,
      id: user._id ? user._id.toString () : undefined,
      firstname: user.firstname,
      lastname: user.lastname,
      email: user.email,
    },
  });
};

exports.signup = async (req, res) => {
  try {
    const { firstname, lastname, email, password } = req.body;

    if (!firstname || !lastname || !email || !password) {
      return res.status(400).json({ message: 'firstname, lastname, email, and password are required' });
    }

    const passwordOk = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(password);
    if (!passwordOk) {
      return res.status(400).json({ message: 'Password must include uppercase, lowercase, number, and symbol.' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Email is already registered' });
    }

    const saltRounds = 10;
    const hashed = await bcrypt.hash(password, saltRounds);

    const created = await User.create({ firstname, lastname, email, password: hashed });

    const token = jwt.sign(
      { _id: created._id, id: created._id, email: created.email, role: 'user' },
      SECRET_KEY,
      { expiresIn: '15m' }
    );

    return res.status(201).json({
      message: 'Signup successful',
      token,
      user: {
        _id: created._id ? created._id.toString() : undefined,
        id: created._id ? created._id.toString() : undefined,
        firstname: created.firstname,
        lastname: created.lastname,
        email: created.email,
      }
    });
  } catch (err) {
    console.error('signup error', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

