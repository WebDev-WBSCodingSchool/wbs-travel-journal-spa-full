import { Navigate, Outlet } from 'react-router';
import { authClient } from '@/data';

const GuestLayout = () => {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return null;

  if (session) return <Navigate to='/' replace />;

  return <Outlet />;
};

export default GuestLayout;
