// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 authrain-cloud-abdullahformuli (https://github.com/authrain-cloud-abdullahformuli/XActions) [§84]

// =============================================================================
// RBAC — Re-exports
// =============================================================================

export {
  PERMISSION_SCOPES,
  ROLES,
  resolvePermissions,
  roleHasPermission,
  roleHasAllPermissions,
  isRoleAtLeast,
  matchesPermission,
  hasPermission,
  isValidPermission,
  validatePermissions,
  type Permission,
  type BuiltInRole,
  type RoleDefinition,
} from './permissions'
