const express = require('express');
const router = express.Router();
const {
  createState,
  getState,
  updateState,
  deleteState,
} = require('../controllers/stateController');

router.route('/').post(createState);
router.route('/:id').get(getState).patch(updateState).delete(deleteState);

module.exports = router;
