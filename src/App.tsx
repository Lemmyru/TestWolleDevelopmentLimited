import { useEffect, useState } from 'react';
import { AppLayout } from './components/AppLayout';
import AccountPage from './pages/AccountPage';
import HomePage from './pages/HomePage';

type Route = '/' | '/account';

function getRoute(pathname: string): Route {
  return pathname === '/account' ? '/account' : '/';
}

function App() {
  const [route, setRoute] = useState<Route>(() => getRoute(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getRoute(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (nextRoute: Route) => {
    if (nextRoute === route) {
      return;
    }

    window.history.pushState({}, '', nextRoute);
    setRoute(nextRoute);
  };

  return (
    <AppLayout route={route} onNavigate={navigate} title="АККАУНТ">
      {route === '/account' ? <AccountPage /> : <HomePage />}
    </AppLayout>
  );
}

export default App;
