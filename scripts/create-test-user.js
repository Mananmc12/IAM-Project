const axios = require('axios');

const KEYCLOAK_URL = process.env.KEYCLOAK_URL || 'http://localhost:8080';
const ADMIN_USER = process.env.KEYCLOAK_ADMIN || 'admin';
const ADMIN_PASSWORD = process.env.KEYCLOAK_ADMIN_PASSWORD || 'admin';

const REALM_NAME = 'MyRealm';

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

async function createUser(token, username, email, password, role) {
  try {
    // Create user
    await axios.post(
      `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/users`,
      {
        username: username,
        email: email,
        enabled: true,
        emailVerified: true,
        credentials: [{ type: 'password', value: password, temporary: false }],
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log(`✓ User ${username} created`);

    // Get user ID
    const usersRes = await axios.get(
      `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/users?username=${username}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const userId = usersRes.data[0].id;

    // Get role
    const roleRes = await axios.get(
      `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/roles/${role}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const roleData = roleRes.data;

    // Assign role
    await axios.post(
      `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/users/${userId}/role-mappings/realm`,
      [roleData],
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log(`✓ Role ${role} assigned to ${username}`);
  } catch (error) {
    if (error.response && error.response.status === 409) {
      console.log(`User ${username} already exists`);
    } else {
      console.error(`Error creating user ${username}:`, error.message);
    }
  }
}

async function main() {
  console.log('Creating test users...\n');
  
  const token = await getToken();
  
  // Create Admin User
  await createUser(token, 'testadmin', 'admin@test.com', 'admin123', 'admin');
  
  // Create Faculty User
  await createUser(token, 'testfaculty', 'faculty@test.com', 'faculty123', 'faculty');
  
  // Create Student User
  await createUser(token, 'teststudent', 'student@test.com', 'student123', 'student');
  
  console.log('\n✓ All test users created successfully!');
  console.log('\nYou can now login with:');
  console.log('  Admin:   testadmin / admin123');
  console.log('  Faculty: testfaculty / faculty123');
  console.log('  Student: teststudent / student123');
}

main();
