const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/listing.server.controller');

router.get('/', ctrl.list);
router.post('/', ctrl.create);
router.get('/:id', ctrl.get);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);
router.post('/query', ctrl.search);

module.exports = router;
