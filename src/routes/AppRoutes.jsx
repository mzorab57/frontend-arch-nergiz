import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import Login from '@/pages/auth/Login';
import DashboardLayout from '@/layouts/DashboardLayout';
import DashboardHome from '@/pages/dashboard/Home';
import PortfolioList from '@/pages/portfolio/List';
import CategoriesList from '@/pages/categories/List';
import SubcategoriesList from '@/pages/subcategories/List';
import UsersList from '@/pages/users/List';
import ServicesList from '@/pages/services/List';
import PortfolioImagesList from '@/pages/portfolioImages/List';
import ContactList from '@/pages/contacts/List';
import NotFound from '@/pages/NotFound';

export default function AppRoutes() {
  return (
    <>
    <Toaster position="top-right" />
    <Routes>
      <Route path="/login" element={<Login />} />
      {/* Protected dashboard */}
      <Route element={<ProtectedRoute roles={['admin']} />}>
        <Route element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardHome />} />
          <Route path="/portfolio" element={<PortfolioList />} />
          <Route path="/categories" element={<CategoriesList />} />
          <Route path="/subcategories" element={<SubcategoriesList />} />
          <Route path="/services" element={<ServicesList />} />
          <Route path="/users" element={<UsersList />} />
          <Route path="/portfolio-images" element={<PortfolioImagesList />} />
          <Route path="/contacts" element={<ContactList />} />
          {/* <Route path="/discounts" element={<DiscountsList />} /> */}
          {/* دەتوانیت routes زیاتر زیاد بکەیت */}
        </Route>
      </Route>
      <Route path="/403" element={<div className="p-6">Forbidden</div>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    </>
  );
}