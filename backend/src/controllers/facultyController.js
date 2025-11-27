const { Course, Assignment, User } = require('../models');

exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.findAll({
      where: { faculty_id: req.user.id },
      include: [{ model: Assignment }]
    });
    res.json(courses);
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
};

exports.createCourse = async (req, res) => {
  try {
    const { name, code, description } = req.body;
    const course = await Course.create({
      name,
      code,
      description,
      faculty_id: req.user.id
    });
    res.status(201).json(course);
  } catch (error) {
    console.error('Error creating course:', error);
    res.status(500).json({ error: 'Failed to create course' });
  }
};

exports.createAssignment = async (req, res) => {
  try {
    const { title, description, due_date, course_id } = req.body;
    
    // Verify course belongs to faculty
    const course = await Course.findOne({
      where: { id: course_id, faculty_id: req.user.id }
    });
    
    if (!course) {
      return res.status(403).json({ error: 'Not authorized to add assignment to this course' });
    }

    const assignment = await Assignment.create({
      title,
      description,
      due_date,
      course_id
    });
    
    res.status(201).json(assignment);
  } catch (error) {
    console.error('Error creating assignment:', error);
    res.status(500).json({ error: 'Failed to create assignment' });
  }
};

exports.getStudents = async (req, res) => {
  try {
    // In a real app, this would query enrollments. 
    // For now, we'll just return all students since we don't have an Enrollment model yet.
    const students = await User.findAll({ where: { role: 'student' } });
    res.json(students);
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ error: 'Failed to fetch students' });
  }
};
