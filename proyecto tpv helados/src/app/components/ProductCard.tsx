import { Product } from '../types';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { IceCream, AlertCircle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  stock: number;
  onClick: () => void;
}

export default function ProductCard({ product, stock, onClick }: ProductCardProps) {
  const isOutOfStock = stock === 0;
  const isLowStock = stock > 0 && stock < 10;

  return (
    <Card
      className={`cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
        isOutOfStock ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-[var(--shadow-md)]'
      }`}
      onClick={isOutOfStock ? undefined : onClick}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3 flex-1">
            <div className="w-12 h-12 bg-secondary/20 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-[var(--shadow-sm)]">
              <IceCream className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate">{product.name}</h3>
              <p className="text-sm text-muted-foreground">{product.category}</p>
            </div>
          </div>
        </div>

        {product.description && (
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-primary">
              ${product.price.toFixed(2)}
            </span>
            {product.requiresType && (
              <Badge variant="outline" className="text-xs border-secondary text-secondary">
                Configurable
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isOutOfStock && (
              <Badge variant="destructive" className="gap-1 shadow-[var(--shadow-sm)]">
                <AlertCircle className="w-3 h-3" />
                Sin stock
              </Badge>
            )}
            {isLowStock && (
              <Badge variant="secondary" className="gap-1 shadow-[var(--shadow-sm)]">
                <AlertCircle className="w-3 h-3" />
                Stock bajo: {stock}
              </Badge>
            )}
            {!isOutOfStock && !isLowStock && (
              <Badge variant="secondary" className="shadow-[var(--shadow-sm)]">
                Stock: {stock}
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}