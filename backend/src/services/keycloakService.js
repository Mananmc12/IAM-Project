const axios = require('axios');

const KEYCLOAK_URL = process.env.KEYCLOAK_AUTH_SERVER_URL || process.env.KEYCLOAK_URL || 'http://keycloak:8080';
const REALM_NAME = process.env.KEYCLOAK_REALM || 'MyRealm';
const ADMIN_USER = process.env.KEYCLOAK_ADMIN || 'admin';
const ADMIN_PASSWORD = process.env.KEYCLOAK_ADMIN_PASSWORD || 'admin';

let adminToken = null;

const getAdminToken = async () => {
  // In production, handle token expiration and refresh
  try {
    const response = await axios.post(
      `${KEYCLOAK_URL}/realms/master/protocol/openid-connect/token`,
      new URLSearchParams({
        client_id: 'admin-cli',
        username: ADMIN_USER,
        password: ADMIN_PASSWORD,
        grant_type: 'password',
      }),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    );
    adminToken = response.data.access_token;
    return adminToken;
  } catch (error) {
    console.error('Error getting admin token:', error.message);
    throw error;
  }
};

const createUser = async (userData) => {
  const token = await getAdminToken();
  try {
    const response = await axios.post(
      `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/users`,
      {
        username: userData.username,
        email: userData.email,
        enabled: true,
        credentials: [{ type: 'password', value: 'password123', temporary: true }], // Default password
        emailVerified: true,
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    
    // Get the created user's ID
    // Keycloak returns 201 Created with Location header, or we search by username
    const user = await getUserByUsername(userData.username);
    return user.id;
  } catch (error) {
    console.error('Error creating user in Keycloak:', error.response?.data || error.message);
    throw error;
  }
};

const getUserByUsername = async (username) => {
  const token = await getAdminToken();
  const response = await axios.get(
    `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/users?username=${username}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data[0];
};

const disableUser = async (keycloakId) => {
  const token = await getAdminToken();
  try {
    await axios.put(
      `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/users/${keycloakId}`,
      { enabled: false },
      { headers: { Authorization: `Bearer ${token}` } }
    );
  } catch (error) {
    console.error('Error disabling user in Keycloak:', error.response?.data || error.message);
    throw error;
  }
};

const assignRole = async (keycloakId, roleName) => {
    const token = await getAdminToken();
    // Get role ID first
    const roleRes = await axios.get(`${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/roles/${roleName}`, 
        { headers: { Authorization: `Bearer ${token}` } });
    const role = roleRes.data;

    await axios.post(
        `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/users/${keycloakId}/role-mappings/realm`,
        [role],
        { headers: { Authorization: `Bearer ${token}` } }
    );
};

module.exports = {
  createUser,
  disableUser,
  assignRole
};
