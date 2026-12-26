/** Mirrors Accounts' `RoleDto`. */
export interface RoleDto {
  id: string;
  code: string;
  name: string;
  description: string | null;
  isStatic: boolean;
  isDefault: boolean;
}

/** Mirrors Accounts' `RoleDetailDto`, without translations. */
export interface RoleDetailDto extends RoleDto {
  permissions: string[];
}

/** Mirrors Accounts' `PermissionDto`. */
export interface AccountPermissionDto {
  key: string;
  groupCode: string;
  status: string;
}

/** Mirrors Accounts' `MemberDto`. */
export interface MemberDto {
  id: string;
  name: string;
  email: string;
  status: string;
  roleIds: string[];
  lastSignInAt: string | null;
  createdAt: string;
}

export interface MemberPageDto {
  items: MemberDto[];
  total: number;
  pageNumber: number;
  pageSize: number;
}
