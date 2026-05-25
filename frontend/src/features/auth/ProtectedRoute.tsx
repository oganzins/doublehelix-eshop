import { Navigate, Outlet } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import { authAtom } from './authAtom';

export default function ProtectedRoute() {
  const auth = useAtomValue(authAtom);
  return auth !== null ? <Outlet /> : <Navigate to="/login" replace />;
}
