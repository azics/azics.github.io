import { en } from './en';
import { ru } from './ru';
import { uz } from './uz';
import type { Dict, Lang } from './types';
export const dicts: Record<Lang, Dict> = { en, ru, uz };
export * from './types';
