import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { MenuItem } from '../data/menuData';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, giftNote?: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ item, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [giftNote, setGiftNote] = useState('');

  useEffect(() => {
    setQuantity(1);
    setGiftNote('');
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const isCake = item.unit === '1/2 kg';

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart(item, quantity, giftNote.trim() || undefined);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#3B2118]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FFFBF4] border border-[#3B2118]/15 rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FFFBF4]/95 border border-[#3B2118]/15 flex items-center justify-center text-[#3B2118] hover:bg-[#FCECEF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2118]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product photograph */}
        <div className="relative aspect-[4/3] md:aspect-auto md:h-full bg-[#FCECEF]">
          <ProductImage
            src={item.imageUrl}
            alt={item.imageAlt}
            title={item.name}
            objectPosition={item.objectPosition}
            accentTone={item.accentTone}
          />
        </div>

        {/* Right: Contiguous Purchase Module */}
        <form onSubmit={handleConfirm} className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#B55720]">
              {item.primaryCategoryLabel} · {item.unit}
            </p>
            <h2
              id="modal-product-title"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#3B2118] leading-tight"
            >
              {item.name}
            </h2>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-[#3B2118] tabular-nums">
                ₹{item.price}
              </span>
              <span className="text-sm text-[#6B493D]">({item.unit})</span>
            </div>

            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#5A3527]">
              {item.description}
            </p>

            <div className="mt-5 pt-4 border-t border-[#3B2118]/10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3B2118]">
                Key Ingredients
              </p>
              <p className="mt-1.5 text-sm text-[#6B493D] leading-relaxed">
                {item.ingredients.join(' · ')}
              </p>
            </div>

            {isCake && (
              <div className="mt-5">
                <label
                  htmlFor="ribbon-gift-note"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#3B2118]"
                >
                  Ribbon Tag Message (Optional)
                </label>
                <input
                  id="ribbon-gift-note"
                  type="text"
                  maxLength={60}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="e.g., Happy Birthday or Warm Wishes"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#3B2118]/20 rounded-lg text-[#3B2118] placeholder:text-[#6B493D]/60 focus:outline-none focus:border-[#B55720]"
                />
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#3B2118]/10 flex items-center gap-3">
            <div className="inline-flex items-center border border-[#3B2118]/20 bg-white rounded-lg h-11">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-full flex items-center justify-center text-[#3B2118] hover:bg-[#FCECEF] rounded-l-lg transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-9 text-center text-sm font-semibold tabular-nums text-[#3B2118]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="w-10 h-full flex items-center justify-center text-[#3B2118] hover:bg-[#FCECEF] rounded-r-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="submit"
              className="flex-1 h-11 px-5 rounded-lg bg-[#3B2118] hover:bg-[#523024] text-[#FFFBF4] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add · ₹{(item.price * quantity).toLocaleString('en-IN')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
