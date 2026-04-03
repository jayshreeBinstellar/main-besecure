import { AppDataSource } from '../data-source';
import { User } from '../entities/user.entity';
import { RoleType } from '../entities/role-type.entity';
import { Role } from '../entities/role.entity';
import { RolePermission } from '../entities/role-permission.entity';
import { GroupType } from '../entities/group-type.entity';
import { Group } from '../entities/group.entity';
import { Department } from '../entities/department.entity';
import { ModuleName } from '../entities/module-name.entity';
import { UserGroupMapping } from '../entities/user-group-mapping.entity';
import { Application } from '../entities/application.entity';
import { ApplicationWhitelistIp } from '../entities/application-whitelist-ip.entity';
import { AuditLog } from '../entities/audit-log.entity';
import { Notification } from '../entities/notification.entity';
import { EmailTemplate } from '../entities/email-template.entity';
import { Domain } from '../entities/domain.entity';
import { DomainGrpDptAppMapping } from '../entities/domain-grp-dpt-app-mapping.entity';
import { Policy } from '../entities/policy.entity';
import { AccountLockoutHistory } from '../entities/account-lockout-history.entity';
import { SecurityAlert } from '../entities/security-alert.entity';
import { DirectoryIntegration } from '../entities/directory-integration.entity';
import { ClientUser } from '../entities/client-user.entity';
import { ClientMfaConfig } from '../entities/client-mfa-config.entity';
import { ClientAuditLog } from '../entities/client-audit-log.entity';
import { Session } from '../entities/session.entity';
import { TenantPasswordConfig } from '../entities/tenant-password-config.entity';
import { PasswordHistory } from '../entities/password-history.entity';
import { TenantGeneralConfig } from '../entities/tenant-general-config.entity';
import { UserMfaConfig } from '../entities/user-mfa-config.entity';
import { GroupApplicationMapping } from '../entities/group-application-mapping.entity';
import { HelpAndSupport } from '../entities/help-and-support.entity';
import { ReportScheduler } from '../entities/report-scheduler.entity';
import { 
  UserType, RoleStatus, ApplicationType, Protocol, MfaMethodType, 
  MfaEnforcementLevel, SessionType, SessionStatus, AlertType, 
  AlertSeverity, DirectoryType, ProvisioningType, GroupStatus, 
  Frequency, RoleTypeStatus, GroupTypeStatus, ApplicationStatus,
  DepartmentStatus, PolicyStatus, RolePermissionStatus, 
  GroupAppMappingStatus, ModuleNameStatus, UserStatus
} from '../enums';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import 'dotenv/config';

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
  await AppDataSource.initialize();
  console.log('DataSource initialized for tenant seeding...');

  try {
    const userRepository = AppDataSource.getRepository(User);
    const roleTypeRepository = AppDataSource.getRepository(RoleType);
    const roleRepository = AppDataSource.getRepository(Role);
    const rolePermissionRepository = AppDataSource.getRepository(RolePermission);
    const groupTypeRepository = AppDataSource.getRepository(GroupType);
    const groupRepository = AppDataSource.getRepository(Group);
    const departmentRepository = AppDataSource.getRepository(Department);
    const moduleNameRepository = AppDataSource.getRepository(ModuleName);
    const userGroupMappingRepository = AppDataSource.getRepository(UserGroupMapping);
    const applicationRepository = AppDataSource.getRepository(Application);
    const whitelistIpRepository = AppDataSource.getRepository(ApplicationWhitelistIp);
    const auditLogRepository = AppDataSource.getRepository(AuditLog);
    const notificationRepository = AppDataSource.getRepository(Notification);
    const emailTemplateRepository = AppDataSource.getRepository(EmailTemplate);
    const domainRepository = AppDataSource.getRepository(Domain);
    const domainMappingRepository = AppDataSource.getRepository(DomainGrpDptAppMapping);
    const policyRepository = AppDataSource.getRepository(Policy);
    const lockoutHistoryRepository = AppDataSource.getRepository(AccountLockoutHistory);
    const securityAlertRepository = AppDataSource.getRepository(SecurityAlert);
    const directoryIntegrationRepository = AppDataSource.getRepository(DirectoryIntegration);
    const clientUserRepository = AppDataSource.getRepository(ClientUser);
    const clientMfaConfigRepository = AppDataSource.getRepository(ClientMfaConfig);
    const clientAuditLogRepository = AppDataSource.getRepository(ClientAuditLog);
    const sessionRepository = AppDataSource.getRepository(Session);
    const pwdConfigRepository = AppDataSource.getRepository(TenantPasswordConfig);
    const pwdHistoryRepository = AppDataSource.getRepository(PasswordHistory);
    const genConfigRepository = AppDataSource.getRepository(TenantGeneralConfig);
    const userMfaConfigRepository = AppDataSource.getRepository(UserMfaConfig);
    const groupAppMappingRepository = AppDataSource.getRepository(GroupApplicationMapping);
    const helpSupportRepository = AppDataSource.getRepository(HelpAndSupport);
    const reportSchedulerRepository = AppDataSource.getRepository(ReportScheduler);

    const email = process.env.SEED_TENANT_ADMIN_EMAIL || 'admin@tenant.com';
    const password = process.env.SEED_TENANT_ADMIN_PASSWORD || 'admin12345';
    const hashedPassword = await bcrypt.hash(password, 10);

    console.log('Starting Tenant seeding with TypeORM...');

    // 1) Admin User
    let adminUser = await userRepository.findOne({ where: { email } });
    if (!adminUser) {
      adminUser = userRepository.create({
        id: ADMIN_USER_ID,
        firstName: 'Tenant',
        lastName: 'Admin',
        fullName: 'Tenant Admin',
        loginName: email,
        userType: UserType.ADMIN,
        email,
        phoneNumber: '0000000000',
        countryCode: '+00',
        employeeId: crypto.randomUUID(),
        city: 'NY',
        country: 'USA',
        location: 'NYC',
        timezone: 'UTC',
        passwordHash: hashedPassword,
        forgotPasswordToken: crypto.randomUUID(),
        status: UserStatus.ACTIVE,
      });
      await userRepository.save(adminUser);
    }

    // 2) Role Type
    let defaultRoleType = await roleTypeRepository.findOne({ where: { name: 'DEFAULT' } });
    if (!defaultRoleType) {
      defaultRoleType = roleTypeRepository.create({
        id: ROLE_TYPE_ID,
        name: 'DEFAULT',
        description: 'Default role type',
        status: RoleTypeStatus.ACTIVE,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await roleTypeRepository.save(defaultRoleType);
    }

    // 3) Role
    let adminRole = await roleRepository.findOne({ where: { name: 'TENANT_ADMIN' } });
    if (!adminRole) {
      adminRole = roleRepository.create({
        id: ROLE_ID,
        name: 'TENANT_ADMIN',
        roleTypeId: defaultRoleType.id,
        roleTypeName: defaultRoleType.name,
        description: 'Tenant Administrator',
        status: RoleStatus.ACTIVE,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await roleRepository.save(adminRole);
    }

    // 4) Role Permissions
    let adminPerm = await rolePermissionRepository.findOne({ where: { roleId: adminRole.id, moduleName: 'ALL' } });
    if (!adminPerm) {
      adminPerm = rolePermissionRepository.create({
        roleId: adminRole.id,
        moduleName: 'ALL',
        permissionType: 'USER',
        permissionLevel: 'FULL',
        status: RolePermissionStatus.ACTIVE,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await rolePermissionRepository.save(adminPerm);
    }

    // Update user with role
    adminUser.roleId = adminRole.id;
    await userRepository.save(adminUser);

    // 5) Group Type
    let deptGroupType = await groupTypeRepository.findOne({ where: { name: 'DEPARTMENT' } });
    if (!deptGroupType) {
      deptGroupType = groupTypeRepository.create({
        id: GROUP_TYPE_ID,
        name: 'DEPARTMENT',
        description: 'Department based groups',
        status: GroupTypeStatus.ACTIVE,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await groupTypeRepository.save(deptGroupType);
    }

    // 6) Groups
    let mainGroup = await groupRepository.findOne({ where: { name: 'Engineering' } });
    if (!mainGroup) {
      mainGroup = groupRepository.create({
        id: GROUP_ID,
        name: 'Engineering',
        groupTypeId: deptGroupType.id,
        groupTypeName: deptGroupType.name,
        status: GroupStatus.ACTIVE,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await groupRepository.save(mainGroup);
    }

    // 7) Department
    let itDept = await departmentRepository.findOne({ where: { departmentCode: 'IT-001' } });
    if (!itDept) {
      itDept = departmentRepository.create({
        id: DEPT_ID,
        userId: adminUser.id,
        tenantId: adminUser.id,
        departmentName: 'Information Technology',
        departmentCode: 'IT-001',
        description: 'IT Department',
        status: DepartmentStatus.ACTIVE,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await departmentRepository.save(itDept);
    }

    // 8) Module Names
    const modules = ['Dashboard', 'Employees', 'Settings', 'Applications', 'Logs'];
    for (const m of modules) {
      let mod = await moduleNameRepository.findOne({ where: { name: m } });
      if (!mod) {
        mod = moduleNameRepository.create({
          name: m,
          permissionLevel: 'FULL',
          status: ModuleNameStatus.ACTIVE,
          createdBy: adminUser.id,
          modifiedBy: adminUser.id,
        });
        await moduleNameRepository.save(mod);
      }
    }

    // 9) User Group Mapping
    let mapping = await userGroupMappingRepository.findOne({ where: { userId: adminUser.id, groupId: mainGroup.id } });
    if (!mapping) {
      mapping = userGroupMappingRepository.create({
        userId: adminUser.id,
        groupId: mainGroup.id,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await userGroupMappingRepository.save(mapping);
    }

    // 10) Applications
    let mainApp = await applicationRepository.findOne({ where: { applicationName: 'Core Portal' } });
    if (!mainApp) {
      mainApp = applicationRepository.create({
        id: APP_ID,
        userId: adminUser.id,
        tenantId: adminUser.id,
        applicationName: 'Core Portal',
        applicationType: ApplicationType.VAULT,
        applicationUrl: 'http://localhost:5173',
        applicationIcon: Buffer.from(''),
        description: 'Primary tenant application',
        protocol: Protocol.OIDC,
        groupId: mainGroup.id,
        configuration: {},
        departmentId: itDept.id,
        redirectUrl: 'http://localhost:5173/callback',
        clientId: 'client-id',
        clientSecret: 'client-secret',
        encryptionCertificate: 'cert',
        status: ApplicationStatus.ACTIVE,
        mfaEnabled: 'DISABLED',
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await applicationRepository.save(mainApp);
    }

    // 11) Application Whitelist IP
    let whiteList = await whitelistIpRepository.findOne({ where: { applicationId: mainApp.id, ip: '127.0.0.1' } });
    if (!whiteList) {
      whiteList = whitelistIpRepository.create({
        tenantId: adminUser.id,
        applicationId: mainApp.id,
        ip: '127.0.0.1',
        description: 'Localhost',
        status: true,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await whitelistIpRepository.save(whiteList);
    }

    // 12) Audit Logs
    let auditLog = await auditLogRepository.findOne({ where: { userId: adminUser.id, module: 'Seeding' } });
    if (!auditLog) {
      auditLog = auditLogRepository.create({
        userId: adminUser.id,
        actorName: adminUser.fullName,
        role: 'ADMIN',
        groupId: mainGroup.id,
        departmentId: itDept.id,
        module: 'Seeding',
        targetObject: 'Database',
        description: 'System seeded successfully',
        ipAddress: '127.0.0.1',
        location: 'Local',
        status: 'SUCCESS',
        createdBy: adminUser.id,
      });
      await auditLogRepository.save(auditLog);
    }

    // 13) Notifications
    let notif = await notificationRepository.findOne({ where: { userId: adminUser.id, description: 'System seeded successfully' } });
    if (!notif) {
      notif = notificationRepository.create({
        userId: adminUser.id,
        tenantId: adminUser.id,
        tenantName: 'Test Tenant',
        description: 'System seeded successfully',
        isRead: false,
        isArchive: false,
      });
      await notificationRepository.save(notif);
    }

    // 14) Email Templates
    let emailTemp = await emailTemplateRepository.findOne({ where: { tenantId: adminUser.id, subject: 'Welcome' } });
    if (!emailTemp) {
      emailTemp = emailTemplateRepository.create({
        tenantId: adminUser.id,
        subject: 'Welcome',
        emailTo: 'user@tenant.com',
        description: 'Welcome email',
        status: true,
        createdBy: adminUser.id,
      });
      await emailTemplateRepository.save(emailTemp);
    }

    // 15) Domain
    let testDomain = await domainRepository.findOne({ where: { domainName: 'test.tenant.com' } });
    if (!testDomain) {
      testDomain = domainRepository.create({
        id: DOMAIN_ID,
        userId: adminUser.id,
        tenantId: adminUser.id,
        domainName: 'test.tenant.com',
        verified: true,
        status: RoleStatus.ACTIVE,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await domainRepository.save(testDomain);
    }

    // 16) Domain Mapping
    let domainMap = await domainMappingRepository.findOne({ where: { domainId: testDomain.id } });
    if (!domainMap) {
      domainMap = domainMappingRepository.create({
        domainId: testDomain.id,
        groupId: mainGroup.id,
        departmentId: itDept.id,
        appId: mainApp.id,
        assignedBy: adminUser.id,
        status: RoleStatus.ACTIVE,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await domainMappingRepository.save(domainMap);
    }

    // 17) Policy
    let policy = await policyRepository.findOne({ where: { tenantId: adminUser.id, name: 'Default Security Policy' } });
    if (!policy) {
      policy = policyRepository.create({
        userId: adminUser.id,
        tenantId: adminUser.id,
        name: 'Default Security Policy',
        type: 'SECURITY',
        status: PolicyStatus.ACTIVE,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await policyRepository.save(policy);
    }

    // 18) Account Lockout History
    let lockout = await lockoutHistoryRepository.findOne({ where: { userId: adminUser.id } });
    if (!lockout) {
      lockout = lockoutHistoryRepository.create({
        userId: adminUser.id,
        tenantId: adminUser.id,
        failedAttemptCount: 0,
        status: true,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await lockoutHistoryRepository.save(lockout);
    }

    // 19) Security Alerts
    let alert = await securityAlertRepository.findOne({ where: { userId: adminUser.id, alertType: AlertType.INFO } });
    if (!alert) {
      alert = securityAlertRepository.create({
        userId: adminUser.id,
        tenantId: adminUser.id,
        alertType: AlertType.INFO,
        severity: AlertSeverity.LOW,
        status: 'OPEN',
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await securityAlertRepository.save(alert);
    }

    // 20) Directory Integration
    let dir = await directoryIntegrationRepository.findOne({ where: { tenantId: adminUser.id, directoryName: 'Default AD' } });
    if (!dir) {
      dir = directoryIntegrationRepository.create({
        userId: adminUser.id,
        tenantId: adminUser.id,
        directoryName: 'Default AD',
        directoryType: DirectoryType.ACTIVE_DIRECTORY,
        provisioningMode: ProvisioningType.AUTO,
        status: RoleStatus.ACTIVE,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await directoryIntegrationRepository.save(dir);
    }

    // 21) Client Users
    const CLIENT_EMAIL = 'client@example.com';
    let clientUser = await clientUserRepository.findOne({ where: { email: CLIENT_EMAIL } });
    if (!clientUser) {
      clientUser = clientUserRepository.create({
        id: CLIENT_USER_ID,
        tenantId: adminUser.id,
        firstName: 'Client',
        lastName: 'User',
        fullName: 'Client User',
        email: CLIENT_EMAIL,
        phoneNumber: '1112223333',
        passwordHash: hashedPassword,
        forgotPasswordToken: crypto.randomUUID(),
        status: true,
      });
      await clientUserRepository.save(clientUser);
    }

    // 22) Client MFA Config
    let clientMfa = await clientMfaConfigRepository.findOne({ where: { userId: clientUser.id } });
    if (!clientMfa) {
      clientMfa = clientMfaConfigRepository.create({
        userId: clientUser.id,
        tenantId: adminUser.id,
        policyName: 'Default MFA',
        methodType: MfaMethodType.TOTP,
        enforcementLevel: MfaEnforcementLevel.REQUIRED,
        status: RoleStatus.ACTIVE,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await clientMfaConfigRepository.save(clientMfa);
    }

    // 23) Client Audit Logs
    let clientAudit = await clientAuditLogRepository.findOne({ where: { clientUserId: clientUser.id, module: 'Auth' } });
    if (!clientAudit) {
      clientAudit = clientAuditLogRepository.create({
        clientUserId: clientUser.id,
        actorName: clientUser.fullName,
        role: 'CLIENT',
        groupId: mainGroup.id,
        departmentId: itDept.id,
        module: 'Auth',
        targetObject: 'Session',
        description: 'Logged in successfully',
        ipAddress: '127.0.0.1',
        status: 'SUCCESS',
        createdBy: adminUser.id,
      });
      await clientAuditLogRepository.save(clientAudit);
    }

    // 24) Session
    let session = await sessionRepository.findOne({ where: { userId: adminUser.id } });
    if (!session) {
      session = sessionRepository.create({
        userId: adminUser.id,
        tokenHash: crypto.randomBytes(32).toString('hex'),
        sessionType: SessionType.WEB,
        ipAddress: '127.0.0.1',
        browserInfo: 'Chrome/120.0.0.0',
        location: 'New York, USA',
        status: SessionStatus.ACTIVE,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        createdBy: adminUser.id,
      });
      await sessionRepository.save(session);
    }

    // 25) Tenant Password Config
    let pwdConfig = await pwdConfigRepository.findOne({ where: { tenantId: adminUser.id } });
    if (!pwdConfig) {
      pwdConfig = pwdConfigRepository.create({
        tenantId: adminUser.id,
        passwordMinLength: 8,
        passwordExpiryDays: 90,
        passwordHistoryCount: 5,
        maxFailedAttempts: 5,
        lockoutDuration: 30,
        status: true,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await pwdConfigRepository.save(pwdConfig);
    }

    // 26) Password History
    let pwdHist = await pwdHistoryRepository.findOne({ where: { userId: adminUser.id } });
    if (!pwdHist) {
      pwdHist = pwdHistoryRepository.create({
        userId: adminUser.id,
        passwordHash: hashedPassword,
        tenantPasswordConfigId: pwdConfig.id,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await pwdHistoryRepository.save(pwdHist);
    }

    // 27) Tenant General Config
    let genConfig = await genConfigRepository.findOne({ where: { tenantId: adminUser.id } });
    if (!genConfig) {
      genConfig = genConfigRepository.create({
        tenantId: adminUser.id,
        twoFaDisable: false,
        subscriptionNotificationDuration: '7 Days',
        subscriptionEmailNotification: true,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await genConfigRepository.save(genConfig);
    }

    // 28) User MFA Config
    let userMfa = await userMfaConfigRepository.findOne({ where: { userId: adminUser.id } });
    if (!userMfa) {
      userMfa = userMfaConfigRepository.create({
        userId: adminUser.id,
        tenantId: adminUser.id,
        policyName: 'Default MFA',
        methodType: MfaMethodType.TOTP,
        provider: 'Google Authenticator',
        enforcementLevel: MfaEnforcementLevel.REQUIRED,
        status: RoleStatus.ACTIVE,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await userMfaConfigRepository.save(userMfa);
    }

    // 29) Group Application Mapping
    let groupApp = await groupAppMappingRepository.findOne({ where: { groupId: mainGroup.id, appId: mainApp.id } });
    if (!groupApp) {
      groupApp = groupAppMappingRepository.create({
        groupId: mainGroup.id,
        appId: mainApp.id,
        status: GroupAppMappingStatus.ACTIVE,
        createdBy: adminUser.id,
        modifiedBy: adminUser.id,
      });
      await groupAppMappingRepository.save(groupApp);
    }

    // 30) Help and Support
    let help = await helpSupportRepository.findOne({ where: { ticketCode: 'TKT-001' } });
    if (!help) {
      help = helpSupportRepository.create({
        ticketCode: 'TKT-001',
        description: 'Unable to access dashboard',
        email: 'admin@tenant.com',
        phoneNumber: '0000000000',
        requestedBy: 'Tenant Admin',
        requestedUserType: 'ADMIN',
        requesterUserId: adminUser.id,
        documentUpload: Buffer.from(''),
      });
      await helpSupportRepository.save(help);
    }

    // 31) Report Scheduler
    let reportSched = await reportSchedulerRepository.findOne({ where: { userId: adminUser.id } });
    if (!reportSched) {
      reportSched = reportSchedulerRepository.create({
        userId: adminUser.id,
        tenantId: adminUser.id,
        dateRange: new Date(),
        frequency: Frequency.WEEKLY,
        scheduleTime: new Date(),
        emailTemplateId: crypto.randomUUID(), // Placeholder
        status: RoleStatus.ACTIVE,
        createdBy: adminUser.id,
      });
      await reportSchedulerRepository.save(reportSched);
    }

    console.log('Tenant seeding completed successfully!');
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  } finally {
    await AppDataSource.destroy();
  }
}

main();
