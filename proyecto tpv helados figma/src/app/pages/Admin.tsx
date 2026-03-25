import { Outlet, useNavigate, useLocation } from 'react-router';
import { useEffect } from 'react';
import { Settings } from 'lucide-react';
import AdminNav from '../components/AdminNav';

export default function Admin() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Redirect to products by default
    if (location.pathname === '/admin' || location.pathname === '/admin/') {
      navigate('/admin/products', { replace: true });
    }
  }, [location.pathname, navigate]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b shadow-[var(--shadow-md)]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-[var(--shadow-sm)]">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Panel de Administración</h1>
              <p className="text-sm text-muted-foreground">Sistema TPV Heladería</p>
            </div>
          </div>
        </div>
      </header>

      <AdminNav />

      <main className="container mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}