const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { keycloak, checkRole } = require('../middleware/auth');

// Public routes (if any)
router.get('/login', authController.login);

// Protected routes
// keycloak.protect() ensures the user is logged in
router.get('/profile', keycloak.protect(), authController.getProfile);

module.exports = router;
