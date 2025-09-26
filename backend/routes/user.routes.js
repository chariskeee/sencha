const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/user.server.controller');

router.get('/', ctrl.list);
router.get('/:id', ctrl.get);

module.exports = router;
