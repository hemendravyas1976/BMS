import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import CustomerListPage from '../features/customers/pages/CustomerListPage';
import DashboardPage from '../features/dashboard/DashboardPage';
import PlaceholderPage from '../features/shared/PlaceholderPage';

export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/customers" element={<CustomerListPage />} />
        <Route path="/products" element={<PlaceholderPage title="Products" />} />
        <Route path="/orders" element={<PlaceholderPage title="Orders" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MainLayout>
  );
}
