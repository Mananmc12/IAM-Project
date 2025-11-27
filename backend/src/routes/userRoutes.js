const express = require('express');
const router = express.Router();
const { keycloak, checkRole } = require('../middleware/auth');

// Student Dashboard
router.get('/student/dashboard', keycloak.protect(), checkRole(['student', 'faculty', 'admin']), (req, res) => {
  res.json({ message: 'Welcome to Student Dashboard', user: req.user });
});

// Faculty Dashboard
router.get('/faculty/dashboard', keycloak.protect(), checkRole(['faculty', 'admin']), (req, res) => {
  res.json({ message: 'Welcome to Faculty Dashboard', user: req.user });
});

module.exports = router;
