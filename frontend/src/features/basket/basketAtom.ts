// frontend/src/features/basket/basketAtom.ts
import { atom } from 'jotai';

/**
 * Controls the open/closed state of the sliding basket drawer.
 * React Query cache (['basket']) is the source of truth for basket data.
 * This atom is UI-only state.
 */
export const basketDrawerOpenAtom = atom(false);
