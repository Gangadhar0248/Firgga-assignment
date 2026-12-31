import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import DashboardPage from './pages/DashboardPage';
import GiftCardsPage from './pages/GiftCardsPage';
import GiftCardFormPage from './pages/GiftCardFormPage';
import UsedCardsPage from './pages/UsedCardsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="gifts" element={<GiftCardsPage />} />
          <Route path="gifts/add" element={<GiftCardFormPage />} />
          <Route path="gifts/edit/:id" element={<GiftCardFormPage />} />
          <Route path="used" element={<UsedCardsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
