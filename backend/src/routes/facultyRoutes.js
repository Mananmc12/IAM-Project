const express = require('express');
const router = express.Router();
const facultyController = require('../controllers/facultyController');
const { keycloak, checkRole } = require('../middleware/auth');

// Protect all routes
router.use(keycloak.protect());
router.use(checkRole(['faculty', 'admin']));

router.get('/courses', facultyController.getCourses);
router.post('/courses', facultyController.createCourse);
router.post('/assignments', facultyController.createAssignment);
router.get('/students', facultyController.getStudents);

module.exports = router;
