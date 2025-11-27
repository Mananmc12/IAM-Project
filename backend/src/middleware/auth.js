const jwt = require('jsonwebtoken');
const axios = require('axios');

const { User } = require('../models');

// Configuration
const KEYCLOAK_URL = process.env.KEYCLOAK_AUTH_SERVER_URL || "http://keycloak:8080";
const REALM = process.env.KEYCLOAK_REALM || "MyRealm";

// Cache for public key
let publicKey = null;

const getPublicKey = async () => {
  if (publicKey) return publicKey;
  
  const maxRetries = 5;
  const retryDelay = 2000; // 2 seconds

  for (let i = 0; i < maxRetries; i++) {
    try {
      console.log(`Fetching public key from: ${KEYCLOAK_URL}/realms/${REALM} (Attempt ${i + 1}/${maxRetries})`);
      const response = await axios.get(`${KEYCLOAK_URL}/realms/${REALM}`);
      if (response.data && response.data.public_key) {
        publicKey = `-----BEGIN PUBLIC KEY-----\n${response.data.public_key}\n-----END PUBLIC KEY-----`;
        console.log('Public key fetched successfully.');
        return publicKey;
      }
    } catch (error) {
      console.error(`Error fetching Keycloak public key (Attempt ${i + 1}):`, error.message);
      if (i < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, retryDelay));
      }
    }
  }
  
  console.error('Failed to fetch public key after multiple attempts.');
  return null;
};

// Middleware to verify token
const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    const key = await getPublicKey();

    if (!key) {
      console.error('Public key not available');
      return res.status(500).json({ error: 'Auth configuration error' });
    }

    // Verify token (ignore issuer check to handle Docker vs Localhost mismatch)
    jwt.verify(token, key, { algorithms: ['RS256'] }, async (err, decoded) => {
      if (err) {
        console.error('Token verification failed:', err.message);
        return res.status(403).json({ error: 'Invalid token' });
      }

      // Attach user info to req.user
      const realmRoles = decoded.realm_access ? decoded.realm_access.roles : [];
      const resourceRoles = decoded.resource_access && decoded.resource_access['my-client'] 
        ? decoded.resource_access['my-client'].roles 
        : [];
      
      const keycloakId = decoded.sub;
      
      // Fetch local user to get the correct database ID
      let localUser = null;
      try {
        localUser = await User.findOne({ where: { keycloak_id: keycloakId } });
      } catch (dbError) {
        console.error('Error fetching local user:', dbError);
      }

      req.user = {
        id: localUser ? localUser.id : keycloakId, // Use local ID if available, else Keycloak ID
        keycloak_id: keycloakId,
        username: decoded.preferred_username,
        email: decoded.email,
        roles: [...realmRoles, ...resourceRoles]
      };

      // Also attach to req.kauth for backward compatibility if needed
      req.kauth = { grant: { access_token: { content: decoded } } };

      next();
    });
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Middleware to check roles
const checkRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const userRoles = req.user.roles || [];
    
    console.log('User:', req.user.username);
    console.log('Roles found:', userRoles);
    console.log('Required roles:', roles);

    const hasRole = roles.some(role => userRoles.includes(role));

    if (!hasRole) {
      return res.status(403).json({ error: 'Access denied. Insufficient permissions.' });
    }

    next();
  };
};

// Mock keycloak object to keep existing routes working
const keycloak = {
  protect: () => verifyToken,
  middleware: () => verifyToken
};

module.exports = {
  keycloak,
  verifyToken,
  checkRole
};
