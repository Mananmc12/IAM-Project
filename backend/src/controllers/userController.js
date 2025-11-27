const { User, AuditLog } = require('../models');
const keycloakService = require('../services/keycloakService');

exports.createUser = async (req, res) => {
  try {
    const { username, email, role } = req.body;

    // Validation
    if (!username || !email || !role) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        message: 'Username, email, and role are required'
      });
    }

    if (!['admin', 'faculty', 'student'].includes(role)) {
      return res.status(400).json({ 
        error: 'Invalid role',
        message: 'Role must be admin, faculty, or student'
      });
    }

    // Check if user already exists in local DB
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ 
        error: 'User already exists',
        message: `User with email ${email} already exists`
      });
    }

    // 1. Create in Keycloak
    const keycloakId = await keycloakService.createUser({ username, email });
    await keycloakService.assignRole(keycloakId, role);

    // 2. Create in Local DB
    const user = await User.create({
      keycloak_id: keycloakId,
      name: username,
      email,
      role,
      status: 'active'
    });

    // 3. Log
    await AuditLog.create({
      user_id: req.user.id, // Admin ID
      action: 'USER_PROVISIONED',
      ip_address: req.ip,
      details: { target_user: username, target_email: email, role }
    });

    console.log(`User provisioned: ${username} (${email}) with role ${role}`);
    res.status(201).json(user);
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ 
      error: 'Failed to create user',
      message: error.message || 'An error occurred while creating the user'
    });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.getUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { role, status } = req.body;
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    user.role = role || user.role;
    user.status = status || user.status;
    await user.save();

    // TODO: Update Keycloak role if changed

    await AuditLog.create({
      user_id: req.user.id,
      action: 'USER_UPDATED',
      ip_address: req.ip,
      details: { target_user: user.name, changes: req.body }
    });

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.deprovisionUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    // 1. Disable in Keycloak
    await keycloakService.disableUser(user.keycloak_id);

    // 2. Update Local DB
    user.status = 'inactive'; // or archived
    await user.save();

    // 3. Log
    await AuditLog.create({
      user_id: req.user.id,
      action: 'USER_DEPROVISIONED',
      ip_address: req.ip,
      details: { target_user: user.name, reason: req.body.reason }
    });

    res.json({ message: 'User deprovisioned successfully' });
  } catch (error) {
    console.error('Error deprovisioning user:', error);
    res.status(500).json({ error: 'Failed to deprovision user' });
  }
};
