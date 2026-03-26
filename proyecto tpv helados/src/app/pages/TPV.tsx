import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Store, LogOut, Grid3x3, List } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product, Category, ProductType } from '../types';
import ProductCard from '../components/ProductCard';
import Cart from '../components/Cart';
import TypeSelectionDialog from '../components/TypeSelectionDialog';
import { Button } from '../components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

const CATEGORIES: Category[] = [
  'Helados',
  'Paletas',
  'Malteadas',
  'Sundaes',
  'Bebidas',
  'Postres',
];

export default function TPV() {
  const navigate = useNavigate();
  const { currentSite, setCurrentSite, products, getProductStock, addToCart } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Todos'>('Todos');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showTypeDialog, setShowTypeDialog] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter(
      (p) =>
        p.active &&
        (selectedCategory === 'Todos' || p.category === selectedCategory)
    );
  }, [products, selectedCategory]);

  const handleProductClick = (product: Product) => {
    if (!currentSite) return;

    const stock = getProductStock(product.id, currentSite.id);
    if (stock === 0) {
      toast.error('Producto sin stock');
      return;
    }

    if (product.requiresType) {
      setSelectedProduct(product);
      setShowTypeDialog(true);
    } else {
      addToCart(product);
      toast.success('Producto agregado al carrito');
    }
  };

  const handleSelectType = (type: ProductType) => {
    if (selectedProduct) {
      addToCart(selectedProduct, type);
      toast.success('Producto agregado al carrito');
      setSelectedProduct(null);
    }
  };

  const handleLogout = () => {
    setCurrentSite(null);
    navigate('/');
  };

  useEffect(() => {
    if (!currentSite) {
      navigate('/');
    }
  }, [currentSite, navigate]);

  if (!currentSite) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-10 shadow-[var(--shadow-md)]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-[var(--shadow-sm)]">
                <Store className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">{currentSite.name}</h1>
                <p className="text-sm text-muted-foreground">{currentSite.address}</p>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout} className="gap-2 rounded-xl shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-all">
              <LogOut className="w-4 h-4" />
              Cambiar Sede
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Products Section */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-2xl shadow-[var(--shadow-md)] p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Productos</h2>
                <Badge variant="secondary" className="gap-1 shadow-[var(--shadow-sm)]">
                  <Grid3x3 className="w-3 h-3" />
                  {filteredProducts.length} productos
                </Badge>
              </div>

              {/* Categories */}
              <div className="mb-6 overflow-x-auto">
                <Tabs value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as Category | 'Todos')}>
                  <TabsList className="w-full justify-start bg-muted/50 p-1 rounded-xl shadow-[var(--shadow-sm)]">
                    <TabsTrigger value="Todos" className="rounded-lg data-[state=active]:shadow-[var(--shadow-sm)]">Todos</TabsTrigger>
                    {CATEGORIES.map((category) => (
                      <TabsTrigger key={category} value={category} className="rounded-lg data-[state=active]:shadow-[var(--shadow-sm)]">
                        {category}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </div>

              {/* Products Grid */}
              <div className="grid md:grid-cols-2 gap-4">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    stock={getProductStock(product.id, currentSite.id)}
                    onClick={() => handleProductClick(product)}
                  />
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <div className="w-20 h-20 mx-auto mb-4 bg-secondary/10 rounded-3xl flex items-center justify-center">
                    <List className="w-10 h-10 text-secondary/40" />
                  </div>
                  <p>No hay productos en esta categoría</p>
                </div>
              )}
            </div>
          </div>

          {/* Cart Section */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Cart />
            </div>
          </div>
        </div>
      </div>

      {/* Type Selection Dialog */}
      <TypeSelectionDialog
        isOpen={showTypeDialog}
        onClose={() => {
          setShowTypeDialog(false);
          setSelectedProduct(null);
        }}
        onSelectType={handleSelectType}
        productName={selectedProduct?.name ?? ''}
      />
    </div>
  );
}