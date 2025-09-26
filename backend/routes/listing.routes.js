const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/listing.server.controller');

router.get('/', ctrl.list);
router.get('/by-category/:name', ctrl.listByCategoryName);
router.post('/', ctrl.create);
router.post('/seed', ctrl.seed);
router.get('/:id', ctrl.get);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;
