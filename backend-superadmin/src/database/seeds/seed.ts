import { AppDataSource } from '../data-source';
import { 
  User, Role, RolePermission, Tenant, Plan, TenantPasswordConfig, 
  TenantGeneralConfig, TenantAllowedIp, TenantSmtpDetail, Widget, 
  EmailTemplate, TenantSubscriptionHistory, TenantInvoiceHistory, 
  Payment, SupportAccessRequest, Notification, AuditLog, DbChangeLog, 
  ModuleName, InvoiceSchedulerHistory, InvoiceStatusLog 
} from '../entities';
import { 
  RoleStatus, PermissionType, PermissionLevel, PermissionStatus, 
  TenantStatus, PlanType, PlanBillingFrequency, Currency, PlanStatus, 
  ModuleNameStatus, EncryptionType, NotificationType, InvoiceType, 
  InvoiceStatus, SubscriptionStatus, PaymentGateway, PaymentMethod, 
  PaymentStatus, IssueCategory, ApprovalStatus, RequestStatus, 
  EventType, ChangeLevel, ExecutedByType, ExecutionStatus, 
  AuditResult, LogInvoiceStatus, SubscriptionBillingFrequency, 
  InvoiceBillingFrequency, SchedulerBillingFrequency, SchedulerStatus, 
  StatusChangeSource, SubscriptionNotificationDuration, UserStatus, 
  CurrentPlan
} from '../enums';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import 'dotenv/config';

const SUPERADMIN_ROLE_ID = '00000000-0000-0000-0000-000000000001';
const SUPERADMIN_PERM_ID = '00000000-0000-0000-0000-000000000002';
const SUPERADMIN_USER_ID = '00000000-0000-0000-0000-000000000003';
const TEST_TENANT_ID     = '00000000-0000-0000-0000-000000000004';
const TEST_PLAN_ID       = '00000000-0000-0000-0000-000000000005';

async function main() {
  await AppDataSource.initialize();
  console.log('DataSource initialized for superadmin seeding...');

  const queryRunner = AppDataSource.createQueryRunner();
  await queryRunner.connect();

  try {
    const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@besecure.com';
    const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'admin123';
    const hashedAdminPassword = await bcrypt.hash(adminPassword, 10);

    console.log('Starting SuperAdmin seeding with corrected identifiers and audit relations...');

    // Use a transaction and the same connection for all operations
    await queryRunner.startTransaction();

    try {
      // Disable foreign key constraints to resolve circular dependencies
      // Note: Requires superuser or replication role permissions
      await queryRunner.query(`SET session_replication_role = 'replica';`);

      const userRepository = queryRunner.manager.getRepository(User);
      const roleRepository = queryRunner.manager.getRepository(Role);
      const rolePermissionRepository = queryRunner.manager.getRepository(RolePermission);
      const tenantRepository = queryRunner.manager.getRepository(Tenant);
      const planRepository = queryRunner.manager.getRepository(Plan);
      const pwdConfigRepository = queryRunner.manager.getRepository(TenantPasswordConfig);
      const genConfigRepository = queryRunner.manager.getRepository(TenantGeneralConfig);
      const allowedIpRepository = queryRunner.manager.getRepository(TenantAllowedIp);
      const smtpDetailRepository = queryRunner.manager.getRepository(TenantSmtpDetail);
      const widgetRepository = queryRunner.manager.getRepository(Widget);
      const emailTemplateRepository = queryRunner.manager.getRepository(EmailTemplate);
      const subHistoryRepository = queryRunner.manager.getRepository(TenantSubscriptionHistory);
      const invoiceRepository = queryRunner.manager.getRepository(TenantInvoiceHistory);
      const paymentRepository = queryRunner.manager.getRepository(Payment);
      const supportRequestRepository = queryRunner.manager.getRepository(SupportAccessRequest);
      const notificationRepository = queryRunner.manager.getRepository(Notification);
      const auditLogRepository = queryRunner.manager.getRepository(AuditLog);
      const dbChangeLogRepository = queryRunner.manager.getRepository(DbChangeLog);
      const moduleNameRepository = queryRunner.manager.getRepository(ModuleName);
      const invoiceSchedulerHistoryRepository = queryRunner.manager.getRepository(InvoiceSchedulerHistory);
      const invoiceStatusLogRepository = queryRunner.manager.getRepository(InvoiceStatusLog);

      // 1) Role
      let superAdminRole = await roleRepository.findOne({ where: { roleName: 'SUPERADMIN' } });
      if (!superAdminRole) {
        superAdminRole = roleRepository.create({
          roleId: SUPERADMIN_ROLE_ID,
          roleName: 'SUPERADMIN',
          description: 'Platform Super Admin',
          status: RoleStatus.ACTIVE,
        });
        await roleRepository.save(superAdminRole);
      }

      // 2) Module Names
      const modulesArr = [
        'Dashboard', 'Tenants Management', 'Plans Management', 'Subscriptions & Billing', 
        'Invoices', 'Support & Impersonation', 'Reports', 'Audit Logs', 'Settings', 
        'Profile', 'Role', 'RolePermission'
      ];
      for (const m of modulesArr) {
        let mod = await moduleNameRepository.findOne({ where: { name: m } });
        if (!mod) {
          mod = moduleNameRepository.create({
            name: m,
            status: ModuleNameStatus.ACTIVE,
            createdBy: SUPERADMIN_USER_ID,
            modifiedBy: SUPERADMIN_USER_ID,
          });
          await moduleNameRepository.save(mod);
        }
      }

      // 3) Role Permissions
      const modules = await moduleNameRepository.find();
      let fullPermission: RolePermission | null = null;

      for (const m of modules) {
        let perm = await rolePermissionRepository.findOne({
          where: { roleId: superAdminRole.roleId, moduleId: m.id },
        });

        if (!perm) {
          const isFirst = !fullPermission && !(await rolePermissionRepository.findOne({ where: { id: SUPERADMIN_PERM_ID } }));
          
          perm = rolePermissionRepository.create({
            id: isFirst ? SUPERADMIN_PERM_ID : undefined,
            roleId: superAdminRole.roleId,
            roleName: superAdminRole.roleName,
            moduleId: m.id,
            moduleName: m.name,
            permissionType: PermissionType.USER,
            permissionLevel: PermissionLevel.FULL,
            status: PermissionStatus.ACTIVE,
            createdBy: SUPERADMIN_USER_ID,
            modifiedBy: SUPERADMIN_USER_ID,
          });
          await rolePermissionRepository.save(perm);
        }
        
        if (!fullPermission || m.name === 'Dashboard') {
          fullPermission = perm;
        }
      }

      if (!fullPermission) {
        throw new Error('Failed to seed SuperAdmin permissions: no modules found or permissions could not be created.');
      }

      // 4) Superadmin User
      let adminUser = await userRepository.findOne({ where: { email: adminEmail } });
      if (!adminUser) {
        adminUser = userRepository.create({
          id: SUPERADMIN_USER_ID,
          firstName: 'Super',
          lastName: 'Admin',
          fullName: 'Super Admin',
          roleId: superAdminRole.roleId,
          rolePermissionId: fullPermission.id,
          email: adminEmail,
          city: 'New York',
          country: 'USA',
          timezone: 'UTC',
          phoneNumber: '1234567890',
          passwordHash: hashedAdminPassword,
          is2faEnabled: false,
          status: UserStatus.ACTIVE,
          createdBy: SUPERADMIN_USER_ID,
          modifiedBy: SUPERADMIN_USER_ID,
        });
        await userRepository.save(adminUser);
      }

      // 5) Test Tenant
      let testTenant = await tenantRepository.findOne({ where: { tenantCode: 'TT-001' } });
      if (!testTenant) {
        testTenant = tenantRepository.create({
          id: TEST_TENANT_ID,
          tenantName: 'Test Tenant Corp',
          firstName: 'Test',
          lastName: 'Tenant',
          fullName: 'Test Tenant',
          email: 'test@tenant.com',
          phoneNumber: '0987654321',
          billingAddress: '123 Tech Park',
          passwordHash: hashedAdminPassword,
          timezone: 'UTC',
          locale: 'en',
          originCountry: 'USA',
          allowedCountries: ["USA", "CAN", "GBR"],
          status: TenantStatus.ACTIVE,
          createdBy: adminUser.id,
          modifiedBy: adminUser.id,
          tenantCode: 'TT-001',
        });
        await tenantRepository.save(testTenant);
      }

      // 6) Plans
      let enterprisePlan = await planRepository.findOne({ where: { planName: 'Enterprise' } });
      if (!enterprisePlan) {
        enterprisePlan = planRepository.create({
          planId: TEST_PLAN_ID,
          planName: 'Enterprise',
          planType: PlanType.FIXED,
          userLimit: 1000,
          features: { "sso": true, "audit": true, "custom_domain": true },
          billingFrequency: PlanBillingFrequency.MONTHLY,
          allowedCountries: ["USA", "GBR", "AUS"],
          currency: Currency.USD,
          price: 99.99,
          status: PlanStatus.ACTIVE,
          createdBy: testTenant.id,
          modifiedBy: testTenant.id,
        });
        await planRepository.save(enterprisePlan);
      }

      // Update tenant with plan
      testTenant.planId = enterprisePlan.planId;
      testTenant.planName = enterprisePlan.planName;
      await tenantRepository.save(testTenant);

      // 7) Tenant Configs
      let pwdConfig = await pwdConfigRepository.findOne({ where: { tenantId: testTenant.id } });
      if (!pwdConfig) {
        pwdConfig = pwdConfigRepository.create({
          tenantId: testTenant.id,
          passwordMinLength: 12,
          passwordExpiryDays: 30,
          requireSpecialCharacter: true,
          passwordHistoryCount: 5,
          requireUppercaseLetter: true,
          requireLowercaseLetter: true,
          maxFailedAttempts: 3,
          requireNumber: true,
          lockoutDuration: 60,
          status: true,
          createdBy: testTenant.id,
          modifiedBy: testTenant.id,
        });
        await pwdConfigRepository.save(pwdConfig);
      }

      let genConfig = await genConfigRepository.findOne({ where: { tenantId: testTenant.id } });
      if (!genConfig) {
        genConfig = genConfigRepository.create({
          tenantId: testTenant.id,
          twoFaDisable: false,
          subscriptionNotificationDuration: SubscriptionNotificationDuration.DAYS_7,
          subscriptionEmailNotification: true,
          createdBy: testTenant.id,
          modifiedBy: testTenant.id,
        });
        await genConfigRepository.save(genConfig);
      }

      let allowedIp = await allowedIpRepository.findOne({ where: { tenantId: testTenant.id, allowedIp: '127.0.0.1' } });
      if (!allowedIp) {
        allowedIp = allowedIpRepository.create({
          tenantId: testTenant.id,
          allowedIp: '127.0.0.1',
          description: 'Localhost',
          status: true,
          createdBy: testTenant.id,
          modifiedBy: testTenant.id,
        });
        await allowedIpRepository.save(allowedIp);
      }

      let smtpDetail = await smtpDetailRepository.findOne({ where: { tenantId: testTenant.id } });
      if (!smtpDetail) {
        smtpDetail = smtpDetailRepository.create({
          tenantId: testTenant.id,
          host: 'smtp.mailtrap.io',
          port: 2525,
          provider: 'Mailtrap',
          password: 'password',
          encryptionType: EncryptionType.STARTTLS,
          username: 'username',
          fromEmailAddress: 'admin@tenant.com',
          fromDisplayName: 'Tenant Admin',
          emailRateLimit: 100,
          allowedEmailDomain: 'tenant.com',
          status: true,
          createdBy: testTenant.id,
          modifiedBy: testTenant.id,
        });
        await smtpDetailRepository.save(smtpDetail);
      }

      // 8) Widgets
      let statsWidget = await widgetRepository.findOne({ where: { widgetCode: 'TENANT_STATS' } });
      if (!statsWidget) {
        statsWidget = widgetRepository.create({
          widgetName: 'Tenant Statistics',
          widgetCode: 'TENANT_STATS',
          moduleName: 'Tenants',
          apiEndpoint: '/api/tenants/stats',
          description: 'Shows live growth stats',
          status: true,
          createdBy: adminUser.id,
          modifiedBy: adminUser.id,
        });
        await widgetRepository.save(statsWidget);
      }

      // 9) Email Templates
      const welcomeTemplateId = '00000000-0000-0000-0000-000000000010';
      let welcomeTemplate = await emailTemplateRepository.findOne({ where: { templateId: welcomeTemplateId } });
      if (!welcomeTemplate) {
        welcomeTemplate = emailTemplateRepository.create({
          templateId: welcomeTemplateId,
          subject: 'Welcome to BeSecure',
          emailTo: 'user@example.com',
          description: 'Standard welcome email',
          status: true,
          createdBy: adminUser.id,
          modifiedBy: adminUser.id,
        });
        await emailTemplateRepository.save(welcomeTemplate);
      }

      // 10) Billing History
      let subHistory = await subHistoryRepository.findOne({ where: { tenantId: testTenant.id, planId: enterprisePlan.planId } });
      if (!subHistory) {
        subHistory = subHistoryRepository.create({
          tenantId: testTenant.id,
          planId: enterprisePlan.planId,
          billingFrequency: SubscriptionBillingFrequency.MONTHLY,
          amount: 99.99,
          nextPaymentDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          isLatest: true,
          status: SubscriptionStatus.ACTIVE,
          createdBy: adminUser.id,
        });
        await subHistoryRepository.save(subHistory);
      }

      let invoice = await invoiceRepository.findOne({ where: { tenantId: testTenant.id, invoiceCode: 'INV-001' } });
      if (!invoice) {
        invoice = invoiceRepository.create({
          tenantId: testTenant.id,
          tenantName: testTenant.tenantName,
          invoiceCode: 'INV-001',
          invoiceType: InvoiceType.AUTO,
          subscriptionHistoryId: subHistory.id,
          currentPlan: CurrentPlan.ENTERPRISE,
          billingFrequency: InvoiceBillingFrequency.MONTHLY,
          amount: 99.99,
          startDate: new Date(),
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          totalAmount: 99.99,
          taxableAmount: 84.74,
          gstAmount: 15.25,
          netAmount: 99.99,
          status: InvoiceStatus.PAID,
          createdBy: adminUser.id,
          modifiedBy: adminUser.id,
        });
        await invoiceRepository.save(invoice);
      }

      let payment = await paymentRepository.findOne({ where: { tenantId: testTenant.id, invoiceNumber: invoice.invoiceNumber } });
      if (!payment) {
        payment = paymentRepository.create({
          tenantId: testTenant.id,
          invoiceNumber: invoice.invoiceNumber,
          subscriptionId: subHistory.id,
          paymentGateway: PaymentGateway.STRIPE,
          amount: 99.99,
          paymentMethodType: PaymentMethod.CARD,
          status: PaymentStatus.SUCCESSFUL,
          createdBy: adminUser.id,
          modifiedBy: adminUser.id,
        });
        await paymentRepository.save(payment);
      }

      // 11) Support Request
      let supportRequest = await supportRequestRepository.findOne({ where: { tenantId: testTenant.id, email: 'support@tenant.com' } });
      if (!supportRequest) {
        supportRequest = supportRequestRepository.create({
          tenantId: testTenant.id,
          tenantName: testTenant.tenantName,
          email: 'support@tenant.com',
          accessToken: crypto.randomBytes(20).toString('hex'),
          issueCategory: IssueCategory.SECURITY_ALERT,
          requestSummary: 'Unable to configure MFA',
          requestDuration: new Date(Date.now() + 24 * 60 * 60 * 1000),
          approvalStatus: ApprovalStatus.APPROVED,
          approvedBy: 'Super Admin',
          status: RequestStatus.ACTIVE,
          createdBy: testTenant.id,
          modifiedBy: testTenant.id,
        });
        await supportRequestRepository.save(supportRequest);
      }

      // 12) Notifications
      let notif = await notificationRepository.findOne({ where: { tenantId: testTenant.id, description: 'Welcome to your new dashboard!' } });
      if (!notif) {
        notif = notificationRepository.create({
          notificationType: NotificationType.INFO,
          tenantId: testTenant.id,
          tenantName: testTenant.tenantName,
          description: 'Welcome to your new dashboard!',
          isRead: false,
          isArchive: false,
        });
        await notificationRepository.save(notif);
      }

      // 13) Logs
      let auditLog = await auditLogRepository.findOne({ where: { tenantId: testTenant.id, description: 'Updated security policies' } });
      if (!auditLog) {
        auditLog = auditLogRepository.create({
          tenantId: testTenant.id,
          actorName: 'Super Admin',
          role: 'SUPERADMIN',
          module: 'Settings',
          targetObject: 'Tenant Config',
          description: 'Updated security policies',
          ipAddress: '127.0.0.1',
          location: 'New York, USA',
          status: AuditResult.SUCCESS,
          createdBy: testTenant.id,
        });
        await auditLogRepository.save(auditLog);
      }

      let dbChangeLog = await dbChangeLogRepository.findOne({ where: { tenantId: testTenant.id, affectedTable: 'tenants' } });
      if (!dbChangeLog) {
        dbChangeLog = dbChangeLogRepository.create({
          tenantId: testTenant.id,
          eventType: EventType.UPDATE,
          changeLevel: ChangeLevel.ROW,
          affectedTable: 'tenants',
          executedById: adminUser.id,
          executedByType: ExecutedByType.USER,
          executionStatus: ExecutionStatus.SUCCESS,
        });
        await dbChangeLogRepository.save(dbChangeLog);
      }

      // 14) Invoice Scheduler History
      let invoiceScheduler = await invoiceSchedulerHistoryRepository.findOne({ where: { tenantId: testTenant.id, scheduleName: 'Monthly Billing' } });
      if (!invoiceScheduler) {
        invoiceScheduler = invoiceSchedulerHistoryRepository.create({
          tenantId: testTenant.id,
          invoiceHistoryId: invoice.invoiceNumber,
          planId: enterprisePlan.planId,
          scheduleName: 'Monthly Billing',
          frequency: SchedulerBillingFrequency.MONTHLY,
          startDate: new Date(),
          nextRun: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          status: SchedulerStatus.ACTIVE,
          createdBy: adminUser.id,
          modifiedBy: adminUser.id,
        });
        await invoiceSchedulerHistoryRepository.save(invoiceScheduler);
      }

      // 15) Invoice Status Log
      let statusLog = await invoiceStatusLogRepository.findOne({ where: { invoiceHistoryId: invoice.invoiceNumber } });
      if (!statusLog) {
        statusLog = invoiceStatusLogRepository.create({
          invoiceHistoryId: invoice.invoiceNumber,
          oldStatus: LogInvoiceStatus.AWAITING,
          newStatus: LogInvoiceStatus.PAID,
          changeSource: StatusChangeSource.SYSTEM,
          createdBy: adminUser.id,
          modifiedBy: adminUser.id,
        });
        await invoiceStatusLogRepository.save(statusLog);
      }

      // Re-enable foreign key constraints
      await queryRunner.query(`SET session_replication_role = 'origin';`);

      await queryRunner.commitTransaction();
      console.log('SuperAdmin seeding completed successfully!');
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    }
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  } finally {
    await queryRunner.release();
    await AppDataSource.destroy();
  }
}

main();
