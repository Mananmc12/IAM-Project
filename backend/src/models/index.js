const sequelize = require('../config/database');
const User = require('./User');
const AuditLog = require('./AuditLog');
const Course = require('./Course');
const Assignment = require('./Assignment');

// Associations
User.hasMany(AuditLog, { foreignKey: 'user_id' });
AuditLog.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(Course, { foreignKey: 'faculty_id', as: 'taughtCourses' });
Course.belongsTo(User, { foreignKey: 'faculty_id', as: 'faculty' });

Course.hasMany(Assignment, { foreignKey: 'course_id' });
Assignment.belongsTo(Course, { foreignKey: 'course_id' });

const syncDatabase = async () => {
  try {
    console.log('Starting database sync...');
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
    
    console.log('Syncing database schema with force: true...');
    await sequelize.sync({ force: true });
    console.log('Database synchronized successfully!');
    console.log('Tables created: Users, AuditLogs, Courses, Assignments');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    throw error; // Re-throw to prevent server from starting
  }
};

module.exports = {
  sequelize,
  User,
  AuditLog,
  Course,
  Assignment,
  syncDatabase,
};
