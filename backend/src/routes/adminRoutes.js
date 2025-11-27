const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auditController = require('../controllers/auditController');
const { keycloak, checkRole } = require('../middleware/auth');

// All routes here are protected and require 'admin' role
router.use(keycloak.protect());
router.use(checkRole(['admin']));

// User Management
router.post('/users', userController.createUser);
router.get('/users', userController.getUsers);
router.get('/users/:id', userController.getUser);
router.put('/users/:id', userController.updateUser);
router.delete('/users/:id', userController.deprovisionUser);

// Audit Logs
router.get('/audit-logs', auditController.getLogs);

router.get('/secure-data', (req, res) => {
  res.json({ message: 'This is secure admin data.' });
});

module.exports = router;
