import { useMemo, useState } from 'react';
import { useApp, SITES } from '../context/AppContext';
import { Site, ProductSales } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUp, DollarSign, ShoppingCart, Award } from 'lucide-react';

const COLORS = ['#4F46E5', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export default function AdminReports() {
  const { products, getSalesForSite } = useApp();
  const [selectedSite, setSelectedSite] = useState<Site | 'all'>(SITES[0]);

  const sales = useMemo(() => {
    if (selectedSite === 'all') {
      return SITES.flatMap(site => getSalesForSite(site.id));
    }
    return getSalesForSite(selectedSite.id);
  }, [selectedSite, getSalesForSite]);

  const stats = useMemo(() => {
    const totalSales = sales.length;
    const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
    const totalItems = sales.reduce((sum, sale) => {
      return sum + sale.items.reduce((itemSum, item) => itemSum + item.quantity, 0);
    }, 0);
    const averageTicket = totalSales > 0 ? totalRevenue / totalSales : 0;

    return { totalSales, totalRevenue, totalItems, averageTicket };
  }, [sales]);

  const productSalesData = useMemo(() => {
    const salesByProduct = new Map<string, ProductSales>();

    sales.forEach((sale) => {
      sale.items.forEach((item) => {
        const existing = salesByProduct.get(item.product.id);
        if (existing) {
          existing.totalQuantity += item.quantity;
          existing.totalRevenue += item.subtotal;
        } else {
          salesByProduct.set(item.product.id, {
            productId: item.product.id,
            productName: item.product.name,
            totalQuantity: item.quantity,
            totalRevenue: item.subtotal,
          });
        }
      });
    });

    return Array.from(salesByProduct.values())
      .sort((a, b) => b.totalQuantity - a.totalQuantity)
      .slice(0, 10);
  }, [sales]);

  const salesBySite = useMemo(() => {
    const bySite = SITES.map((site) => {
      const siteSales = getSalesForSite(site.id);
      const revenue = siteSales.reduce((sum, sale) => sum + sale.total, 0);
      return {
        name: site.name.replace('Heladería ', ''),
        ventas: siteSales.length,
        ingresos: revenue,
      };
    });
    return bySite;
  }, [getSalesForSite]);

  const categoryData = useMemo(() => {
    const categoryMap = new Map<string, number>();

    sales.forEach((sale) => {
      sale.items.forEach((item) => {
        const current = categoryMap.get(item.product.category) || 0;
        categoryMap.set(item.product.category, current + item.quantity);
      });
    });

    return Array.from(categoryMap.entries()).map(([name, value]) => ({
      name,
      value,
    }));
  }, [sales]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Reportes y Estadísticas</h1>
        <p className="text-gray-600">Análisis de ventas y rendimiento</p>
      </div>

      {/* Site Selector */}
      <Card>
        <CardHeader>
          <CardTitle>Filtrar por Sede</CardTitle>
        </CardHeader>
        <CardContent>
          <Select
            value={selectedSite === 'all' ? 'all' : selectedSite.id}
            onValueChange={(value) => {
              if (value === 'all') {
                setSelectedSite('all');
              } else {
                const site = SITES.find((s) => s.id === value);
                if (site) setSelectedSite(site);
              }
            }}
          >
            <SelectTrigger className="max-w-md">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las sedes</SelectItem>
              {SITES.map((site) => (
                <SelectItem key={site.id} value={site.id}>
                  {site.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Ventas</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalSales}</p>
              </div>
              <ShoppingCart className="w-10 h-10 text-indigo-400" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Ingresos Totales</p>
                <p className="text-3xl font-bold text-green-600">${stats.totalRevenue.toFixed(0)}</p>
              </div>
              <DollarSign className="w-10 h-10 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Items Vendidos</p>
                <p className="text-3xl font-bold text-indigo-600">{stats.totalItems}</p>
              </div>
              <TrendingUp className="w-10 h-10 text-indigo-400" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Ticket Promedio</p>
                <p className="text-3xl font-bold text-orange-600">${stats.averageTicket.toFixed(2)}</p>
              </div>
              <Award className="w-10 h-10 text-orange-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5" />
              Productos Más Vendidos
            </CardTitle>
          </CardHeader>
          <CardContent>
            {productSalesData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={productSalesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="productName"
                    angle={-45}
                    textAnchor="end"
                    height={100}
                    interval={0}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="totalQuantity" fill="#4F46E5" name="Cantidad" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-gray-500">
                No hay datos de ventas disponibles
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sales by Category */}
        <Card>
          <CardHeader>
            <CardTitle>Ventas por Categoría</CardTitle>
          </CardHeader>
          <CardContent>
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-gray-500">
                No hay datos de ventas disponibles
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Sales by Site */}
      <Card>
        <CardHeader>
          <CardTitle>Comparativa por Sede</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesBySite}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis yAxisId="left" orientation="left" stroke="#4F46E5" />
              <YAxis yAxisId="right" orientation="right" stroke="#10B981" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="ventas" fill="#4F46E5" name="Ventas" />
              <Bar yAxisId="right" dataKey="ingresos" fill="#10B981" name="Ingresos ($)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top Products Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Detalle de Productos</span>
            <Badge variant="secondary">{productSalesData.length} productos</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Ranking</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Producto</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">Unidades</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">Ingresos</th>
                </tr>
              </thead>
              <tbody>
                {productSalesData.map((item, index) => (
                  <tr key={item.productId} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center font-bold text-indigo-600">
                        {index + 1}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-gray-900">
                      {item.productName}
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-indigo-600">
                      {item.totalQuantity}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-green-600">
                      ${item.totalRevenue.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {productSalesData.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <p>No hay datos de ventas disponibles</p>
                <p className="text-sm mt-2">Realiza algunas ventas para ver estadísticas</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
