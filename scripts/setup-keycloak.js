const axios = require('axios');

const KEYCLOAK_URL = process.env.KEYCLOAK_URL || 'http://localhost:8080';
const ADMIN_USER = process.env.KEYCLOAK_ADMIN || 'admin';
const ADMIN_PASSWORD = process.env.KEYCLOAK_ADMIN_PASSWORD || 'admin';

const REALM_NAME = 'MyRealm';
const CLIENT_ID = 'my-client';

async function getToken() {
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
    return response.data.access_token;
  } catch (error) {
    console.error('Error getting admin token:', error.message);
    process.exit(1);
  }
}

async function createRealm(token) {
  try {
    await axios.post(
      `${KEYCLOAK_URL}/admin/realms`,
      {
        realm: REALM_NAME,
        enabled: true,
        registrationAllowed: true,
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log(`Realm ${REALM_NAME} created.`);
  } catch (error) {
    if (error.response && error.response.status === 409) {
      console.log(`Realm ${REALM_NAME} already exists.`);
    } else {
      console.error('Error creating realm:', error.message);
    }
  }
}

async function createClient(token) {
  try {
    await axios.post(
      `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/clients`,
      {
        clientId: CLIENT_ID,
        enabled: true,
        publicClient: true,
        directAccessGrantsEnabled: true,
        standardFlowEnabled: true,
        implicitFlowEnabled: false,
        redirectUris: [
          'http://localhost:5173/*',
          'http://localhost:3000/*',
          'http://localhost:5173',
          'http://localhost:3000'
        ],
        webOrigins: ['+'],
        attributes: {
          'pkce.code.challenge.method': 'S256'
        }
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log(`Client ${CLIENT_ID} created.`);
  } catch (error) {
    if (error.response && error.response.status === 409) {
      console.log(`Client ${CLIENT_ID} already exists.`);
    } else {
      console.error('Error creating client:', error.message);
    }
  }
}

async function createRole(token, roleName) {
  try {
    await axios.post(
      `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/roles`,
      { name: roleName },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log(`Role ${roleName} created.`);
  } catch (error) {
    if (error.response && error.response.status === 409) {
      console.log(`Role ${roleName} already exists.`);
    } else {
      console.error(`Error creating role ${roleName}:`, error.message);
    }
  }
}

async function createTestUser(token, username, email, password, role) {
  try {
    // Create user
    await axios.post(
      `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/users`,
      {
        username: username,
        email: email,
        enabled: true,
        emailVerified: true,
        credentials: [{
          type: 'password',
          value: password,
          temporary: false
        }]
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    
    console.log(`Test user ${username} created.`);
    
    // Get user ID
    const userResponse = await axios.get(
      `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/users?username=${username}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    
    const userId = userResponse.data[0].id;
    
    // Get role
    const roleResponse = await axios.get(
      `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/roles/${role}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    
    // Assign role
    await axios.post(
      `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/users/${userId}/role-mappings/realm`,
      [roleResponse.data],
      { headers: { Authorization: `Bearer ${token}` } }
    );
    
    console.log(`Role ${role} assigned to ${username}.`);
  } catch (error) {
    if (error.response && error.response.status === 409) {
      console.log(`Test user ${username} already exists.`);
    } else {
      console.error(`Error creating test user ${username}:`, error.response?.data || error.message);
    }
  }
}

async function waitForKeycloak(maxRetries = 60, retryDelay = 2000) {
  console.log('Waiting for Keycloak to be ready...');
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      // Try to access Keycloak root endpoint
      const response = await axios.get(`${KEYCLOAK_URL}/`, {
        timeout: 5000
      });
      
      if (response.status === 200) {
        console.log('\nKeycloak is ready!');
        return true;
      }
    } catch (error) {
      // Keycloak not ready yet, wait and retry
      process.stdout.write('.');
      await new Promise(resolve => setTimeout(resolve, retryDelay));
    }
  }
  
  console.error('\nKeycloak failed to start within the expected time.');
  return false;
}

async function main() {
  console.log('Waiting for Keycloak to start...');
  
  // Wait for Keycloak to be fully ready
  const isReady = await waitForKeycloak();
  if (!isReady) {
    console.error('Aborting setup - Keycloak is not ready.');
    process.exit(1);
  }
  
  // Additional wait to ensure admin endpoints are ready
  console.log('Waiting a bit more for admin endpoints...');
  await new Promise(resolve => setTimeout(resolve, 5000));
  
  const token = await getToken();
  
  // Create realm
  await createRealm(token);
  
  // Create client with proper configuration
  await createClient(token);
  
  // Create roles
  const roles = ['admin', 'faculty', 'student'];
  for (const role of roles) {
    await createRole(token, role);
  }
  
  // Create test users
  console.log('\nCreating test users...');
  await createTestUser(token, 'admin', 'admin@example.com', 'admin123', 'admin');
  await createTestUser(token, 'faculty1', 'faculty@example.com', 'faculty123', 'faculty');
  await createTestUser(token, 'student1', 'student@example.com', 'student123', 'student');
  
  console.log('\n✅ Keycloak configuration complete!');
  console.log('\nTest Users Created:');
  console.log('  Admin: admin / admin123');
  console.log('  Faculty: faculty1 / faculty123');
  console.log('  Student: student1 / student123');
}

main();
