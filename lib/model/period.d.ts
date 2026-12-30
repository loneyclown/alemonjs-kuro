import type { PeriodItem } from './types';
/** 月份列表不保证排序；无参数时选最新，显式指定月份时绝不静默回退。 */
export declare function selectMonth(months: PeriodItem[] | null | undefined, query?: string): PeriodItem | null;
