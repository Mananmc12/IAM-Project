const { User, AuditLog } = require('../models');

exports.login = (req, res) => {
  // In a real SSO flow, the frontend redirects to Keycloak.
  // This endpoint might just be a helper or redirect.
  res.json({ message: 'Please login via Keycloak on the frontend.' });
};

exports.logout = (req, res) => {
  // Frontend handles logout by redirecting to Keycloak logout endpoint
  res.json({ message: 'Logged out successfully.' });
};

exports.getProfile = async (req, res) => {
  try {
    const keycloakId = req.user.keycloak_id || req.user.id;
    const userRoles = req.user.roles || [];
    
    // Find or Create User (JIT Provisioning)
    let user = await User.findOne({ where: { keycloak_id: keycloakId } });
    
    if (!user) {
      // Determine primary role (highest priority)
      let primaryRole = 'student'; // default
      if (userRoles.includes('admin')) {
        primaryRole = 'admin';
      } else if (userRoles.includes('faculty')) {
        primaryRole = 'faculty';
      } else if (userRoles.includes('student')) {
        primaryRole = 'student';
      }
      
      user = await User.create({
        keycloak_id: keycloakId,
        name: req.user.username || req.user.email?.split('@')[0] || 'User',
        email: req.user.email || `${keycloakId}@example.com`,
        role: primaryRole,
        status: 'active'
      });
      
      // Log creation
      await AuditLog.create({
        user_id: user.id,
        action: 'USER_CREATED_JIT',
        ip_address: req.ip,
        details: { 
          method: 'SSO',
          keycloak_id: keycloakId,
          role: primaryRole
        }
      });
      
      console.log(`JIT Provisioned user: ${user.name} (${user.email}) with role ${primaryRole}`);
    }

    res.json(user);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Internal Server Error', message: error.message });
  }
};
