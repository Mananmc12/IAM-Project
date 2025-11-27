const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { keycloak, checkRole } = require('../middleware/auth');

// Protect all routes
router.use(keycloak.protect());
router.use(checkRole(['student', 'faculty', 'admin']));

router.get('/courses', studentController.getEnrolledCourses);
router.get('/assignments', studentController.getAssignments);
router.post('/assignments/:id/submit', studentController.submitAssignment);

module.exports = router;
