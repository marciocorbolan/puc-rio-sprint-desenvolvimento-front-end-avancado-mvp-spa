import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/style.css';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { ModoDadosProvider } from './context/ModoDadosContext';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <ModoDadosProvider>
                <AuthProvider>
                    <App />
                </AuthProvider>
            </ModoDadosProvider>
        </BrowserRouter>
    </StrictMode>
);
