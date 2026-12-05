const express = require('express');
const mahasiswaController = require('../controllers/mahasiswaController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/', mahasiswaController.getAll);
router.get('/:id', mahasiswaController.getById);
router.post('/', mahasiswaController.create);
router.put('/:id', mahasiswaController.update);
router.delete('/:id', mahasiswaController.remove);

module.exports = router;
