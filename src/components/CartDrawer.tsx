import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, Trash2, CheckCircle2, ArrowRight } from 'lucide-react';
import { MenuItem } from '../data/menuData';
import { ProductImage } from './ProductImage';

export interface CartEntry {
  key: string;
  item: MenuItem;
  quantity: number;
  giftNote?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: CartEntry[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveEntry: (key: string) => void;
  onClearCart: () => void;
}

interface ConfirmedOrder {
  orderId: string;
  customerName: string;
  fulfillment: 'pickup' | 'delivery';
  total: number;
  itemCount: number;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  entries,
  onUpdateQty,
  onRemoveEntry,
  onClearCart,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  const subtotal = entries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const totalCount = entries.reduce((sum, entry) => sum + entry.quantity, 0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && entries.length > 0) {
      setStep('bag');
    }
  }, [isOpen, entries.length, step]);

  if (!isOpen) return null;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      setFormError('Please enter your name and phone number.');
      return;
    }
    if (fulfillment === 'delivery' && !address.trim()) {
      setFormError('Please enter your delivery address.');
      return;
    }

    setFormError('');
    const orderNumber = `LB-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      orderId: orderNumber,
      customerName: customerName.trim(),
      fulfillment,
      total: subtotal,
      itemCount: totalCount,
    });
    onClearCart();
    setStep('confirmed');
  };

  const resetAndClose = () => {
    setStep('bag');
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#3B2118]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FFFBF4] h-full flex flex-col border-l border-[#3B2118]/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#3B2118]/12 flex items-center justify-between bg-white">
          <div>
            <h2 className="font-display text-xl font-bold text-[#3B2118]">
              {step === 'bag' && 'Your Bakery Bag'}
              {step === 'checkout' && 'Order Details'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
            {step === 'bag' && (
              <p className="text-xs text-[#6B493D] mt-0.5 tabular-nums">
                {totalCount} {totalCount === 1 ? 'item' : 'items'} · Freshly baked to order
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close bag"
            className="w-10 h-10 rounded-lg border border-[#3B2118]/15 flex items-center justify-center text-[#3B2118] hover:bg-[#FCECEF] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="py-8 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#FDF3C4] border border-[#3B2118]/15 flex items-center justify-center text-[#3B2118]">
                <CheckCircle2 className="w-8 h-8 text-[#B55720]" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#B55720]">
                Order #{confirmedOrder.orderId} Confirmed
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#3B2118]">
                Thank you, {confirmedOrder.customerName}
              </h3>
              <p className="mt-2 text-sm text-[#5A3527] leading-relaxed">
                We are preparing your {confirmedOrder.itemCount}{' '}
                {confirmedOrder.itemCount === 1 ? 'selection' : 'selections'} for{' '}
                {confirmedOrder.fulfillment === 'pickup' ? 'bakery counter pickup' : 'local delivery'}.
              </p>

              <div className="mt-6 p-4 rounded-xl bg-white border border-[#3B2118]/12 text-left space-y-2">
                <div className="flex justify-between text-sm text-[#5A3527]">
                  <span>Payment Method</span>
                  <span className="font-medium text-[#3B2118]">
                    {confirmedOrder.fulfillment === 'pickup' ? 'Pay at Pickup' : 'Cash on Delivery'}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#3B2118] pt-2 border-t border-[#3B2118]/10">
                  <span>Order Total</span>
                  <span className="tabular-nums">₹{confirmedOrder.total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                className="mt-6 w-full h-11 rounded-lg bg-[#3B2118] text-[#FFFBF4] text-sm font-semibold hover:bg-[#523024] transition-colors cursor-pointer"
              >
                Back to Menu
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#FCECEF] flex items-center justify-center mb-4">
                <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
                  <path
                    d="M12 22H36L33 38H15L12 22Z"
                    fill="#F6D854"
                    stroke="#3B2118"
                    strokeWidth="2"
                  />
                  <path
                    d="M18 22V17C18 13.7 20.7 11 24 11C27.3 11 30 13.7 30 17V22"
                    stroke="#3B2118"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3 className="font-display text-lg font-semibold text-[#3B2118]">
                Your bakery bag is empty
              </h3>
              <p className="mt-1.5 text-sm text-[#6B493D] max-w-xs">
                Select from our 1/2 kg signature cakes, pure-ghee dryfruit bakes, or freshly baked muffins.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 px-5 py-2.5 rounded-lg bg-[#3B2118] text-[#FFFBF4] text-sm font-semibold hover:bg-[#523024] transition-colors cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : step === 'bag' ? (
            <ul className="divide-y divide-[#3B2118]/10">
              {entries.map((entry) => (
                <li key={entry.key} className="py-4 flex gap-3.5">
                  <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0 border border-[#3B2118]/10 bg-[#FCECEF]">
                    <ProductImage
                      src={entry.item.imageUrl}
                      alt={entry.item.name}
                      title={entry.item.name}
                      objectPosition={entry.item.objectPosition}
                      accentTone={entry.item.accentTone}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-semibold text-[#3B2118] leading-snug">
                          {entry.item.name}
                        </h3>
                        <p className="text-xs text-[#6B493D]">
                          {entry.item.unit} · ₹{entry.item.price}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveEntry(entry.key)}
                        aria-label={`Remove ${entry.item.name}`}
                        className="p-1.5 text-[#6B493D] hover:text-[#B55720] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    {entry.giftNote && (
                      <p className="mt-1 text-xs text-[#B55720] italic">
                        Ribbon note: “{entry.giftNote}”
                      </p>
                    )}
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#3B2118]/20 bg-white rounded-md h-8">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.key, -1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-full flex items-center justify-center text-[#3B2118] hover:bg-[#FCECEF] rounded-l-md"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums text-[#3B2118]">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.key, 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-full flex items-center justify-center text-[#3B2118] hover:bg-[#FCECEF] rounded-r-md"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold tabular-nums text-[#3B2118]">
                        ₹{(entry.item.price * entry.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#3B2118] mb-2">
                  Fulfillment Option
                </p>
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#FCECEF] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      fulfillment === 'pickup'
                        ? 'bg-[#3B2118] text-[#FFFBF4]'
                        : 'text-[#3B2118] hover:bg-white/60'
                    }`}
                  >
                    Bakery Pickup
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      fulfillment === 'delivery'
                        ? 'bg-[#3B2118] text-[#FFFBF4]'
                        : 'text-[#3B2118] hover:bg-white/60'
                    }`}
                  >
                    Local Delivery (COD)
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#3B2118]"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#3B2118]/20 rounded-lg text-[#3B2118] focus:outline-none focus:border-[#B55720]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#3B2118]"
                >
                  Phone Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#3B2118]/20 rounded-lg text-[#3B2118] focus:outline-none focus:border-[#B55720]"
                />
              </div>

              {fulfillment === 'delivery' && (
                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#3B2118]"
                  >
                    Delivery Address
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House no., street, landmark, postal code"
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#3B2118]/20 rounded-lg text-[#3B2118] focus:outline-none focus:border-[#B55720]"
                  />
                </div>
              )}

              {formError && (
                <p className="text-xs font-medium text-[#B55720]" role="alert">
                  {formError}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {entries.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-5 border-t border-[#3B2118]/12 bg-white space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#6B493D]">Subtotal (All cakes 1/2 kg)</span>
              <span className="text-lg font-bold tabular-nums text-[#3B2118]">
                ₹{subtotal.toLocaleString('en-IN')}
              </span>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-11 rounded-lg bg-[#3B2118] hover:bg-[#523024] text-[#FFFBF4] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Proceed to Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 h-11 rounded-lg border border-[#3B2118]/20 text-sm font-semibold text-[#3B2118] hover:bg-[#FCECEF] transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 h-11 rounded-lg bg-[#B55720] hover:bg-[#9D4918] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Confirm Order · ₹{subtotal.toLocaleString('en-IN')}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
