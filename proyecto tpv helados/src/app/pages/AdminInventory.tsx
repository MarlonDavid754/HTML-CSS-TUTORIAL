import { useState, useMemo } from 'react';
import { useApp, SITES } from '../context/AppContext';
import { Site } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { Warehouse, Edit, AlertTriangle, Package } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminInventory() {
  const { products, getInventoryForSite, getProductStock, updateStock } = useApp();
  const [selectedSite, setSelectedSite] = useState<Site>(SITES[0]);
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  const [newStock, setNewStock] = useState('');

  const inventory = useMemo(() => {
    return getInventoryForSite(selectedSite.id);
  }, [selectedSite, getInventoryForSite]);

  const inventoryWithProducts = useMemo(() => {
    return inventory.map((inv) => {
      const product = products.find((p) => p.id === inv.productId);
      return {
        ...inv,
        product,
      };
    }).filter(item => item.product?.active);
  }, [inventory, products]);

  const lowStockCount = inventoryWithProducts.filter(item => item.quantity < 10 && item.quantity > 0).length;
  const outOfStockCount = inventoryWithProducts.filter(item => item.quantity === 0).length;
  const totalValue = inventoryWithProducts.reduce((sum, item) => {
    return sum + (item.product ? item.product.price * item.quantity : 0);
  }, 0);

  const handleOpenEdit = (productId: string, currentStock: number) => {
    setEditingProduct(productId);
    setNewStock(currentStock.toString());
  };

  const handleSaveStock = () => {
    if (editingProduct) {
      const stockValue = parseInt(newStock, 10);
      if (isNaN(stockValue) || stockValue < 0) {
        toast.error('Cantidad inválida');
        return;
      }

      updateStock(editingProduct, selectedSite.id, stockValue);
      toast.success('Stock actualizado correctamente');
      setEditingProduct(null);
      setNewStock('');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestión de Inventario</h1>
        <p className="text-gray-600">Administra el stock de productos por sede</p>
      </div>

      {/* Site Selector */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Warehouse className="w-5 h-5" />
            Seleccionar Sede
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select
            value={selectedSite.id}
            onValueChange={(id) => {
              const site = SITES.find((s) => s.id === id);
              if (site) setSelectedSite(site);
            }}
          >
            <SelectTrigger className="max-w-md">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SITES.map((site) => (
                <SelectItem key={site.id} value={site.id}>
                  <div>
                    <div className="font-semibold">{site.name}</div>
                    <div className="text-sm text-gray-500">{site.address}</div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Productos</p>
                <p className="text-3xl font-bold text-gray-900">{inventoryWithProducts.length}</p>
              </div>
              <Package className="w-10 h-10 text-gray-400" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Valor Inventario</p>
                <p className="text-3xl font-bold text-indigo-600">${totalValue.toFixed(0)}</p>
              </div>
              <Warehouse className="w-10 h-10 text-indigo-400" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Stock Bajo</p>
                <p className="text-3xl font-bold text-orange-600">{lowStockCount}</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-orange-400" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Sin Stock</p>
                <p className="text-3xl font-bold text-red-600">{outOfStockCount}</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-red-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Inventario - {selectedSite.name}</span>
            <Badge variant="secondary">{inventoryWithProducts.length} productos</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Producto</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Categoría</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">Precio Unit.</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">Stock</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">Valor Total</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {inventoryWithProducts.map((item) => {
                  if (!item.product) return null;
                  
                  const isOutOfStock = item.quantity === 0;
                  const isLowStock = item.quantity > 0 && item.quantity < 10;
                  const totalValue = item.product.price * item.quantity;

                  return (
                    <tr key={item.productId} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-gray-900">{item.product.name}</div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="outline">{item.product.category}</Badge>
                      </td>
                      <td className="py-3 px-4 text-right font-semibold text-indigo-600">
                        ${item.product.price.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span className="font-bold text-lg">{item.quantity}</span>
                          {isOutOfStock && (
                            <Badge variant="destructive" className="gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              Sin stock
                            </Badge>
                          )}
                          {isLowStock && (
                            <Badge variant="secondary" className="gap-1 bg-orange-100 text-orange-700">
                              <AlertTriangle className="w-3 h-3" />
                              Bajo
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-semibold">
                        ${totalValue.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2"
                          onClick={() => handleOpenEdit(item.productId, item.quantity)}
                        >
                          <Edit className="w-4 h-4" />
                          Editar
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={editingProduct !== null} onOpenChange={() => setEditingProduct(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Actualizar Stock</DialogTitle>
            <DialogDescription>
              Modifica la cantidad disponible del producto
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="stock">Nueva Cantidad</Label>
              <Input
                id="stock"
                type="number"
                min="0"
                value={newStock}
                onChange={(e) => setNewStock(e.target.value)}
                placeholder="Ingresa la cantidad"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingProduct(null)}>
              Cancelar
            </Button>
            <Button onClick={handleSaveStock}>
              Guardar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
