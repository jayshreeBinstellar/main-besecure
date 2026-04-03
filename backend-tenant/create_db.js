const { Client } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

// Extract connection details from DATABASE_URL
// Format: postgresql://postgres:1234@localhost:5432/starter_tenant?schema=public
const dbUrl = process.env.DATABASE_URL;
const dbName = dbUrl.split('/').pop().split('?')[0];
const baseUrl = dbUrl.replace(`/${dbName}`, '/postgres');

async function setupDatabase() {
  const client = new Client({
    connectionString: baseUrl,
  });

  try {
    await client.connect();

    // Check if database exists
    const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = $1`, [dbName]);
    if (res.rowCount === 0) {
      console.log(`Database ${dbName} does not exist. Creating...`);
      await client.query(`CREATE DATABASE ${dbName}`);
    } else {
      console.log(`Database ${dbName} already exists.`);
    }

    await client.end();

    // Connect to the actual database to create types
    const dbClient = new Client({
      connectionString: dbUrl,
    });

    await dbClient.connect();

    const enums = [
      {
        name: 'user_type_enum',
        values: ['ADMIN', 'CLIENT_USER', 'END_USER', 'MANAGER']
      },
      {
        name: 'session_type_enum',
        values: ['WEB', 'MOBILE', 'API']
      },
      {
        name: 'session_status_enum',
        values: ['ACTIVE', 'INACTIVE']
      },
      {
        name: 'mfa_method_type_enum',
        values: ['SMS', 'EMAIL_OTP', 'TOTP', 'PUSH', 'WEBAUTHN']
      },
      {
        name: 'mfa_enforcement_level_enum',
        values: ['REQUIRED', 'CONDITIONAL']
      },
      {
        name: 'role_status_enum',
        values: ['ACTIVE', 'INACTIVE']
      },
      {
        name: 'group_status_enum',
        values: ['ACTIVE', 'INACTIVE']
      },
      {
        name: 'application_type_enum',
        values: ['SSO', 'VAULT']
      },
      {
        name: 'protocol_enum',
        values: ['SAML', 'OIDC', 'WS_FED', 'OAUTH']
      },
      {
        name: 'provisioning_type_enum',
        values: ['MANUAL', 'AUTOMATIC']
      },
      {
        name: 'saml_name_id_format_enum',
        values: ['EMAIL', 'UNSPECIFIED', 'X509_SUBJECT', 'WINDOWS_DOMAIN_QUALIFIED_NAME', 'KERBEROS', 'ENTITY', 'PERSISTENT', 'TRANSIENT']
      },
      {
        name: 'token_type_enum',
        values: ['SAML2', 'JWT']
      },
      {
        name: 'grant_type_enum',
        values: ['AUTHORIZATION_CODE', 'CLIENT_CREDENTIALS', 'REFRESH_TOKEN', 'PASSWORD', 'IMPLICIT']
      },
      {
        name: 'frequency_enum',
        values: ['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY']
      }
    ];

    for (const enm of enums) {
      const checkTypeSql = `SELECT 1 FROM pg_type WHERE typname = $1`;
      const typeRes = await dbClient.query(checkTypeSql, [enm.name]);

      if (typeRes.rowCount === 0) {
        console.log(`Creating enum type ${enm.name}...`);
        const valuesSql = enm.values.map(v => `'${v}'`).join(', ');
        await dbClient.query(`CREATE TYPE ${enm.name} AS ENUM (${valuesSql})`);
      } else {
        console.log(`Enum type ${enm.name} already exists.`);
      }
    }

    await dbClient.end();
    console.log('Database setup complete.');

  } catch (err) {
    console.error('Error setting up database:', err);
    process.exit(1);
  }
}

setupDatabase();
