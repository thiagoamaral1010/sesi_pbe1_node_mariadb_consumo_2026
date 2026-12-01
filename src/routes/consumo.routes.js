const express = require('express');
const router = express.Router();
const ConsumoController = require('../controllers/consumo.controller');

router.get('/', ConsumoController.getAll);
router.get('/:id', ConsumoController.getById);
router.post('/', ConsumoController.create);
router.put('/:id', ConsumoController.update);
router.delete('/:id', ConsumoController.delete);

module.exports = router;
