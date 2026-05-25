import { atomWithStorage } from 'jotai/utils';

export interface AuthState {
  token: string;
  userId: string;
  username: string;
}

export const authAtom = atomWithStorage<AuthState | null>('eshop-auth', null);
