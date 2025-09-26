const express = require ('express');
const router = express.Router ();
const authCtrl = require ('../controllers/auth.server.controller');
const authenticate = require ('../utils/auth.middleware');

// POST /api/auth/login
router.post ('/login', authCtrl.login);

// POST /api/auth/signup
router.post('/signup', authCtrl.signup);

module.exports = router;
