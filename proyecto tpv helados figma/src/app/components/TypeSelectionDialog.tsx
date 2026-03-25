import { ProductType } from '../types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { IceCream } from 'lucide-react';

interface TypeSelectionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectType: (type: ProductType) => void;
  productName: string;
}

const PRODUCT_TYPES: ProductType[] = ['Cremoso', 'Leche', 'Pulpa / Agua'];

export default function TypeSelectionDialog({
  isOpen,
  onClose,
  onSelectType,
  productName,
}: TypeSelectionDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md shadow-[var(--shadow-xl)]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center">
              <IceCream className="w-5 h-5 text-primary" />
            </div>
            <span>Selecciona el tipo</span>
          </DialogTitle>
          <DialogDescription>
            Elige el tipo de {productName}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 py-4">
          {PRODUCT_TYPES.map((type) => (
            <Button
              key={type}
              variant="outline"
              className="h-auto py-4 px-5 justify-start text-left hover:bg-secondary/10 hover:border-secondary rounded-2xl shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-all"
              onClick={() => {
                onSelectType(type);
                onClose();
              }}
            >
              <div>
                <div className="font-semibold text-base text-foreground">{type}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  {type === 'Cremoso' && 'Base cremosa y suave'}
                  {type === 'Leche' && 'Base de leche tradicional'}
                  {type === 'Pulpa / Agua' && 'Base de agua con pulpa de fruta'}
                </div>
              </div>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}