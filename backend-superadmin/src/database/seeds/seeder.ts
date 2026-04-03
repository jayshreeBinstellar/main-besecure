import { AppDataSource } from '../data-source';
import * as bcrypt from 'bcrypt';
import 'dotenv/config';

async function main() {
  await AppDataSource.initialize();
  console.log('DataSource initialized for specific seeding...');

  const queryRunner = AppDataSource.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    // Temporarily disable foreign key constraints to allow manual insertion
    await queryRunner.query(`SET session_replication_role = 'replica';`);

    const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@system.io';
    const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'admin123';
    const hashedAdminPassword = await bcrypt.hash(adminPassword, 10);
    const SUPERADMIN_USER_ID = '00000000-0000-0000-0000-000000000003';
    
    // The user's provided UUID for role 'r1e00000-0000-0000-0000-000000000000' contains 'r' which is invalid hex.
    // Changing it to 'e1e0' to be a valid UUID.
    const SUPERADMIN_ROLE_ID = 'e1e00000-0000-0000-0000-000000000000'; 

    console.log('Seeding Users, Module Names, Roles, and Role Permissions...');

    // 1. Insert Module Names
    await queryRunner.query(`
      INSERT INTO "module_names" ("id", "name", "status", "created_by", "modified_by") VALUES
      ('d1b11111-1111-1111-1111-111111111111', 'Dashboard', 'ACTIVE', '${SUPERADMIN_USER_ID}', '${SUPERADMIN_USER_ID}'),
      ('d1b22222-2222-2222-2222-222222222222', 'Tenants Management', 'ACTIVE', '${SUPERADMIN_USER_ID}', '${SUPERADMIN_USER_ID}'),
      ('d1b33333-3333-3333-3333-333333333333', 'Plans Management', 'ACTIVE', '${SUPERADMIN_USER_ID}', '${SUPERADMIN_USER_ID}'),
      ('d1b44444-4444-4444-4444-444444444444', 'Subscriptions & Billing', 'ACTIVE', '${SUPERADMIN_USER_ID}', '${SUPERADMIN_USER_ID}'),
      ('d1b55555-5555-5555-5555-555555555555', 'Invoices', 'ACTIVE', '${SUPERADMIN_USER_ID}', '${SUPERADMIN_USER_ID}'),
      ('d1b66666-6666-6666-6666-666666666666', 'Support & Impersonation', 'ACTIVE', '${SUPERADMIN_USER_ID}', '${SUPERADMIN_USER_ID}'),
      ('d1b77777-7777-7777-7777-777777777777', 'Reports', 'ACTIVE', '${SUPERADMIN_USER_ID}', '${SUPERADMIN_USER_ID}'),
      ('d1b88888-8888-8888-8888-888888888888', 'Audit Logs', 'ACTIVE', '${SUPERADMIN_USER_ID}', '${SUPERADMIN_USER_ID}'),
      ('d1b99999-9999-9999-9999-999999999999', 'Settings', 'ACTIVE', '${SUPERADMIN_USER_ID}', '${SUPERADMIN_USER_ID}'),
      ('d1baaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Profile', 'ACTIVE', '${SUPERADMIN_USER_ID}', '${SUPERADMIN_USER_ID}'),
      ('d1bbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Role', 'ACTIVE', '${SUPERADMIN_USER_ID}', '${SUPERADMIN_USER_ID}'),
      ('d1cccccc-cccc-cccc-cccc-cccccccccccc', 'RolePermission', 'ACTIVE', '${SUPERADMIN_USER_ID}', '${SUPERADMIN_USER_ID}')
      ON CONFLICT ("id") DO NOTHING;
    `);

    // 2. Insert SUPERADMIN Role
    await queryRunner.query(`
      INSERT INTO "roles" ("role_id", "role_name", "description", "status", "created_by", "modified_by")
      VALUES ('${SUPERADMIN_ROLE_ID}', 'SUPERADMIN', 'Full access for super administrator', 'ACTIVE', '${SUPERADMIN_USER_ID}', '${SUPERADMIN_USER_ID}')
      ON CONFLICT ("role_name") DO NOTHING;
    `);

    // 3. Assign FULL permissions to SUPERADMIN for all modules
    const permissions = [
      { id: 'd1b11111-1111-1111-1111-111111111111', name: 'Dashboard' },
      { id: 'd1b22222-2222-2222-2222-222222222222', name: 'Tenants Management' },
      { id: 'd1b33333-3333-3333-3333-333333333333', name: 'Plans Management' },
      { id: 'd1b44444-4444-4444-4444-444444444444', name: 'Subscriptions & Billing' },
      { id: 'd1b55555-5555-5555-5555-555555555555', name: 'Invoices' },
      { id: 'd1b66666-6666-6666-6666-666666666666', name: 'Support & Impersonation' },
      { id: 'd1b77777-7777-7777-7777-777777777777', name: 'Reports' },
      { id: 'd1b88888-8888-8888-8888-888888888888', name: 'Audit Logs' },
      { id: 'd1b99999-9999-9999-9999-999999999999', name: 'Settings' },
      { id: 'd1baaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', name: 'Profile' },
      { id: 'd1bbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', name: 'Role' },
      { id: 'd1cccccc-cccc-cccc-cccc-cccccccccccc', name: 'RolePermission' }
    ];

    for (const mod of permissions) {
        // We use WHERE NOT EXISTS instead of ON CONFLICT because ON CONFLICT requires a unique index exact match
        await queryRunner.query(`
          INSERT INTO "role_permissions" ("id", "role_id", "role_name", "module_id", "module_name", "permission_type", "permission_level", "status", "created_by", "modified_by") 
          SELECT gen_random_uuid(), '${SUPERADMIN_ROLE_ID}', 'SUPERADMIN', '${mod.id}', '${mod.name}', 'USER', 'FULL', 'ACTIVE', '${SUPERADMIN_USER_ID}', '${SUPERADMIN_USER_ID}'
          WHERE NOT EXISTS (
              SELECT 1 FROM "role_permissions" WHERE "role_id" = '${SUPERADMIN_ROLE_ID}' AND "module_id" = '${mod.id}' AND "permission_level" = 'FULL'
          );
        `);
    }

    // 4. Insert SUPERADMIN User
    const existingPerm = await queryRunner.query(`SELECT id FROM "role_permissions" WHERE "role_id" = '${SUPERADMIN_ROLE_ID}' LIMIT 1`);
    const permId = existingPerm.length > 0 ? existingPerm[0].id : '00000000-0000-0000-0000-000000000002'; // fallback valid UUID

    await queryRunner.query(`
      INSERT INTO "users" (
        "id", "first_name", "last_name", "full_name", "role_id", "role_permission_id", 
        "email", "city", "country", "timezone", "phone_number", "password_hash", 
        "is_2fa_enabled", "status", "created_by", "modified_by"
      )
      VALUES (
        '${SUPERADMIN_USER_ID}', 'Super', 'Admin', 'Super Admin', '${SUPERADMIN_ROLE_ID}', '${permId}',
        '${adminEmail}', 'New York', 'USA', 'UTC', '1234567890', '${hashedAdminPassword}',
        false, 'ACTIVE', '${SUPERADMIN_USER_ID}', '${SUPERADMIN_USER_ID}'
      )
      ON CONFLICT ("email") DO NOTHING;
    `);

    // Re-enable foreign key constraints
    await queryRunner.query(`SET session_replication_role = 'origin';`);

    await queryRunner.commitTransaction();
    console.log('Specific Seeder (users, module names, roles, role_permissions) executed successfully!');
  } catch (err) {
    await queryRunner.rollbackTransaction();
    console.error('Seeding failed:', err);
    process.exit(1);
  } finally {
    await queryRunner.release();
    await AppDataSource.destroy();
  }
}

main();
