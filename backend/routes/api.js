const express = require('express');
const router = express.Router();
const { runQuery } = require('../controllers/queryController');
const { getSqlHint } = require('../controllers/hintController');
const Assignment = require('../models/Assignment');
const path = require('path');
const sampleData = require(path.join(__dirname, '..', 'data', 'sampleData'));


router.get('/assignments', async (req, res) => {
  try {
    const assignments = await Assignment.find();
    if (assignments && assignments.length > 0) return res.json(assignments);

    
    const fallback = sampleData.map((a, i) => ({ ...a, _id: `seed-${i}` }));
    return res.json(fallback);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.post('/execute-query', runQuery);


router.post('/get-hint', getSqlHint);

module.exports = router;