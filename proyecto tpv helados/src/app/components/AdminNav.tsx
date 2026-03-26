import { Link, useLocation } from 'react-router';
import { Package, Warehouse, BarChart3, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';

const navItems = [
  {
    path: '/admin/products',
    label: 'Productos',
    icon: Package,
  },
  {
    path: '/admin/inventory',
    label: 'Inventario',
    icon: Warehouse,
  },
  {
    path: '/admin/reports',
    label: 'Reportes',
    icon: BarChart3,
  },
];

export default function AdminNav() {
  const location = useLocation();

  return (
    <nav className="bg-card border-b shadow-[var(--shadow-md)]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-6">
            <Link to="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Volver
              </Button>
            </Link>
            
            <div className="flex gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link key={item.path} to={item.path}>
                    <Button
                      variant={isActive ? 'default' : 'ghost'}
                      className="gap-2"
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </Button>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}