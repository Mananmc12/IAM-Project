const { Course, Assignment } = require('../models');

exports.getEnrolledCourses = async (req, res) => {
  try {
    // For now, return all courses as "enrolled" since we don't have enrollment logic
    const courses = await Course.findAll({
      include: [{ model: Assignment }]
    });
    res.json(courses);
  } catch (error) {
    console.error('Error fetching enrolled courses:', error);
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
};

exports.getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.findAll({
      include: [{ model: Course }]
    });
    res.json(assignments);
  } catch (error) {
    console.error('Error fetching assignments:', error);
    res.status(500).json({ error: 'Failed to fetch assignments' });
  }
};

exports.submitAssignment = async (req, res) => {
  try {
    const { assignment_id, content } = req.body;
    // Mock submission logic
    res.json({ message: 'Assignment submitted successfully' });
  } catch (error) {
    console.error('Error submitting assignment:', error);
    res.status(500).json({ error: 'Failed to submit assignment' });
  }
};
