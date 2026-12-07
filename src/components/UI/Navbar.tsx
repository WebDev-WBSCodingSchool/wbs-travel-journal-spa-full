import { Link, NavLink, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { authClient } from '@/data';

const Navbar = () => {
  const navigate = useNavigate();
  const { data: session, isPending } = authClient.useSession();

  const handleSignOut = async () => {
    const { error } = await authClient.signOut();
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success('You are signed out');
    navigate('/');
  };

  return (
    <div className='navbar bg-base-100 flex-wrap'>
      <div className='flex-1'>
        <Link to='/' className='btn btn-ghost text-xl'>
          Travel journal
          <span role='img' aria-labelledby='airplane'>
            🛫
          </span>
          <span role='img' aria-labelledby='heart'>
            ❤️
          </span>
        </Link>
      </div>
      <div className='flex-none max-w-full'>
        <ul className='menu menu-horizontal flex-wrap items-center px-1'>
          {session && <li className='px-3'>Welcome back, {session.user.name}</li>}
          <li>
            <NavLink to='/'>Home</NavLink>
          </li>
          {session && (
            <>
              <li>
                <NavLink to='/create'>Create post</NavLink>
              </li>
              <li>
                <button onClick={handleSignOut}>Sign out</button>
              </li>
            </>
          )}
          {!isPending && !session && (
            <>
              <li>
                <NavLink to='/register'>Register</NavLink>
              </li>
              <li>
                <NavLink to='/login'>Login</NavLink>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
