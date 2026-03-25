import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Category } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Search, CheckCircle, XCircle, Settings } from 'lucide-react';
import { toast } from 'sonner';

const CATEGORIES: (Category | 'Todos')[] = [
  'Todos',
  'Helados',
  'Paletas',
  'Malteadas',
  'Sundaes',
  'Bebidas',
  'Postres',
];

export default function AdminProducts() {
  const { products, updateProduct } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'Todos'>('Todos');

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'Todos' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleToggleActive = (productId: string, currentActive: boolean) => {
    updateProduct(productId, { active: !currentActive });
    toast.success(
      !currentActive ? 'Producto activado' : 'Producto desactivado',
      {
        icon: !currentActive ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />,
      }
    );
  };

  const activeCount = products.filter((p) => p.active).length;
  const inactiveCount = products.filter((p) => !p.active).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Gestión de Productos</h1>
        <p className="text-muted-foreground">Administra el catálogo de productos de la heladería</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-all">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Productos</p>
                <p className="text-3xl font-bold text-foreground">{products.length}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                <Settings className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-all">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Activos</p>
                <p className="text-3xl font-bold text-secondary">{activeCount}</p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-all">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Inactivos</p>
                <p className="text-3xl font-bold text-muted-foreground">{inactiveCount}</p>
              </div>
              <div className="w-12 h-12 bg-muted/30 rounded-2xl flex items-center justify-center">
                <XCircle className="w-6 h-6 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="shadow-[var(--shadow-md)]">
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar producto..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={(v) => setCategoryFilter(v as Category | 'Todos')}>
              <SelectTrigger>
                <SelectValue placeholder="Categoría" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card className="shadow-[var(--shadow-md)]">
        <CardHeader>
          <CardTitle>Productos ({filteredProducts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Producto</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Categoría</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Precio</th>
                  <th className="text-center py-3 px-4 font-semibold text-foreground">Requiere Tipo</th>
                  <th className="text-center py-3 px-4 font-semibold text-foreground">Estado</th>
                  <th className="text-center py-3 px-4 font-semibold text-foreground">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="border-b border-border hover:bg-secondary/5 transition-colors">
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-semibold text-foreground">{product.name}</div>
                        {product.description && (
                          <div className="text-sm text-muted-foreground">{product.description}</div>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className="border-secondary text-secondary">{product.category}</Badge>
                    </td>
                    <td className="py-3 px-4 font-semibold text-primary">
                      ${product.price.toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {product.requiresType ? (
                        <Badge variant="secondary">Sí</Badge>
                      ) : (
                        <Badge variant="outline">No</Badge>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {product.active ? (
                        <Badge className="bg-secondary">Activo</Badge>
                      ) : (
                        <Badge variant="secondary" className="opacity-60">Inactivo</Badge>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-sm text-muted-foreground">
                          {product.active ? 'Desactivar' : 'Activar'}
                        </span>
                        <Switch
                          checked={product.active}
                          onCheckedChange={() => handleToggleActive(product.id, product.active)}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <p>No se encontraron productos</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}