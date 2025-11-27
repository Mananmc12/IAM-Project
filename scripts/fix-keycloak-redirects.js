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

async function updateClient(token) {
  try {
    // 1. Get Client UUID
    const clientsRes = await axios.get(
      `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/clients?clientId=${CLIENT_ID}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    if (clientsRes.data.length === 0) {
      console.log('Client not found.');
      return;
    }

    const client = clientsRes.data[0];
    const id = client.id;

    // 2. Update Client
    await axios.put(
      `${KEYCLOAK_URL}/admin/realms/${REALM_NAME}/clients/${id}`,
      {
        ...client,
        redirectUris: ['http://localhost:5173/*', 'http://localhost:3000/*'],
        webOrigins: ['*', 'http://localhost:5173'],
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log(`Client ${CLIENT_ID} updated with new redirect URIs.`);
  } catch (error) {
    console.error('Error updating client:', error.message);
  }
}

async function main() {
  const token = await getToken();
  await updateClient(token);
}

main();
