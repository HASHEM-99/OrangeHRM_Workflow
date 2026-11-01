# Needs-review questions: findings from OrangeHRM OS 5.9 source

- **Source:** github.com/orangehrm/orangehrm, tag `v5.9` (commit `56e23b3b09e7af29317a0943523b825843fff527`). It was read from a shallow clone of the tag. Every line number below was taken from that checkout.
- **Live demo:** not contacted. The only live observation used here is the `[1, 1]` value for J, which the coordinator supplied.
- **Date:** 2026-10-29
- **Link base:** `https://github.com/orangehrm/orangehrm/blob/v5.9/`
- **Status labels:**
  - **Proven (source):** the code at the tag shows the behaviour directly.
  - **Partially proven:** some of the behaviour depends on code outside the repo (for example the `@ohrm/oxd` package or Symfony vendor code), or on runtime configuration.
  - **Not found:** a search turned up nothing. The search terms are listed.
- **Secrets:** `Login.vue` contains literal demo credentials. They are redacted in the quotes below.

---

## A. Termination vs login, user status and password reset

**Answer: Proven (source).**
- Terminating an employee does **not** change `ohrm_user.status`. The termination API only saves the termination record.
- Login is refused with the message **"Employee is terminated"** (`error: employee_terminated`).
- A disabled user is refused with **"Account disabled"** (`error: user_disabled`).
- Both checks run only after the username and password have matched. A wrong password always gives **"Invalid credentials"**.
- Password reset never shows these messages. It silently skips disabled and terminated users and always redirects to `auth/sendPasswordReset`.

### Termination does not touch the user status
- [EmployeeTerminationAPI.php#L183-L201](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmPimPlugin/Api/EmployeeTerminationAPI.php#L183-L201): `create()` builds an `EmployeeTerminationRecord`, calls `$employee->setEmployeeTerminationRecord(...)`, then `saveEmployee($employee)`. It has no user or status call.
- Every non-test `->setStatus(` call on a `User` is listed below. None of them is triggered by termination.
  - [UserAPI.php#L284-L292](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/UserAPI.php#L284-L292): `$user->setStatus($status);`, taken from the Admin > Users request body.
  - [LDAPSyncService.php#L187](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmLDAPAuthenticationPlugin/Service/LDAPSyncService.php#L187), and also lines 203, 239 and 283: LDAP sync only.
- A search for `EmployeeTerminationRecord` outside PIM found only read-side checks (Auth, models and reports) and a registration telemetry processor (`RegistrationEmployeeTerminationEventProcessor.php`). Nothing writes the user status.

### Where login is refused
- [AuthenticationException.php#L69-L96](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Exception/AuthenticationException.php#L69-L96):
  ```php
  return new self(self::EMPLOYEE_NOT_ASSIGNED, 'Employee not assigned');   // L71
  return new self(self::EMPLOYEE_TERMINATED, 'Employee is terminated');    // L79
  return new self(self::USER_DISABLED, 'Account disabled');                // L87
  return new self(self::INVALID_CREDENTIALS, 'Invalid credentials');       // L95
  ```
  [L58-L64](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Exception/AuthenticationException.php#L58-L64): `normalize()` returns `['error' => name, 'message' => transBySource(message)]`.
- [AuthenticationService.php#L41-L57](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Service/AuthenticationService.php#L41-L57):
  ```php
  if (!$user->getStatus()) { throw AuthenticationException::userDisabled(); }
  elseif ($user->getEmpNumber() === null) { throw AuthenticationException::employeeNotAssigned(); }
  elseif ($user->getEmployee()->getEmployeeTerminationRecord() instanceof EmployeeTerminationRecord) {
      throw AuthenticationException::employeeTerminated(); }
  ```
- These checks only run after the password has matched:
  - [UserService.php#L198-L213](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/UserService.php#L198-L213): `getCredentials()` returns `null` unless `checkPasswordHash()` succeeds.
  - [UserDao.php#L47-L57](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Dao/UserDao.php#L47-L57): the lookup excludes deleted users and users with no password.
  - Call chain: [LocalAuthProvider.php#L56-L61](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Auth/LocalAuthProvider.php#L56-L61), then `setCredentials()`, then `setCredentialsForUser()`.
- How the message reaches the login page:
  1. [ValidateController.php#L94-L114](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Controller/ValidateController.php#L94-L114) catches the `AuthenticationException`, adds `FLASH_LOGIN_ERROR` with `$e->normalize()`, and redirects to `auth_login`. If the provider returns false, it throws `invalidCredentials()` (L104-L106).
  2. [LoginController.php#L67-L75](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Controller/LoginController.php#L67-L75) passes the flash to the component as the `error` prop.
  3. [Login.vue#L26-L31](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAuthenticationPlugin/pages/Login.vue#L26-L31) shows `<oxd-alert :message="error?.message || ''" type="error">`.
- Sessions that are already open are cut off on the next request. [AuthenticationSubscriber.php#L81-L99](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Subscriber/AuthenticationSubscriber.php#L81-L99) calls `resolveAuthenticatedUserException()` ([L203-L222](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Subscriber/AuthenticationSubscriber.php#L203-L222)), which checks deleted or disabled ("Account disabled"), then no employee, then terminated ("Employee is terminated"). It then calls `logoutCurrentSession()` ([L261-L271](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Subscriber/AuthenticationSubscriber.php#L261-L271)), which invalidates the session and flashes the same error. So a terminated employee or a disabled user who is already logged in is logged out on their next page or API call.

### Password reset
- [RequestResetPasswordController.php#L53-L65](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Controller/RequestResetPasswordController.php#L53-L65): the redirect is always `auth/sendPasswordReset`. It becomes `auth/sendPasswordResetFailure` only if a user was found and logging the request failed.
- [ResetPasswordService.php#L125-L163](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Service/ResetPasswordService.php#L125-L163): `searchForUserRecord()` returns `null` and only writes a log entry in these cases:
  - no user
  - disabled user: `"Reset Password: User account `$username` disabled"`
  - no employee
  - terminated employee: `"Reset Password: Employee: `$empNumber` terminated"`
  - no work email

  The user sees no message.
- [ResetPasswordService.php#L248-L259](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Service/ResetPasswordService.php#L248-L259): `validateUser()` returns `null` for a terminated employee. It is called from `validateUrl()` ([L265-L295](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Service/ResetPasswordService.php#L265-L295)). [ResetPasswordController.php#L62-L65](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Controller/ResetPasswordController.php#L62-L65) then throws `invalidResetCode()`, with the message "Invalid password reset code".

---

## B. Pay grade and membership name length

**Answer: Proven (source).** The limits differ by layer:

| Field | Vue | API | DB column | Doctrine |
|---|---|---|---|---|
| Pay grade name | 50 | 100 | `varchar(60)`, unique | 60 |
| Membership name | 50 | 100 | `varchar(100)` | 100 |

No V4 or V5 migration changes either column.

### Vue
- [AddPayGrade.vue#L91-L95](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/payGrade/AddPayGrade.vue#L91-L95): `name: [required, this.payGradeUniqueValidation, shouldNotExceedCharLength(50)]`
- [EditPayGrade.vue#L106-L110](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/payGrade/EditPayGrade.vue#L106-L110): `required`, then the unique validator, then `shouldNotExceedCharLength(50)` (L109).
- [SaveQualificationMembership.vue#L90-L94](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/qualificationMembership/SaveQualificationMembership.vue#L90-L94): `name: [required, shouldNotExceedCharLength(50), this.membershipUniqueValidation]`
- [EditQualificationMembership.vue#L98-L101](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/qualificationMembership/EditQualificationMembership.vue#L98-L101): `required`, then `shouldNotExceedCharLength(50)` (L100), then the unique validator.

### API
- [PayGradeAPI.php#L46](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/PayGradeAPI.php#L46): `PARAM_RULE_NAME_MAX_LENGTH = 100`
- [PayGradeAPI.php#L298-L306](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/PayGradeAPI.php#L298-L306): `Rules::LENGTH [null, 100]` plus `Rules::ENTITY_UNIQUE_PROPERTY [PayGrade::class, 'name', ...]`
- [MembershipAPI.php#L44](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/MembershipAPI.php#L44): `PARAM_RULE_NAME_MAX_LENGTH = 100`
- [MembershipAPI.php#L285-L292](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/MembershipAPI.php#L285-L292): `LENGTH [null, 100]` plus `ENTITY_UNIQUE_PROPERTY [Membership::class, 'name', ...]`

### Database
- [V3_3_3/dbscript-1.sql#L381-L385](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L381-L385): ``create table `ohrm_pay_grade` ( ... `name` varchar(60) default null unique, ...``
- [V3_3_3/dbscript-1.sql#L968-L972](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L968-L972): ``create table `ohrm_membership` ( ... `name` varchar(100) not null, ...`` This column has no unique constraint.
- Searching later migrations:
  - Terms searched across all `installer/Migration/V4_*` and `V5_*` files (PHP, SQL and YAML): `ohrm_pay_grade`, `ohrm_membership`, `pay_grade` and `membership`.
  - The only schema change found is to the **currency** table, not the name column: [V5_8_0/Migration.php#L75](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_8_0/Migration.php#L75) runs `changeColumn('ohrm_pay_grade_currency', 'currency_id', ...)`.
  - The other hits are lang strings, translations, report display-field renames ([V5_0_0_beta/Migration.php#L231-L237](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_0_0_beta/Migration.php#L231-L237)) and screen permissions.
  - **Neither name column is changed.**
- A fresh install runs V3_3_3 ("From beginning to `3.3.3`") and then every later migration in order. See [AppSetupUtility.php#L39-L77](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Util/AppSetupUtility.php#L39-L77).

### Doctrine entities
- [entity/PayGrade.php#L44](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/entity/PayGrade.php#L44): `@ORM\Column(name="name", type="string", length=60, nullable=true)`. This matches the DB.
- [entity/Membership.php#L44](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/entity/Membership.php#L44): `@ORM\Column(name="name", type="string", length=100)`

### What this means for testing
- **Assumption:** a pay grade name of 61 to 100 characters sent straight to the API passes validation but exceeds `varchar(60)`. What happens next depends on the MySQL `sql_mode`. Strict mode gives a DB error, which the API maps to 500 "Unexpected Error Occurred" (see F). Non-strict mode silently truncates the name. The UI cannot reach this case because it stops at 50 characters.

---

## C. Location name uniqueness

**Answer: Proven (source).**
- The "Already exists" message comes from a debounced call to the generic **server validation endpoint** `GET /api/v2/core/validation/unique` (`entityName=Location`, `attributeName=name`). The form does not compare against a list it fetched itself.
- `LocationAPI` has **no** uniqueness rule, and the DAO doesn't check either.
- There is **no unique index** on `ohrm_location.name`, either in the base schema or in any migration.
- So duplicates are blocked only in the UI. A direct API POST or PUT can create a duplicate name.

### Vue
- [SaveLocation.vue#L172-L177](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/location/SaveLocation.vue#L172-L177): `useServerValidation(http)`, then `createUniqueValidator('Location', 'name')`.
- [SaveLocation.vue#L189-L200](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/location/SaveLocation.vue#L189-L200):
  - `name: [required, shouldNotExceedCharLength(100), this.locationUniqueValidation]`
  - other limits: province 50, city 50, address 250, zip 30, phone 30
- [EditLocation.vue#L168-L175](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/location/EditLocation.vue#L168-L175): `createUniqueValidator('Location', 'name', { entityId: props.locationId })`. The record being edited is excluded from the check.
- [useServerValidation.ts#L49-L94](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/core/util/composable/useServerValidation.ts#L49-L94):
  ```ts
  if (value.trim()) { http.request({ method: 'GET', url: '/api/v2/core/validation/unique',
      params: { value, entityName, attributeName, entityId, matchByField, matchByValue } })
  ... if (data.valid === true) resolve(true) else resolve(translate(validationOptions.translateKey ?? 'general.already_exists'))
  ```
  The call is debounced by 500 ms ([L45](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/core/util/composable/useServerValidation.ts#L45)). It sends the **untrimmed** value. Pay Grade and Membership use the same mechanism.
- The English message is [V5_0_0/lang-string/general.yaml#L132-L133](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_0_0/lang-string/general.yaml#L132-L133): `value: 'Already exists'`, `unitId: already_exists`.

### Server side
- [ValidationUniqueAPI.php#L46-L68](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/Api/Rest/ValidationUniqueAPI.php#L46-L68): the allow-list includes `'Location' => ['attributeName' => ['name']]`.
- [ValidationUniqueAPI.php#L179-L203](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/Api/Rest/ValidationUniqueAPI.php#L179-L203): returns `{valid: bool}`.
- The route is [orangehrmCorePlugin/config/routes.yaml#L34](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/config/routes.yaml#L34).
- [ValidationUniqueDao.php#L33-L50](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/Dao/ValidationUniqueDao.php#L33-L50): DQL `entity.name = :value`, plus `entity.id <> :id` when `entityId` is given, and returns `count == 0`.
  - **Assumption:** whether the match is case-sensitive depends on the DB collation, and the default `utf8` collation is case-insensitive. This hasn't been verified.
- [LocationAPI.php#L312-L319](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/LocationAPI.php#L312-L319): the name rule is only `STRING_TYPE` plus `LENGTH [null, 100]` (`PARAM_RULE_NAME_MAX_LENGTH = 100`, [L66](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/LocationAPI.php#L66)). There is **no** `ENTITY_UNIQUE_PROPERTY`, unlike PayGradeAPI and MembershipAPI in B. Grepping "unique" in LocationAPI, LocationService and LocationDao found only an unrelated `array_unique` at LocationService L137.
- [LocationDao.php#L210-L214](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Dao/LocationDao.php#L210-L214): `saveLocation()` just calls `persist`.

### Database
- [V3_3_3/dbscript-1.sql#L322-L334](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L322-L334): `` `name` varchar(110) not null ``. The only key is the primary key.
- The entity matches: [entity/Location.php#L49](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/entity/Location.php#L49) has `length=110`. There is no `UniqueConstraint`.
- `ohrm_location` appears in no V4 or V5 migration file. The searches were `grep -rn "ohrm_location"` over `V4_*` and `V5_*`, plus a quoted-table-name search over all migration PHP files.

---

## D. Delete confirmation and in-use checks

**Answer: Proven (source).**
- The shared dialog reads **"Are you Sure?"** above **"The selected record will be permanently deleted. Are you sure you want to continue?"**, with the buttons **"No, Cancel"** and **"Yes, Delete"**.
- None of the 11 Admin entities is checked for being in use before deletion, by the API, the service or the DAO, and no warning is shown.
- Each one is deleted with a bulk DQL `DELETE ... WHERE id IN (:ids)`. Subunits use a nested-set node delete.
- Whatever happens to dependent records comes from the DB foreign keys: `ON DELETE CASCADE` or `SET NULL`.
- Admin has no "in use" message. The generic "Cannot be deleted" toast exists, but Admin uses it only on the System Users page (see H and J).

### The dialog
- [DeleteConfirmationDialog.vue#L27-L48](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/core/components/dialogs/DeleteConfirmationDialog.vue#L27-L48):
  ```vue
  <oxd-text type="card-title">{{ $t('general.are_you_sure') }}</oxd-text>
  {{ message || $t('general.delete_confirmation_message') }}
  <oxd-button :label="$t('general.no_cancel')" display-type="ghost" .../>
  <oxd-button :label="$t('general.yes_delete')" icon-name="trash" display-type="label-danger" .../>
  ```
- English values from [V5_0_0/lang-string/general.yaml](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_0_0/lang-string/general.yaml):
  - [L741](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_0_0/lang-string/general.yaml#L741-L742) `'Are you Sure?'`
  - [L744](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_0_0/lang-string/general.yaml#L744-L745) `'The selected record will be permanently deleted. Are you sure you want to continue?'`
  - [L537](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_0_0/lang-string/general.yaml#L537-L538) `'No, Cancel'`
  - [L747](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_0_0/lang-string/general.yaml#L747-L748) `'Yes, Delete'`
  - No later migration changes these keys. Migration PHP files were searched for `are_you_sure`, `delete_confirmation_message`, `yes_delete` and `no_cancel`.
- Every Admin list page uses `<delete-confirmation ref="deleteDialog"></delete-confirmation>` **without** a `message` prop, so all of them show the default text. Examples:
  - [PayGrade.vue#L62](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/payGrade/PayGrade.vue#L62)
  - [LocationList.vue#L110](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/location/LocationList.vue#L110)
  - [OrgStructure.vue#L138](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/orgStructure/OrgStructure.vue#L138)
  - [SystemUser.vue#L110](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/systemUser/SystemUser.vue#L110)
  - the same pattern in EmploymentStatus, JobCategory, Skill, Education, License, Language, Membership and WorkShift

### API, service and DAO (no in-use check anywhere)
Each API `delete()` only filters to existing ids and throws a 404 if none remain. The service then passes straight through to the DAO.

| Entity | API `delete()` | DAO delete | FK effect on dependents (base schema `V3_3_3/dbscript-1.sql`) |
|---|---|---|---|
| PayGrade | [PayGradeAPI#L160-L168](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/PayGradeAPI.php#L160-L168) | [PayGradeDao#L222-L229](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Dao/PayGradeDao.php#L222-L229) | `hs_hr_emp_basicsalary.sal_grd_code` **ON DELETE CASCADE**, so employee salary rows are deleted ([L1685-L1687](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L1685-L1687)). `ohrm_pay_grade_currency` also cascades ([L1565-L1567](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L1565-L1567)). |
| Skill | [SkillAPI#L345-L353](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/SkillAPI.php#L345-L353) | [SkillDao#L71-L78](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Dao/SkillDao.php#L71-L78) | `hs_hr_emp_skill` CASCADE ([L1633-L1635](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L1633-L1635)) |
| Education | [EducationAPI#L313-L321](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/EducationAPI.php#L313-L321) | [EducationDao#L117-L124](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Dao/EducationDao.php#L117-L124) | `ohrm_emp_education` CASCADE ([L1649-L1651](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L1649-L1651)) |
| License | [LicenseAPI#L311-L319](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/LicenseAPI.php#L311-L319) | [LicenseDao#L100-L107](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Dao/LicenseDao.php#L100-L107) | `ohrm_emp_license` CASCADE ([L1625-L1627](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L1625-L1627)) |
| Language | [LanguageAPI#L312-L320](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/LanguageAPI.php#L312-L320) | [LanguageDao#L115-L123](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Dao/LanguageDao.php#L115-L123) | `hs_hr_emp_language` CASCADE ([L1705-L1707](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L1705-L1707)) |
| Membership | [MembershipAPI#L312-L320](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/MembershipAPI.php#L312-L320) | [MembershipDao#L114-L121](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Dao/MembershipDao.php#L114-L121) | `hs_hr_emp_member_detail` CASCADE ([L1665-L1667](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L1665-L1667)) |
| Location | [LocationAPI#L397-L405](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/LocationAPI.php#L397-L405) | [LocationDao#L223-L231](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Dao/LocationDao.php#L223-L231) | `hs_hr_emp_locations` CASCADE ([L1732-L1736](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L1732-L1736)) |
| EmploymentStatus | [EmploymentStatusAPI#L324-L332](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/EmploymentStatusAPI.php#L324-L332) | [EmploymentStatusDao#L70-L77](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Dao/EmploymentStatusDao.php#L70-L77) | `hs_hr_employee.emp_status` **SET NULL** ([L1593-L1595](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L1593-L1595)). `hs_hr_jobtit_empstat` CASCADE ([L1577-L1579](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L1577-L1579)). |
| JobCategory | [JobCategoryAPI#L333-L341](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/JobCategoryAPI.php#L333-L341) | [JobCategoryDao#L99-L106](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Dao/JobCategoryDao.php#L99-L106) | `hs_hr_employee.eeo_cat_code` SET NULL ([L1597-L1599](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L1597-L1599)) |
| Subunit | [SubunitAPI#L406-L416](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/SubunitAPI.php#L406-L416) | [CompanyStructureDao#L59-L62](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Dao/CompanyStructureDao.php#L59-L62) runs `$subunit->getNode()->delete()` (nested set; see note) | `hs_hr_employee.work_station` SET NULL ([L1581-L1583](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L1581-L1583)). V5.9 adds `ohrm_workspace_notification_registration_subunit` CASCADE ([V5_9_0/Migration.php#L90-L98](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_9_0/Migration.php#L90-L98)). |
| WorkShift | [WorkShiftAPI#L286-L295](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/WorkShiftAPI.php#L286-L295) | [WorkShiftDao#L200-L207](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Dao/WorkShiftDao.php#L200-L207) | `ohrm_employee_work_shift` CASCADE ([L1728-L1730](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L1728-L1730)) |

**Service pass-throughs**, each a single `return $this->get...Dao()->delete...($ids)` with no check:
- [PayGradeService#L199-L202](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/PayGradeService.php#L199-L202)
- [SkillService#L78-L81](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/SkillService.php#L78-L81)
- [EducationService#L115-L118](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/EducationService.php#L115-L118)
- [LicenseService#L116-L119](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/LicenseService.php#L116-L119)
- [LanguageService#L114-L117](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/LanguageService.php#L114-L117)
- [MembershipService#L106-L109](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/MembershipService.php#L106-L109)
- [LocationService#L161-L164](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/LocationService.php#L161-L164)
- [EmploymentStatusService#L79-L82](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/EmploymentStatusService.php#L79-L82)
- [JobCategoryService#L100-L103](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/JobCategoryService.php#L100-L103)
- [CompanyStructureService#L92-L95](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/CompanyStructureService.php#L92-L95)

**Search for an "in use" message.** These patterns were searched in the Admin plugin PHP, the Admin Vue pages, and the V5 `admin.yaml` and `general.yaml` lang strings: `in use|in_use|being used|currently assigned|cannot be deleted|cannot_be_deleted`.
- The only hit is the generic `general.cannot_be_deleted` = **'Cannot be deleted'** ([general.yaml#L819-L820](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_0_0/lang-string/general.yaml#L819-L820)).
- It is shown by `$toast.cannotDelete()` ([toaster.ts#L216-L220](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/core/plugins/toaster/toaster.ts#L216-L220)).
- In Admin, the only caller is [SystemUser.vue#L315](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/systemUser/SystemUser.vue#L315).
- By contrast, PIM **does** inject in-use ids for Termination Reasons, Reporting Methods and Custom Fields, through the `unselectable-ids` prop:
  - [TerminationReasonController.php#L53](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmPimPlugin/Controller/TerminationReasonController.php#L53)
  - [ReportingMethodController.php#L53](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmPimPlugin/Controller/ReportingMethodController.php#L53)
  - [CustomFieldController.php#L91](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmPimPlugin/Controller/CustomFieldController.php#L91)

  No Admin entity in this list gets that treatment.

**Note (Assumption):** with the Doctrine nested-set extension, `getNode()->delete()` normally also removes the node's descendants. The nested-set library is vendor code and wasn't read, so this is not verified from source.

---

## E. Password policy

**Answer: Proven (source).**
- The defaults are set in **V5_4_0**:

  | Setting | Default |
  |---|---|
  | min length | 8 |
  | uppercase | 1 |
  | lowercase | 1 |
  | numbers | 1 |
  | special characters | 1 |
  | required strength | `strong` |
  | spaces allowed | `false` |

- Enforcement (`on`) was carried over from V4_1.
- The API **rejects** a password that doesn't meet the policy, so a special character is **required** when `min_special_characters = 1`. It is a hard rule, not just input to the strength meter.
- Admin > Users create and update enforce it through `Rules::PASSWORD`. The Vue form gets the same check from a public POST endpoint.
- No GET endpoint or injected prop exposes the configured policy values. The client learns about the policy only from the messages returned by `POST /api/v2/auth/public/validation/password`.

### Defaults (migrations)
- [V5_4_0/Migration.php#L73-L79](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_4_0/Migration.php#L73-L79):
  ```php
  setConfigValue('auth.password_policy.min_password_length', '8');
  setConfigValue('auth.password_policy.min_uppercase_letters', '1');
  setConfigValue('auth.password_policy.min_lowercase_letters', '1');
  setConfigValue('auth.password_policy.min_numbers_in_password', '1');
  setConfigValue('auth.password_policy.min_special_characters', '1');
  setConfigValue('auth.password_policy.default_required_password_strength', 'strong');
  setConfigValue('auth.password_policy.is_spaces_allowed', 'false');
  ```
- [V5_4_0/Migration.php#L149-L179](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_4_0/Migration.php#L149-L179) moves the old `authentication.*` keys to `auth.password_policy.enforce_password_strength` and `default_required_password_strength`.
- [V4_1/Migration.php#L43-L44](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V4_1/Migration.php#L43-L44) set `authentication.enforce_password_strength = 'on'` and `default_required_password_strength = 'strong'`. A fresh install runs every migration in order ([AppSetupUtility.php#L39-L77](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Util/AppSetupUtility.php#L39-L77)), so it ends up with enforcement `on`.
- The key constants are in [ConfigService.php#L56-L64](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/Service/ConfigService.php#L56-L64). `MAX_PASSWORD_LENGTH = 64` is a constant, not a config value.

### Server enforcement
- **Admin user API:**
  - [UserAPI.php#L66](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/UserAPI.php#L66): max length is 64.
  - [L325-L333](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/UserAPI.php#L325-L333): `new Rule(Rules::PASSWORD, [!isSocialMediaAuthEnable() && $passwordConstructorOption])`. The policy check is skipped when social-media (OpenID) auth is enabled, or on update when `changePassword` is false ([L445-L448](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/UserAPI.php#L445-L448)).
- [Rules/Password.php#L39-L55](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/Api/V2/Validator/Rules/Password.php#L39-L55) is valid only when `checkPasswordPolicies()` returns no messages. Otherwise the request fails with a 422. This rule does **not** depend on `enforce_password_strength`.
- **PasswordStrengthService:**
  - [L54](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Service/PasswordStrengthService.php#L54): `SPECIAL_CHARACTER_REGEX = '/[@#\\\/\-!$%^&*()_+|~=`{}\[\]:";\'<>?,.]/'`
  - [L230-L238](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Service/PasswordStrengthService.php#L230-L238): `checkMinSpecialCharacters()`
  - [L254-L264](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Service/PasswordStrengthService.php#L254-L264): the strength threshold. `strong` requires a strength of at least 3.
  - [L272-L307](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Service/PasswordStrengthService.php#L272-L307): `checkPasswordPolicies()` returns one message per failed rule, in this order: min length, max length, lowercase, uppercase, numbers, special characters, spaces. It adds "could be guessable" only when every other rule passed but the strength is below the required level.
  - [L314-L325](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Service/PasswordStrengthService.php#L314-L325): `isValidPassword()`
- **At login:**
  - [LocalAuthProvider.php#L62-L82](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Auth/LocalAuthProvider.php#L62-L82): when `enforce_password_strength === 'on'`, a user whose stored password fails the policy is sent to the weak-password reset flow (`PasswordEnforceException`, `password_not_strong`).
- **Message strings** ([V5_4_0/lang-string/auth.yaml](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_4_0/lang-string/auth.yaml)):
  - [L3](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_4_0/lang-string/auth.yaml#L3-L4): "Should have at least # characters"
  - [L18](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_4_0/lang-string/auth.yaml#L18-L19): "Your password must contain minimum 1 special character"
  - [L24](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_4_0/lang-string/auth.yaml#L24-L25): "Your password meets the minimum requirements, but it could be guessable"

### Vue form
- [PasswordInput.vue#L99-L106](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/core/components/inputs/PasswordInput.vue#L99-L106): the password rules are required (when needed), `shouldNotExceedCharLength(64)`, and `promiseDebounce(this.validatePassword, 500)`. The strength meter is `password-strength-indicator` (L25-L29).
- The hint text is `general.password_strength_message` ([general.yaml#L477](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_0_0/lang-string/general.yaml#L477)): "For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers".
- [usePasswordPolicy.ts#L31-L59](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/core/util/composable/usePasswordPolicy.ts#L31-L59): `POST /api/v2/auth/public/validation/password`. It shows the **first** message as the field error and uses `meta.strength` to drive the meter.
- [PasswordStrengthValidationAPI.php#L97-L116](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/PublicApi/PasswordStrengthValidationAPI.php#L97-L116) returns `{data:{messages:[...]}, meta:{strength}}`. The strength is capped at `BETTER` whenever there are messages. The route is POST only ([routes.yaml#L5-L10](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/config/routes.yaml#L5-L10)).

### Read-only exposure of the policy: not found
- The `ConfigService::KEY_MIN_*`, `KEY_DEFAULT_PASSWORD_STRENGTH` and `KEY_ENFORCE_PASSWORD_STRENGTH` constants are read only in `PasswordStrengthService` (L82, L100, L110, L120, L130, L140 and L150) and in `LocalAuthProvider` (L64).
- No controller adds them as a Vue prop, and no GET API returns them.
- The search was for `KEY_MIN_PASSWORD_LENGTH|KEY_MIN_SPECIAL|password_policy|KEY_DEFAULT_PASSWORD_STRENGTH|KEY_ENFORCE_PASSWORD` across `src/plugins`, excluding tests.
- The only way to learn the policy read-only is to infer it from the messages of the public POST validation endpoint. That endpoint does not write anything.

---

## F. Error envelope: `401` as a number vs `"404"`/`"422"` as strings

**Answer: Proven (source).** Two different pieces of code build the error JSON:
- The REST controller catch blocks hard-code the status as **string literals** (`'404'`, `'422'`, `'400'`, `'500'`, `'501'`).
- The authentication and authorization subscribers pass the Symfony **integer constants** (`Response::HTTP_UNAUTHORIZED` = 401, `Response::HTTP_FORBIDDEN` = 403).

`formatError()` is a plain `json_encode`, so it keeps whichever type it was given.

- [Api/V2/Response.php#L78-L81](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/Api/V2/Response.php#L78-L81): `public static function formatError($error): string { return json_encode($error, true); }`
- Strings, in [AbstractRestController.php#L164-L240](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/Controller/Rest/V2/AbstractRestController.php#L164-L240):
  ```php
  catch (RecordNotFoundException $e) { ... ['error' => ['status' => '404', 'message' => $e->getMessage()]] ... setStatusCode(404);
  catch (InvalidParamException $e)  { ... ['error' => ['status' => '422', 'message' => ..., 'data' => $e->getNormalizedErrorBag()]] ... setStatusCode(422);
  // also '501' (L197), '400' (L209), '500' (L226, L236)
  ```
- Integer, for 401, in [AuthenticationSubscriber.php#L117-L131](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Subscriber/AuthenticationSubscriber.php#L117-L131):
  ```php
  if ($this->getControllerInstance($event) instanceof AbstractRestController) {
      $message = 'Session expired';
      $response->setContent(\OrangeHRM\Core\Api\V2\Response::formatError(
          ['error' => ['status' => Response::HTTP_UNAUTHORIZED, 'message' => $message]]));
      $response->setStatusCode(Response::HTTP_UNAUTHORIZED);
  ```
  `Response` here is `OrangeHRM\Framework\Http\Response` ([AuthenticationSubscriber.php#L38](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Subscriber/AuthenticationSubscriber.php#L38)), which extends Symfony's `HttpFoundation\Response` ([lib/framework/Http/Response.php#L22-L25](https://github.com/orangehrm/orangehrm/blob/v5.9/src/lib/framework/Http/Response.php#L22-L25)). The integer constant `HTTP_UNAUTHORIZED = 401` comes from Symfony and is vendor code (Documented).
- Integer, for 403, in [ApiAuthorizationSubscriber.php#L82-L101](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/Subscriber/ApiAuthorizationSubscriber.php#L82-L101): `$code = Response::HTTP_FORBIDDEN; ... ['error' => ['status' => $code, 'message' => 'Unauthorized']]`. **Inference:** a 403 response should therefore also carry a numeric `"status": 403`.
- Note: the 401 message is `'Session expired'` with a lowercase "e". The login-page flash in A uses `'Session Expired'` ([AuthenticationException.php#L135](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Exception/AuthenticationException.php#L135)).

---

## G. Demo mode

**Answer: Proven (source) for the mechanism; Partially proven for detecting it on the live site.**
- Demo mode is a **compile-time PHP class constant**, `Config::PRODUCT_MODE`, which ships as `MODE_DEV` at the v5.9 tag. It is not a DB config key or an environment variable. A demo deployment has to edit `lib/config/Config.php` to `'demo'`.
- What it changes:
  1. It protects the **default admin**, meaning the first user with `created_by IS NULL` and a password, from deletion in Admin > Users.
  2. It protects that admin's employee from deletion in PIM.
  3. `saveSystemUser()` silently skips saving any user whose `created_by` is NULL. That covers seed and installer users, so for example their password or status can't be changed.
  4. The login page shows a demo-credentials box.
- Read-only detection: the login page HTML carries `:is-demo-mode="true"`, and the System Users page carries `:unselectable-ids` (see J). No API field or header was found.

### Configuration
- [lib/config/Config.php#L48-L57](https://github.com/orangehrm/orangehrm/blob/v5.9/src/lib/config/Config.php#L48-L57):
  ```php
  public const MODE_DEV = 'dev'; public const MODE_PROD = 'prod'; public const MODE_TEST = 'test';
  public const MODE_DEMO = 'demo'; public const MODE_TRIAL = 'trial';
  ...
  public const PRODUCT_MODE = self::MODE_DEV;
  ```
- The search `grep -i demo` over `src/plugins`, `src/lib` and `src/config` found no env or config-key override. Every use compares against the constant.

### Effects
- [UserService.php#L78-L82](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/UserService.php#L78-L82): `if ((Config::PRODUCT_MODE === Config::MODE_DEMO && is_null($user->getCreatedBy()))) { return $user; }` This is a silent no-op save.
- [UserService.php#L251-L264](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/UserService.php#L251-L264): `getUndeletableUserIds()`. See J.
- [UserDao.php#L268-L276](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Dao/UserDao.php#L268-L276): `getDefaultAdminUser()` finds the first user where `createdBy IS NULL AND userPassword IS NOT NULL`.
- [EmployeeService.php#L334-L342](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmPimPlugin/Service/EmployeeService.php#L334-L342): `getUndeletableEmpNumbers()` returns the current user's employee, plus the default admin's employee in demo mode.
- Login page:
  - [LoginController.php#L94](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Controller/LoginController.php#L94): `new Prop('is-demo-mode', Prop::TYPE_BOOLEAN, Config::PRODUCT_MODE === Config::MODE_DEMO)`
  - [Login.vue#L32-L39](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAuthenticationPlugin/pages/Login.vue#L32-L39): `<oxd-sheet v-if="isDemoMode" class="orangehrm-demo-credentials">` with literal text `Username : [REDACTED]` and `Password : [REDACTED]`.
- A related mode, `MODE_TRIAL`, is injected as `IS_TRIAL_MODE` into every Vue page ([VueControllerHelper.php#L158](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/Helper/VueControllerHelper.php#L158)). No equivalent global flag exists for demo mode.

### Read-only detection from the client
- Props are rendered into the page HTML as JSON:
  - [Prop.php#L106-L109](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/Vue/Prop.php#L106-L109): `return json_encode($this->rawValue);`
  - [no_header.html.twig#L24-L27](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/templates/no_header.html.twig#L24-L27): `:{{ prop.getName() }}="{{ prop.getValue() }}"`. This is the template the login page uses, set in [LoginController.php#L107](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Controller/LoginController.php#L107).
  - [vue.html.twig#L47-L50](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/templates/vue.html.twig#L47-L50): the same pattern for authenticated pages.
- So the GET `/auth/login` HTML contains `:is-demo-mode="true"` in demo mode and `"false"` otherwise. The visible credentials box is the same signal.
- A second indicator is `:unselectable-ids` on `/admin/viewSystemUsers` (J).
- No API response field or HTTP header that exposes demo mode was found. Every `MODE_DEMO` reference in the repo is listed above.
- **Partially proven:** the live value was not fetched, because this task does not contact the demo.

---

## H. UI details

### H1. System Users: delete on your own row and on the default admin
**Answer: Proven (source) for the trash icon; Partially proven for the checkbox.**
- The trash icon is **neither hidden nor disabled** on any row. Clicking it on a protected row shows the error toast **"Cannot be deleted"**, and no confirmation dialog opens.
- The protected rows are your own row always, plus the default admin in demo mode (see J).
- For those rows the row's checkbox gets `isSelectable: false`. How `@ohrm/oxd` 2.0.3 renders that is outside this repo.
- [SystemUser.vue#L255-L276](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/systemUser/SystemUser.vue#L255-L276): the actions column always defines a `delete` (trash) and an `edit` (pencil-fill) action. There is no per-row condition.
- [SystemUser.vue#L310-L322](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/systemUser/SystemUser.vue#L310-L322):
  ```js
  onClickDelete(item) {
    const isSelectable = this.unselectableIds.findIndex((id) => id == item.id);
    if (isSelectable > -1) { return this.$toast.cannotDelete(); }
    this.$refs.deleteDialog.showDialog().then(...)
  ```
- [SystemUser.vue#L158-L175](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/systemUser/SystemUser.vue#L158-L175): the normalizer sets `isSelectable: selectable === -1` on each row.
- The toast is [toaster.ts#L216-L220](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/core/plugins/toaster/toaster.ts#L216-L220): title `general.error`, message `general.cannot_be_deleted` ("Cannot be deleted").
- The checkbox is rendered by `oxd-card-table` with `:selectable="true"` ([SystemUser.vue#L91-L100](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/systemUser/SystemUser.vue#L91-L100)). The `@ohrm/oxd` dependency is pinned at 2.0.3 in `src/client/package.json` L13, and that library's code isn't in this repo.
  - **Needs confirmation (UI):** whether the checkbox is hidden or disabled.
- The server blocks it as well: [UserAPI.php#L478-L495](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/UserAPI.php#L478-L495) applies `Rules::NOT_IN [$undeletableIds]` to each id, so a direct API delete of a protected id fails validation with a 422 (see F).

### H2. Bulk delete label
**Answer: Proven (source).**
- The bulk action shows **"Delete Selected"**, next to the counter "(1) Record Selected" or "(n) Records Selected".
- [TableHeader.vue#L24-L35](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/core/components/table/TableHeader.vue#L24-L35):
  ```vue
  <div v-if="selected > 0">
    <oxd-text tag="span">{{ $t('general.n_records_selected', {count: selected}) }}</oxd-text>
    <oxd-button :label="$t('general.delete_selected')" icon-name="trash-fill" display-type="label-danger" .../>
  ```
- English strings:
  - [general.yaml#L849-L850](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_0_0/lang-string/general.yaml#L849-L850): `'Delete Selected'`
  - [general.yaml#L471-L472](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_0_0/lang-string/general.yaml#L471-L472): `'{count,plural, =0{No Records Selected} one{(1) Record Selected} other{(#) Records Selected}}'`
- System Users wires this up at [SystemUser.vue#L84-L89](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/systemUser/SystemUser.vue#L84-L89). Bulk delete ([L300-L309](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/systemUser/SystemUser.vue#L300-L309)) does **not** filter out unselectable ids on the client. It relies on rows being unselectable, and on the API 422.

### H3. Organization Structure: delete on the root node
**Answer: Proven (source).**
- The root node has **no delete action**. In edit mode it shows only an **Add** button.
- The tree hides the root (`:show-root="false"`), and only child nodes get the trash, pencil and plus icons, or the mobile dropdown with Delete, Edit and Add.
- The API also rejects deleting id 1.
- [OrgStructure.vue#L38-L55](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/orgStructure/OrgStructure.vue#L38-L55): the root is rendered separately as `{{ data.name }}`, followed by `<oxd-button v-show="editable" ... :label="$t('general.add')" @click="onAddOrglevel(data)"/>`.
- [OrgStructure.vue#L60-L66](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/orgStructure/OrgStructure.vue#L60-L66): `<oxd-tree-view :data="data" :open="true" :show-root="false" ...>`
- [OrgStructure.vue#L82-L131](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/orgStructure/OrgStructure.vue#L82-L131): `v-if="editable"` adds the per-node actions. Desktop shows trash-fill, pencil-fill and plus. Mobile shows a dropdown with Delete, Edit and Add.
- [SubunitAPI.php#L421-L430](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/SubunitAPI.php#L421-L430): `new Rule(Rules::GREATER_THAN, [1]) // prevent deleting the top of the organization structure`

---

## I. Unauthenticated access to a UI page (`/web/index.php/admin/viewSystemUsers`)

**Answer: Proven (source) for the redirect; Partially proven for the status code.**
- The authentication subscriber sees an unauthenticated request to a view or module controller. It stores the requested absolute URL in the session as `SESSION_TIMEOUT_REDIRECT_URL` and throws `SessionExpiredException`.
- The exception handler turns that into a `RedirectResponse` to the absolute `auth_login` URL (`/auth/login`), with no flash message.
- The status code is Symfony's `RedirectResponse` default, **302**. That default is in vendor code (Documented by Symfony) and isn't in this repo.
- After login, the user is sent back to the stored URL.
- The page has no public flag: [admin routes.yaml#L428-L430](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/config/routes.yaml#L428-L430) maps `/admin/viewSystemUsers` to `SystemUserController::handle`. That controller extends `AbstractVueController` ([SystemUserController.php#L28](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Controller/SystemUserController.php#L28)), which extends `AbstractViewController` ([AbstractVueController.php#L37](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/Controller/AbstractVueController.php#L37)).
- [AuthenticationSubscriber.php#L57-L63](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Subscriber/AuthenticationSubscriber.php#L57-L63): the subscriber listens on REQUEST (priority 97000), CONTROLLER (100000) and EXCEPTION.
  - [L69-L75](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Subscriber/AuthenticationSubscriber.php#L69-L75): an unauthenticated request stops REQUEST propagation.
- [AuthenticationSubscriber.php#L101-L115](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Subscriber/AuthenticationSubscriber.php#L101-L115):
  ```php
  if ($this->getControllerInstance($event) instanceof PublicControllerInterface) { return; }
  if (... instanceof AbstractViewController || ... instanceof AbstractModuleController) {
      $redirectUri = $urlHelper->getAbsoluteUrl($requestUri);
      $this->getAuthUser()->setAttribute(AuthUser::SESSION_TIMEOUT_REDIRECT_URL, $redirectUri);
      throw new SessionExpiredException();
  }
  ```
  API controllers get the 401 JSON instead ([L117-L131](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Subscriber/AuthenticationSubscriber.php#L117-L131); see F). Anything else falls back to `SessionExpiredException` (L134).
- [AuthenticationSubscriber.php#L141-L152](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Subscriber/AuthenticationSubscriber.php#L141-L152): `$loginUrl = $urlGenerator->generate('auth_login', [], UrlGenerator::ABSOLUTE_URL); $response = new RedirectResponse($loginUrl);`
- [orangehrmAuthenticationPlugin/config/routes.yaml#L21-L24](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/config/routes.yaml#L21-L24): `auth_login` is `path: /auth/login` and `methods: [GET]`.
- [lib/framework/Http/RedirectResponse.php#L22-L25](https://github.com/orangehrm/orangehrm/blob/v5.9/src/lib/framework/Http/RedirectResponse.php#L22-L25): `class RedirectResponse extends HttpRedirectResponse {}`. It adds no status override, so Symfony's default `302` applies.
- After a successful login, [ValidateController.php#L126-L129](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Controller/ValidateController.php#L126-L129) calls `handleSessionTimeoutRedirect()` ([SessionHandlingTrait.php#L37-L55](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Controller/Traits/SessionHandlingTrait.php#L37-L55)), which sends the user back to the stored URL.

---

## J. System Users `:unselectable-ids` and what `[1, 1]` means

**Answer: Proven (source).**
- `unselectable-ids` comes from `UserService::getUndeletableUserIds()`. It always contains the **logged-in user's id**. It **also** contains the **default admin's id**, but only when `Config::PRODUCT_MODE === 'demo'`. No deduplication is done.
- So `[1, 1]` means both branches ran: the current user is id 1, **and** demo mode is active, and its default admin is also id 1.
  - In `dev` or `prod` mode the same session would get `[1]`.
  - Seeing a second element is therefore direct evidence that the live demo runs with `PRODUCT_MODE = 'demo'`. This is an inference from source plus the coordinator's live observation of `[1, 1]`.
- In the Vue page, those ids get `isSelectable: false` on their row. The trash icon is still shown, and clicking it gives the "Cannot be deleted" toast (H1). The server also rejects the ids with `NOT_IN`.

### Controller
- [SystemUserController.php#L35-L40](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Controller/SystemUserController.php#L35-L40):
  ```php
  $component = new Component('system-user-list');
  $component->addProp(new Prop('unselectable-ids', Prop::TYPE_ARRAY, $this->getUserService()->getUndeletableUserIds()));
  ```
- It is rendered into the HTML as `:unselectable-ids="[1,1]"` through `json_encode` ([Prop.php#L106-L109](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/Vue/Prop.php#L106-L109), [vue.html.twig#L47-L50](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/templates/vue.html.twig#L47-L50)).

### How the ids are built
- [UserService.php#L251-L264](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/UserService.php#L251-L264):
  ```php
  $undeletableIds = [];
  $user = $this->getUserRoleManager()->getUser();
  if ($user instanceof User) { $undeletableIds[] = $user->getId(); }            // always: current user
  if (Config::PRODUCT_MODE === Config::MODE_DEMO &&
      ($defaultAdminUser = $this->geUserDao()->getDefaultAdminUser()) instanceof User) {
      $undeletableIds[] = $defaultAdminUser->getId();                          // demo mode only: default admin
  }
  return $undeletableIds;                                                      // no array_unique
  ```
- [UserDao.php#L268-L276](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Dao/UserDao.php#L268-L276): the default admin is the first user with `createdBy IS NULL AND userPassword IS NOT NULL`, using `setMaxResults(1)`.
- The tag ships with `PRODUCT_MODE = self::MODE_DEV` ([Config.php#L57](https://github.com/orangehrm/orangehrm/blob/v5.9/src/lib/config/Config.php#L57)). A second element can only appear if the deployment changed that constant to `'demo'`.

### Consequences of `[1, 1]` (inference)
- If another admin, say id N, logs in, the page should get `[N, 1]`. That admin can't delete themselves or user 1.
- Because `created_by IS NULL` for user 1, `saveSystemUser()` silently ignores edits to that user in demo mode ([UserService.php#L78-L82](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/UserService.php#L78-L82)). This is an Assumption until it is observed: the API would return success, but nothing would be persisted.

### How the Vue page uses the ids
- Props: [SystemUser.vue#L148-L153](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/systemUser/SystemUser.vue#L148-L153), `unselectableIds: { type: Array, default: () => [] }`.
- Rows: [SystemUser.vue#L158-L175](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/systemUser/SystemUser.vue#L158-L175) uses `findIndex((id) => id == item.id)`, then sets `isSelectable: selectable === -1`. This controls the row checkbox, which is rendered by `@ohrm/oxd` (outside the repo).
- Trash icon: always configured ([L262-L268](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/systemUser/SystemUser.vue#L262-L268)). On click, [L310-L316](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/systemUser/SystemUser.vue#L310-L316) returns `this.$toast.cannotDelete()` for those ids. The icon is **not hidden or disabled**.
- Server: [UserAPI.php#L478-L495](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Api/UserAPI.php#L478-L495) applies `Rules::EACH(AllOf(POSITIVE, NOT_IN [$undeletableIds]))` to `ids`. Any protected id gives a 422.

---

## Search log (for "not found" items)
- **Policy exposed by GET or prop (E):**
  - Searched `src/plugins/**/*.php` (non-test) for `KEY_MIN_PASSWORD_LENGTH|KEY_MIN_SPECIAL|password_policy|KEY_DEFAULT_PASSWORD_STRENGTH|KEY_ENFORCE_PASSWORD`.
  - The only hits are `PasswordStrengthService` and `LocalAuthProvider`.
  - Route search: `validation/password` is POST only.
- **Demo-mode API field or header (G):** searched `grep -rni demo` over `src/plugins`, `src/lib`, `src/config` and `src/client/src`. Every hit is listed in G.
- **Name-column changes in later migrations (B, C):**
  - Searched every file under `installer/Migration/V4_*` and `V5_*` for `ohrm_pay_grade`, `ohrm_membership`, `ohrm_location`, `pay_grade` and `membership`, plus quoted table names in PHP migrations.
  - No change to the `name` columns and no unique index was found.
- **Admin "in use" checks (D):** the searches are listed in D. Only the generic "Cannot be deleted" toast exists.
- **Termination changing the user status (A):** listed every non-test `->setStatus(` call on a User, and every `EmployeeTerminationRecord` reference outside PIM. None writes `ohrm_user.status`.
