import { ShoppingCart, Trash2, Plus, Minus, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { toast } from 'sonner';

export default function Cart() {
  const { cart, updateCartQuantity, removeFromCart, getCartTotal, completeSale, isLoading } = useApp();

  const handleCompleteSale = async () => {
    try {
      await completeSale();
      toast.success('Venta completada', {
        description: `Total: $${getCartTotal().toFixed(2)}`,
        icon: <CheckCircle className="w-4 h-4" />,
      });
    } catch (error) {
      toast.error('Error al completar la venta');
    }
  };

  if (cart.length === 0) {
    return (
      <Card className="h-full shadow-[var(--shadow-md)]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            Carrito
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <div className="w-20 h-20 mx-auto mb-4 bg-secondary/10 rounded-3xl flex items-center justify-center">
              <ShoppingCart className="w-10 h-10 text-secondary/40" />
            </div>
            <p className="font-medium">El carrito está vacío</p>
            <p className="text-sm mt-2">Agrega productos para comenzar</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full flex flex-col shadow-[var(--shadow-md)]">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            Carrito
          </span>
          <Badge className="shadow-[var(--shadow-sm)]">{cart.length} {cart.length === 1 ? 'item' : 'items'}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <div className="flex-1 space-y-3 overflow-y-auto max-h-[400px] mb-4">
          {cart.map((item, index) => (
            <div key={index} className="bg-muted/50 rounded-2xl p-4 shadow-[var(--shadow-sm)] transition-all hover:shadow-[var(--shadow-md)]">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="font-semibold text-sm text-foreground">{item.product.name}</h4>
                  {item.type && (
                    <Badge variant="outline" className="text-xs mt-1 border-secondary text-secondary">
                      {item.type}
                    </Badge>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-accent hover:text-accent-foreground hover:bg-accent/20 rounded-xl"
                  onClick={() => removeFromCart(index)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 p-0 rounded-xl shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-all"
                    onClick={() => updateCartQuantity(index, item.quantity - 1)}
                  >
                    <Minus className="w-3 h-3" />
                  </Button>
                  <span className="w-8 text-center font-semibold text-foreground">{item.quantity}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 p-0 rounded-xl shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-all"
                    onClick={() => updateCartQuantity(index, item.quantity + 1)}
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">
                    ${item.product.price.toFixed(2)} c/u
                  </div>
                  <div className="font-bold text-primary">
                    ${item.subtotal.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Separator className="my-4" />

        <div className="space-y-4">
          <div className="flex items-center justify-between text-lg bg-accent/20 rounded-2xl p-4 shadow-[var(--shadow-sm)]">
            <span className="font-semibold text-foreground">Total:</span>
            <span className="font-bold text-2xl text-accent-foreground">
              ${getCartTotal().toFixed(2)}
            </span>
          </div>

          <Button
            className="w-full h-12 text-lg rounded-2xl shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-all"
            onClick={handleCompleteSale}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Procesando...
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5 mr-2" />
                Confirmar Venta
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}