import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./providers/ThemeProvider";
import LoginPage from "./core/apps/pages/login";
import Dashboard from "./core/apps/pages/dashboard";
import CashPage from "./core/apps/pages/cash";
import ProductsPage from "./core/apps/pages/products";
import InventoryPage from "./core/apps/pages/inventory";
import ClientsPage from "./core/apps/pages/clients";
import SalesPage from "./core/apps/pages/sales";
import ReportsPage from "./core/apps/pages/reports";
import StatisticsPage from "./core/apps/pages/statistics";
import SettingsPage from "./core/apps/pages/settings";
import UsersPage from "./core/apps/pages/users";

interface PrivateRouteProps {
  element: React.ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ element }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    // Verificar si hay un token válido
    const token = localStorage.getItem("token");
    setIsAuthenticated(!!token);
  }, []);

  if (isAuthenticated === null) {
    return <div className="flex items-center justify-center h-screen">Cargando...</div>;
  }

  return isAuthenticated ? element : <Navigate to="/login" replace />;
};

const AppContent: React.FC = () => {
  return (
    <Routes>
      {/* Login */}
      <Route path="/login" element={<LoginPage />} />

      {/* Dashboard y páginas protegidas */}
      <Route path="/dashboard" element={<PrivateRoute element={<Dashboard />} />} />
      <Route path="/cash" element={<PrivateRoute element={<CashPage />} />} />
      <Route path="/products" element={<PrivateRoute element={<ProductsPage />} />} />
      <Route path="/inventory" element={<PrivateRoute element={<InventoryPage />} />} />
      <Route path="/clients" element={<PrivateRoute element={<ClientsPage />} />} />
      <Route path="/sales" element={<PrivateRoute element={<SalesPage />} />} />
      <Route path="/reports" element={<PrivateRoute element={<ReportsPage />} />} />
      <Route path="/statistics" element={<PrivateRoute element={<StatisticsPage />} />} />
      <Route path="/settings" element={<PrivateRoute element={<SettingsPage />} />} />
      <Route path="/users" element={<PrivateRoute element={<UsersPage />} />} />

      {/* Ruta por defecto - redirige a dashboard si está autenticado, sino a login */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
