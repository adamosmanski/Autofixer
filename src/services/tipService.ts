import tipsData from '../data/tips.json';
import type { Tip } from '../models';

const tips = tipsData as Tip[];

/** Losowa porada – nigdy ta sama dwa razy z rzędu. */
export const pickRandomTip = (excludeId?: string): Tip => {
  const pool = excludeId ? tips.filter((t) => t.id !== excludeId) : tips;
  return pool[Math.floor(Math.random() * pool.length)];
};
