import type { RoleData } from './types';
/** 完整名字、拼音缩写优先；模糊匹配保留候选供用户确认。 */
export declare function findMatchingRoles(roles: RoleData[], query: string): RoleData[];
