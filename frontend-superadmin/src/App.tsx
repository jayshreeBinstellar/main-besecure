import { useRef, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Toast } from 'primereact/toast';
import Routing from './routes/routing';
import { isSubdomainPresent, getAuthorizedBaseUrl } from './utils/domain';
import { useAppSelector, useAppDispatch } from './redux/hooks';
import { clearToast } from './redux/slices/UI/uiSlice';



function App() {
  const dispatch = useAppDispatch();
  const toastRef = useRef<Toast>(null);
  const toastState = useAppSelector((state) => state.ui.toast);

  useEffect(() => {
    if (isSubdomainPresent()) {
      console.warn('SuperAdmin portal accessed via subdomain. Redirecting to base domain.');
      window.location.href = getAuthorizedBaseUrl();
    }
  }, []);

  useEffect(() => {
    if (toastState && toastRef.current) {
      toastRef.current.show({
        severity: toastState.severity || 'info',
        summary: toastState.summary,
        detail: toastState.detail,
        life: toastState.life || 3000,
      });
      dispatch(clearToast());
    }
  }, [toastState, dispatch]);

  return (
    <BrowserRouter>
      <Toast ref={toastRef} />
      <Routing />
    </BrowserRouter>
  );
}

export default App;
