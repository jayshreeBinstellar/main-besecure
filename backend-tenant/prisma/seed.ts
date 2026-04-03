import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import 'dotenv/config';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// Deterministic UUIDs for idempotency
const ADMIN_USER_ID = '11111111-1111-1111-1111-111111111111';
const ROLE_TYPE_ID  = '11111111-1111-1111-1111-111111111112';
const ROLE_ID       = '11111111-1111-1111-1111-111111111113';
const GROUP_TYPE_ID = '11111111-1111-1111-1111-111111111114';
const GROUP_ID      = '11111111-1111-1111-1111-111111111115';
const DEPT_ID       = '11111111-1111-1111-1111-111111111116';
const APP_ID        = '11111111-1111-1111-1111-111111111117';
const DOMAIN_ID     = '11111111-1111-1111-1111-111111111118';
const CLIENT_USER_ID = '11111111-1111-1111-1111-111111111119';

async function main() {
  const email = process.env.SEED_TENANT_ADMIN_EMAIL || 'admin@tenant.com';
  const password = process.env.SEED_TENANT_ADMIN_PASSWORD || 'admin12345';
  const hashedPassword = await bcrypt.hash(password, 10);

  console.log('Starting Tenant seeding...');

  await prisma.$transaction(async (tx) => {
    // 1) Admin User (Primary User)
    const adminUser = await tx.users.upsert({
      where: { email },
      update: {
        password_hash: hashedPassword,
        status: true,
        user_type: 'ADMIN',
      },
      create: {
        id: ADMIN_USER_ID,
        first_name: 'Tenant',
        last_name: 'Admin',
        full_name: 'Tenant Admin',
        login_name: email,
        user_type: 'ADMIN',
        email,
        phone_number: '0000000000',
        country_code: '+00',
        employee_id: crypto.randomUUID(), // employee_id is Uuid type
        city: 'NY',
        country: 'USA',
        location: 'NYC',
        timezone: 'UTC',
        password_hash: hashedPassword,
        forgot_password_token: crypto.randomUUID(),
        status: true,
      },
    });

    // 2) Role Type
    const defaultRoleType = await tx.role_types.upsert({
      where: { name: 'DEFAULT' },
      update: {},
      create: {
        role_type_id: ROLE_TYPE_ID,
        name: 'DEFAULT',
        description: 'Default role type',
        status: 'ACTIVE',
        created_by: adminUser.id,
        modified_by: adminUser.id,
      },
    });

    // 3) Role
    const adminRole = await tx.roles.upsert({
      where: { name: 'TENANT_ADMIN' },
      update: {
        role_type_id: defaultRoleType.role_type_id,
        role_type_name: defaultRoleType.name,
      },
      create: {
        role_id: ROLE_ID,
        name: 'TENANT_ADMIN',
        role_type_id: defaultRoleType.role_type_id,
        role_type_name: defaultRoleType.name,
        description: 'Tenant Administrator',
        status: 'ACTIVE',
        created_by: adminUser.id,
        modified_by: adminUser.id,
      },
    });

    // 4) Role Permissions
    const existingPerm = await tx.role_permissions.findFirst({ where: { role_id: adminRole.role_id, module_name: 'ALL' }});
    if (!existingPerm) {
        await tx.role_permissions.create({
          data: {
            role_id: adminRole.role_id,
            module_name: 'ALL',
            permission_type: 'USER',
            permission_level: 'FULL',
            status: 'ACTIVE',
            created_by: adminUser.id,
            modified_by: adminUser.id,
          },
        });
    }

    // Update user with role
    await tx.users.update({
      where: { id: adminUser.id },
      data: { role_id: adminRole.role_id }
    });

    // 5) Group Type
    const deptGroupType = await tx.group_types.upsert({
      where: { name: 'DEPARTMENT' },
      update: {},
      create: {
        group_type_id: GROUP_TYPE_ID,
        name: 'DEPARTMENT',
        description: 'Department based groups',
        status: 'ACTIVE',
        created_by: adminUser.id,
        modified_by: adminUser.id,
      },
    });

    // 6) Groups
    const mainGroup = await tx.groups.upsert({
      where: { name: 'Engineering' },
      update: {},
      create: {
        group_id: GROUP_ID,
        name: 'Engineering',
        group_type_id: deptGroupType.group_type_id,
        group_type_name: deptGroupType.name,
        status: 'ACTIVE',
        created_by: adminUser.id,
        modified_by: adminUser.id,
      },
    });

    // 7) Department
    const itDept = await tx.departments.upsert({
      where: { department_code: 'IT-001' },
      update: {},
      create: {
        id: DEPT_ID,
        user_id: adminUser.id,
        tenant_id: adminUser.id,
        department_name: 'Information Technology',
        department_code: 'IT-001',
        description: 'IT Department',
        status: 'ACTIVE',
        created_by: adminUser.id,
        modified_by: adminUser.id,
      },
    });

    // 8) Module Names
    const modules = ['Dashboard', 'Employees', 'Settings', 'Applications', 'Logs'];
    for (const m of modules) {
      await tx.module_names.upsert({
        where: { name: m },
        update: {},
        create: {
          name: m,
          permission_level: 'FULL',
          status: 'ACTIVE',
          created_by: adminUser.id,
          modified_by: adminUser.id,
        },
      });
    }

    // 9) User Group Mapping
    const existingMapping = await tx.user_group_mapping.findFirst({ where: { user_id: adminUser.id, group_id: mainGroup.group_id }});
    if (!existingMapping) {
        await tx.user_group_mapping.create({
          data: {
            user_id: adminUser.id,
            group_id: mainGroup.group_id,
            created_by: adminUser.id,
            modified_by: adminUser.id,
          },
        });
    }

    // 10) Applications
    const existingApp = await tx.applications.findFirst({ where: { application_name: 'Core Portal' }});
    let mainApp = existingApp;
    if (!existingApp) {
        mainApp = await tx.applications.create({
          data: {
            id: APP_ID,
            user_id: adminUser.id,
            tenant_id: adminUser.id,
            application_name: 'Core Portal',
            application_type: 'VAULT',
            application_url: 'http://localhost:5173',
            application_icon: Buffer.from(''),
            description: 'Primary tenant application',
            protocol: 'OIDC',
            group_id: mainGroup.group_id,
            configuration: {},
            department_id: itDept.id,
            redirect_url: 'http://localhost:5173/callback',
            client_id: 'client-id',
            client_secret: 'client-secret',
            encryption_certificate: 'cert',
            status: 'ACTIVE',
            mfa_enabled: 'DISABLED',
            created_by: adminUser.id,
            modified_by: adminUser.id,
          },
        });
    }

    // 11) Application Whitelist IP
    const existingWhiteList = await tx.application_whitelist_ip.findFirst({ where: { application_id: mainApp!.id, ip: '127.0.0.1' }});
    if (!existingWhiteList) {
        await tx.application_whitelist_ip.create({
          data: {
            tenant_id: adminUser.id,
            application_id: mainApp!.id,
            ip: '127.0.0.1',
            description: 'Localhost',
            status: true,
            created_by: adminUser.id,
            modified_by: adminUser.id,
          },
        });
    }

    // 12) Audit Logs
    const existingAudit = await tx.audit_logs.findFirst({ where: { user_id: adminUser.id, module: 'Seeding' }});
    if (!existingAudit) {
        await tx.audit_logs.create({
          data: {
            user_id: adminUser.id,
            actor_name: adminUser.full_name,
            role: 'ADMIN',
            group_id: mainGroup.group_id,
            department_id: itDept.id,
            module: 'Seeding',
            target_object: 'Database',
            description: 'System seeded successfully',
            ip_address: '127.0.0.1',
            location: 'Local',
            status: 'SUCCESS',
            created_by: adminUser.id,
          },
        });
    }

    // 13) Notifications
    const existingNotif = await tx.notifications.findFirst({ where: { user_id: adminUser.id, description: 'System seeded successfully' }});
    if (!existingNotif) {
        await tx.notifications.create({
          data: {
            user_id: adminUser.id,
            tenant_id: adminUser.id,
            tenant_name: 'Test Tenant',
            description: 'System seeded successfully',
            is_read: false,
            is_archive: false,
          },
        });
    }

    // 14) Email Templates
    const existingEmailTemp = await tx.email_templates.findFirst({ where: { tenant_id: adminUser.id, subject: 'Welcome' }});
    if (!existingEmailTemp) {
        await tx.email_templates.create({
          data: {
            tenant_id: adminUser.id,
            subject: 'Welcome',
            email_to: 'user@tenant.com',
            description: 'Welcome email',
            status: true,
            created_by: adminUser.id,
          },
        });
    }

    // 15) Domain
    const testDomain = await tx.domains.upsert({
      where: { domain_name: 'test.tenant.com' },
      update: {},
      create: {
        id: DOMAIN_ID,
        user_id: adminUser.id,
        tenant_id: adminUser.id,
        domain_name: 'test.tenant.com',
        verified: true,
        status: 'ACTIVE',
        created_by: adminUser.id,
        modified_by: adminUser.id,
      },
    });

    // 16) Domain Mapping
    const existingDomainMap = await tx.domain_grp_dpt_app_mapping.findFirst({ where: { domain_id: testDomain.id }});
    if (!existingDomainMap) {
        await tx.domain_grp_dpt_app_mapping.create({
          data: {
            domain_id: testDomain.id,
            group_id: mainGroup.group_id,
            department_id: itDept.id,
            app_id: mainApp!.id,
            assigned_by: adminUser.id,
            status: 'ACTIVE',
            created_by: adminUser.id,
            modified_by: adminUser.id,
          },
        });
    }

    // 17) Policy
    const existingPolicy = await tx.policies.findFirst({ where: { tenant_id: adminUser.id, name: 'Default Security Policy' }});
    if (!existingPolicy) {
        await tx.policies.create({
          data: {
            user_id: adminUser.id,
            tenant_id: adminUser.id,
            name: 'Default Security Policy',
            type: 'SECURITY',
            status: 'ACTIVE',
            created_by: adminUser.id,
            modified_by: adminUser.id,
          },
        });
    }

    // 18) Account Lockout History
    const existingLockout = await tx.account_lockout_history.findFirst({ where: { user_id: adminUser.id }});
    if (!existingLockout) {
        await tx.account_lockout_history.create({
          data: {
            user_id: adminUser.id,
            tenant_id: adminUser.id,
            failed_attempt_count: 0,
            status: true,
            created_by: adminUser.id,
            modified_by: adminUser.id,
          },
        });
    }

    // 19) Security Alerts
    const existingAlert = await tx.security_alerts.findFirst({ where: { user_id: adminUser.id, alert_type: 'INFO' }});
    if (!existingAlert) {
        await tx.security_alerts.create({
          data: {
            user_id: adminUser.id,
            tenant_id: adminUser.id,
            alert_type: 'INFO',
            severity: 'LOW',
            status: 'OPEN',
            created_by: adminUser.id,
            modified_by: adminUser.id,
          },
        });
    }

    // 20) Directory Integration
    const existingDir = await tx.directory_integration.findFirst({ where: { tenant_id: adminUser.id, directory_name: 'Default AD' }});
    if (!existingDir) {
        await tx.directory_integration.create({
          data: {
            user_id: adminUser.id,
            tenant_id: adminUser.id,
            directory_name: 'Default AD',
            directory_type: 'ACTIVE_DIRECTORY',
            provisioning_mode: 'AUTO',
            status: 'ACTIVE',
            created_by: adminUser.id,
            modified_by: adminUser.id,
          },
        });
    }

    // 21) Client Users
    const CLIENT_EMAIL = 'client@example.com';
    const existingClient = await tx.client_users.findFirst({ where: { email: CLIENT_EMAIL }});
    let clientUser = existingClient;
    if (!existingClient) {
        clientUser = await tx.client_users.create({
          data: {
            id: CLIENT_USER_ID,
            tenant_id: adminUser.id,
            first_name: 'Client',
            last_name: 'User',
            full_name: 'Client User',
            email: CLIENT_EMAIL,
            phone_number: '1112223333',
            password_hash: hashedPassword,
            forgot_password_token: crypto.randomUUID(),
            status: true,
          },
        });
    }

    // 22) Client MFA Config
    const existingClientMfa = await tx.client_mfa_configs.findFirst({ where: { user_id: clientUser!.id }});
    if (!existingClientMfa) {
        await tx.client_mfa_configs.create({
          data: {
            user_id: clientUser!.id,
            tenant_id: adminUser.id,
            policy_name: 'Default MFA',
            method_type: 'TOTP',
            enforcement_level: 'MANDATORY',
            status: 'ACTIVE',
            created_by: adminUser.id,
            modified_by: adminUser.id,
          },
        });
    }

    // 23) Client Audit Logs
    const existingClientAudit = await tx.client_audit_logs.findFirst({ where: { client_user_id: clientUser!.id, module: 'Auth' }});
    if (!existingClientAudit) {
        await tx.client_audit_logs.create({
          data: {
            client_user_id: clientUser!.id,
            actor_name: clientUser!.full_name,
            role: 'CLIENT',
            group_id: mainGroup.group_id,
            department_id: itDept.id,
            module: 'Auth',
            target_object: 'Session',
            description: 'Logged in successfully',
            ip_address: '127.0.0.1',
            status: 'SUCCESS',
            created_by: adminUser.id,
          },
        });
    }

    // 24) Session
    const existingSession = await tx.sessions.findFirst({ where: { user_id: adminUser.id }});
    if (!existingSession) {
        await tx.sessions.create({
            data: {
                user_id: adminUser.id,
                token_hash: crypto.randomBytes(32).toString('hex'),
                session_type: 'WEB',
                ip_address: '127.0.0.1',
                browser_info: 'Chrome/120.0.0.0',
                location: 'New York, USA',
                status: 'ACTIVE',
                expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000),
                created_by: adminUser.id,
            }
        });
    }

    // 25) Tenant Password Config
    const existingPwdConfig = await tx.tenant_password_configs.findFirst({ where: { tenant_id: adminUser.id }});
    let pwdConfig = existingPwdConfig;
    if (!existingPwdConfig) {
        pwdConfig = await tx.tenant_password_configs.create({
            data: {
                tenant_id: adminUser.id,
                password_min_length: 8,
                password_expiry_days: 90,
                password_history_count: 5,
                max_failed_attempts: 5,
                lockout_duration: 30,
                status: true,
                created_by: adminUser.id,
                modified_by: adminUser.id,
            }
        });
    }

    // 26) Password History
    const existingPwdHist = await tx.password_history.findFirst({ where: { user_id: adminUser.id }});
    if (!existingPwdHist) {
        await tx.password_history.create({
            data: {
                user_id: adminUser.id,
                password_hash: hashedPassword,
                tenant_password_config_id: pwdConfig!.id,
                created_by: adminUser.id,
                modified_by: adminUser.id,
            }
        });
    }

    // 27) Tenant General Config
    const existingGenConfig = await tx.tenant_general_configs.findFirst({ where: { tenant_id: adminUser.id }});
    if (!existingGenConfig) {
        await tx.tenant_general_configs.create({
            data: {
                tenant_id: adminUser.id,
                two_fa_disable: false,
                subscription_notification_duration: '7 Days',
                subscription_email_notification: true,
                created_by: adminUser.id,
                modified_by: adminUser.id,
            }
        });
    }

    // 28) User MFA Config
    const existingUserMfa = await tx.user_mfa_configs.findFirst({ where: { user_id: adminUser.id }});
    if (!existingUserMfa) {
        await tx.user_mfa_configs.create({
            data: {
                user_id: adminUser.id,
                tenant_id: adminUser.id,
                policy_name: 'Default MFA',
                method_type: 'TOTP',
                provider: 'Google Authenticator',
                enforcement_level: 'REQUIRED',
                status: 'ACTIVE',
                created_by: adminUser.id,
                modified_by: adminUser.id,
            }
        });
    }

    // 29) Group Application Mapping
    const existingGroupApp = await tx.group_application_mapping.findFirst({ where: { group_id: mainGroup.group_id, app_id: mainApp!.id }});
    if (!existingGroupApp) {
        await tx.group_application_mapping.create({
            data: {
                group_id: mainGroup.group_id,
                app_id: mainApp!.id,
                status: 'ACTIVE',
                created_by: adminUser.id,
                modified_by: adminUser.id,
            }
        });
    }

    // 30) Help and Support
    const existingHelp = await tx.help_and_support.findFirst({ where: { ticket_code: 'TKT-001' }});
    if (!existingHelp) {
        await tx.help_and_support.create({
            data: {
                ticket_code: 'TKT-001',
                description: 'Unable to access dashboard',
                email: 'admin@tenant.com',
                phone_number: '0000000000',
                requested_by: 'Tenant Admin',
                requested_user_type: 'ADMIN',
                requester_user_id: adminUser.id,
                document_upload: Buffer.from(''),
            }
        });
    }

    // 31) Report Scheduler
    const existingReportSched = await tx.report_scheduler.findFirst({ where: { user_id: adminUser.id }});
    if (!existingReportSched) {
        await tx.report_scheduler.create({
            data: {
                user_id: adminUser.id,
                tenant_id: adminUser.id,
                date_range: new Date(),
                frequency: 'WEEKLY',
                schedule_time: new Date(),
                email_template_id: crypto.randomUUID(), // Placeholder
                status: 'ACTIVE',
                created_by: adminUser.id,
            }
        });
    }

  });

  console.log('Tenant seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e);
    const error = e as any;
    if (error.code) console.error('Error Code:', error.code);
    if (error.meta) console.error('Error Meta:', error.meta);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });

