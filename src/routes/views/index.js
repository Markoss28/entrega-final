const express = require('express');
const router = express.Router();

// GET / - Página principal
router.get('/', (req, res) => {
  res.render('index', {
    title: 'Inicio'
  });
});

module.exports = router;
