import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { AuthProvider } from './context/AuthContext';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import MahasiswaCreatePage from './pages/MahasiswaCreatePage';
import MahasiswaEditPage from './pages/MahasiswaEditPage';
import MahasiswaListPage from './pages/MahasiswaListPage';
import ProtectedRoute from './routes/ProtectedRoute';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/mahasiswa" element={<MahasiswaListPage />} />
              <Route path="/mahasiswa/tambah" element={<MahasiswaCreatePage />} />
              <Route path="/mahasiswa/edit/:id" element={<MahasiswaEditPage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
