import type { Unit } from '../core/codecs';

/** How each unit is written on a control, after a price, close up against one, and said aloud. */
export const UNIT_NAMES: Record<Unit, { short: string; per: string; slash: string; spoken: string }> = {
  L: { short: '$/L', per: 'per L', slash: '/L', spoken: 'per litre' },
  bottle: { short: '500 mL', per: 'per 500 mL', slash: '/500 mL', spoken: 'per 500 millilitre bottle' },
  case: { short: '24-pack', per: 'per 24 × 500 mL', slash: '/24 × 500 mL', spoken: 'per 24 bottles of 500 millilitres' },
};
