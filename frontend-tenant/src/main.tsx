import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
// import 'primeflex/primeflex.css';
import { Provider } from 'react-redux'
import store from './redux/store'
import { TenantProvider } from './context/TenantContext';

import { PrimeReactProvider } from 'primereact/api';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PrimeReactProvider>
      <Provider store={store}>
        <TenantProvider>
          <App />
        </TenantProvider>
      </Provider>
    </PrimeReactProvider>
  </React.StrictMode>,
)

