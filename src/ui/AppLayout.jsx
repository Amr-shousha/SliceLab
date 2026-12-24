import Header from './Header';
import Loader from './Loader';
import CartOverview from '../features/cart/CartOverview';
import { Outlet, useLocation, useNavigation } from 'react-router-dom';

function AppLayout() {
  const navigation = useNavigation();
  const { pathname } = useLocation();
  const isLoading = navigation.state === 'loading';
  const isHome = pathname === '/';

  return (
    <div className="grid h-screen grid-rows-[auto_1fr_auto] bg-stone-50 text-stone-800">
      {isLoading && <Loader />}

      <Header />

      <div className="overflow-y-auto">
        <main className={isHome ? 'w-full' : 'mx-auto max-w-3xl px-4 py-6'}>
          <Outlet />
        </main>
      </div>

      <CartOverview />
    </div>
  );
}

export default AppLayout;
