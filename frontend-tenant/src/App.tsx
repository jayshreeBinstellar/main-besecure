import { BrowserRouter } from 'react-router-dom';
import { useEffect } from 'react';
import { useAppDispatch } from './redux/hooks';
import { fetchTenant } from './redux/thunks/Tenant/tenantThunk';
import Routing from './routes/routing';
import { useTenant } from './context/TenantContext';

function App() {
  const dispatch = useAppDispatch();
  const { tenant, loading } = useTenant();

  useEffect(() => {
    if (tenant) {
      dispatch(fetchTenant());
    }
  }, [dispatch, tenant]);

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routing />
    </BrowserRouter>
  );
}

export default App;
