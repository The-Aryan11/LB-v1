import React, { useState, useMemo } from 'react';
import { ShoppingBag, Search, Plus, ArrowUpRight, Check } from 'lucide-react';
import {
  CATEGORIES,
  MENU_ITEMS,
  CategoryId,
  MenuItem,
} from './data/menuData';
import { LavenshineLogo } from './components/LavenshineLogo';
import { CategoryLogoIcon } from './components/CategoryIcons';
import { HeroAbstractBackdrop, SectionRibbonDivider } from './components/AbstractBackdrop';
import { ProductImage } from './components/ProductImage';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, CartEntry } from './components/CartDrawer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartEntries, setCartEntries] = useState<CartEntry[]>([]);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.categories.includes(activeCategory);
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.highlightNote.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const totalBagCount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartEntries]
  );

  const handleAddToCart = (item: MenuItem, quantity = 1, giftNote?: string) => {
    const key = giftNote ? `${item.id}::${giftNote}` : item.id;
    setCartEntries((prev) => {
      const existing = prev.find((e) => e.key === key);
      if (existing) {
        return prev.map((e) =>
          e.key === key ? { ...e, quantity: e.quantity + quantity } : e
        );
      }
      return [...prev, { key, item, quantity, giftNote }];
    });
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === item.id ? null : curr));
    }, 1200);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartEntries((prev) =>
      prev
        .map((e) => (e.key === key ? { ...e, quantity: e.quantity + delta } : e))
        .filter((e) => e.quantity > 0)
    );
  };

  const handleRemoveEntry = (key: string) => {
    setCartEntries((prev) => prev.filter((e) => e.key !== key));
  };

  const handleClearCart = () => {
    setCartEntries([]);
  };

  const selectCategoryAndScroll = (category: CategoryId) => {
    setActiveCategory(category);
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF4] text-[#3B2118]">
      {/* Top Navigation Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#FFFBF4]/95 backdrop-blur-sm border-b border-[#3B2118]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand wordmark */}
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B2118] rounded-md"
          >
            <LavenshineLogo variant="compact" />
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5A3527]"
          >
            <a
              href="#categories"
              className="hover:text-[#3B2118] hover:underline underline-offset-4 decoration-[#D47238] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              Categories
            </a>
            <a
              href="#menu"
              className="hover:text-[#3B2118] hover:underline underline-offset-4 decoration-[#D47238] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              Menu
            </a>
            <a
              href="#craft"
              className="hover:text-[#3B2118] hover:underline underline-offset-4 decoration-[#D47238] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              Our Craft
            </a>
            <a
              href="#order-info"
              className="hover:text-[#3B2118] hover:underline underline-offset-4 decoration-[#D47238] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              Order Info
            </a>
          </nav>

          {/* Zone 3: Single primary action button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="h-10 px-4 rounded-lg bg-[#3B2118] hover:bg-[#523024] text-[#FFFBF4] text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="tabular-nums">Bag ({totalBagCount})</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* SECTION 1: Storefront Hero Showcase */}
        <section className="relative overflow-hidden border-b border-[#3B2118]/10">
          <HeroAbstractBackdrop />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Hero Narrative */}
              <div className="lg:col-span-6 flex flex-col justify-between bg-white/85 backdrop-blur-xs border border-[#3B2118]/10 rounded-2xl p-7 sm:p-10">
                <div>
                  <LavenshineLogo variant="crest" />

                  <p className="mt-7 text-xs font-semibold uppercase tracking-widest text-[#B55720]">
                    Small-Batch Bakery · All Cakes Priced per 1/2 kg
                  </p>

                  <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#3B2118] leading-[1.08] text-balance">
                    Warm Ghee, Velvet Ganache & Handcrafted Bakes
                  </h1>

                  <p className="mt-4 text-base text-[#5A3527] leading-relaxed max-w-xl">
                    From our signature Dryfruit Overload baked in pure ghee to glossy 70% dark
                    Chocolate Élite, every cake and muffin at Lavenshine Blossom is baked fresh to
                    order in warm citrus, rose, and cocoa harmonies.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#3B2118]/10 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#menu"
                    className="h-11 px-6 rounded-lg bg-[#3B2118] hover:bg-[#523024] text-[#FFFBF4] text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore Full Menu</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => selectCategoryAndScroll('lb-special')}
                    className="h-11 px-5 rounded-lg bg-[#F6D854] hover:bg-[#F3CF36] text-[#3B2118] text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>LB Specials</span>
                  </button>
                </div>
              </div>

              {/* Right Hero Spread Photography */}
              <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#3B2118]/12 bg-[#FCECEF] min-h-[320px] lg:min-h-[460px]">
                <ProductImage
                  src="/src/assets/images/hero_lavenshine_spread_1796392333052.jpg"
                  alt="Lavenshine Blossom assortment featuring dark chocolate ganache cake, dryfruit pistachio loaf, and freshly baked muffins on blush pink and lemon yellow ceramic tabletop"
                  title="Lavenshine Blossom Bakery Spread"
                  className="lg:h-full"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-[#3B2118]/85 via-[#3B2118]/40 to-transparent text-[#FFFBF4]">
                  <p className="text-xs font-medium tracking-wider uppercase text-[#F6D854]">
                    Freshly Baked Today
                  </p>
                  <p className="mt-1 font-display text-lg sm:text-xl font-semibold">
                    Dryfruit Overload · Chocolate Élite · Fresh Muffins
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Cakebee-Inspired Category Strip & Complete Menu */}
        <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 pb-16">
          {/* Category Logo Header Bar */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B55720]">
                Browse By Category
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#3B2118]">
                Artisanal Menu Collections
              </h2>
            </div>
            <p className="text-sm text-[#6B493D]">
              All cake prices shown are based on 1/2 kg weight · Muffins priced per piece
            </p>
          </div>

          {/* 6 Category Tiles with Custom Creative Logos On Top */}
          <div
            role="tablist"
            aria-label="Bakery menu categories"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`group flex flex-col items-center text-center p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#3B2118] border-[#3B2118] text-[#FFFBF4] shadow-sm -translate-y-0.5'
                      : 'bg-white border-[#3B2118]/12 text-[#3B2118] hover:border-[#D47238] hover:bg-[#FCECEF]/50'
                  }`}
                >
                  <div className="transition-transform duration-200 group-hover:scale-105">
                    <CategoryLogoIcon category={category.id} active={isActive} />
                  </div>
                  <span className="mt-2.5 text-sm font-semibold whitespace-nowrap shrink-0">
                    {category.label}
                  </span>
                  <span
                    className={`mt-0.5 text-[11px] leading-snug line-clamp-1 ${
                      isActive ? 'text-[#F6D854]' : 'text-[#6B493D]'
                    }`}
                  >
                    {category.tagline}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Menu Filter Toolbar */}
          <div
            id="menu"
            className="mt-10 pt-8 border-t border-[#3B2118]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#3B2118]">
                {CATEGORIES.find((c) => c.id === activeCategory)?.label}
                <span className="ml-2 text-sm font-sans font-normal text-[#6B493D] tabular-nums">
                  ({filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'})
                </span>
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:flex-initial sm:w-64">
                <Search className="w-4 h-4 text-[#6B493D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search cakes or muffins..."
                  aria-label="Search menu items"
                  className="w-full h-10 pl-9 pr-3.5 text-sm bg-white border border-[#3B2118]/15 rounded-lg text-[#3B2118] placeholder:text-[#6B493D]/70 focus:outline-none focus:border-[#B55720]"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
                }
                aria-label="Sort menu items"
                className="h-10 px-3 text-sm bg-white border border-[#3B2118]/15 rounded-lg text-[#3B2118] font-medium focus:outline-none focus:border-[#B55720] cursor-pointer"
              >
                <option value="featured">Featured Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* 3-Column Product Grid */}
          {filteredItems.length === 0 ? (
            <div className="mt-8 p-10 rounded-2xl bg-white border border-[#3B2118]/12 text-center">
              <p className="font-display text-lg font-semibold text-[#3B2118]">
                No bakes match “{searchQuery}”
              </p>
              <p className="mt-1 text-sm text-[#6B493D]">
                Try clearing your search or switching back to All Menu.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="mt-4 px-5 py-2 rounded-lg bg-[#3B2118] text-[#FFFBF4] text-sm font-semibold hover:bg-[#523024] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredItems.map((item) => {
                const isAdded = recentlyAddedId === item.id;
                const accentStrip =
                  item.accentTone === 'lemon'
                    ? 'bg-[#FDF3C4]'
                    : item.accentTone === 'blush'
                      ? 'bg-[#FCECEF]'
                      : item.accentTone === 'woody'
                        ? 'bg-[#F8E2D4]'
                        : 'bg-[#EDE3DF]';

                return (
                  <article
                    key={item.id}
                    className="group flex flex-col bg-white border border-[#3B2118]/12 rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    {/* Image Backdrop (65%+ visual weight) */}
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(item)}
                      className={`relative aspect-[4/3] w-full overflow-hidden ${accentStrip} cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B2118]`}
                      aria-label={`View details for ${item.name}`}
                    >
                      <ProductImage
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        title={item.name}
                        objectPosition={item.objectPosition}
                        accentTone={item.accentTone}
                        className="group-hover:scale-105"
                      />
                    </button>

                    {/* Clean Unboxed Card Metadata & Actions */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-[#B55720]">
                          {item.primaryCategoryLabel} · {item.unit}
                        </p>

                        <div className="mt-1.5 flex items-baseline justify-between gap-3">
                          <h4 className="font-display text-lg font-bold text-[#3B2118] leading-snug">
                            <button
                              type="button"
                              onClick={() => setSelectedProduct(item)}
                              className="text-left hover:text-[#B55720] transition-colors cursor-pointer"
                            >
                              {item.name}
                            </button>
                          </h4>
                          <span className="text-base font-bold tabular-nums text-[#3B2118] shrink-0">
                            ₹{item.price}/-
                          </span>
                        </div>

                        <p className="mt-2 text-sm text-[#5A3527] leading-relaxed line-clamp-2">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#3B2118]/10 flex items-center justify-between gap-3">
                        <span className="text-xs text-[#6B493D] truncate">
                          {item.highlightNote}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleAddToCart(item, 1)}
                          className={`h-9 px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isAdded
                              ? 'bg-[#B55720] text-white'
                              : 'bg-[#3B2118] hover:bg-[#523024] text-[#FFFBF4]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add to Bag</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <SectionRibbonDivider variant="warm" />

        {/* SECTION 3: Abstract Color Palette & Bakery Craftsmanship */}
        <section id="craft" className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B55720]">
                The Lavenshine Signature
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#3B2118] leading-tight text-balance">
                Four Harmonies Baked Into Every Ribbon Box
              </h2>
              <p className="mt-4 text-base text-[#5A3527] leading-relaxed">
                Every dessert leaves our kitchen wrapped in our signature silk ribbon aesthetic—balancing
                bright lemon citrus zest, delicate rose-blush cream, warm toasted nuts, and deep cocoa richness.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-[#FDF3C4] border border-[#3B2118]/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#3B2118]">
                  01 · Golden Ghee & Nuts
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#3B2118]">
                  Dryfruit Overload Craft
                </h3>
                <p className="mt-2 text-sm text-[#5A3527] leading-relaxed">
                  Slow-roasted cashews, pistachios, and almonds folded into pure desi ghee batter for deep nutty warmth.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#FCECEF] border border-[#3B2118]/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#3B2118]">
                  02 · Blush Whipped Sponge
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#3B2118]">
                  Tutti Fruti Tea & Cream
                </h3>
                <p className="mt-2 text-sm text-[#5A3527] leading-relaxed">
                  Available both as a nostalgic butter tea-time loaf and a delicate cream-frosted celebration cake.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8E2D4] border border-[#3B2118]/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#3B2118]">
                  03 · Mindful Almond Flour
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#3B2118]">
                  100% Gluten-Free Sponge
                </h3>
                <p className="mt-2 text-sm text-[#5A3527] leading-relaxed">
                  Stone-milled almond flour paired with dark cocoa for a tender, wheat-free crumb with zero compromise.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#3B2118] text-[#FFFBF4]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F6D854]">
                  04 · Velvety Couverture
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#FFFBF4]">
                  Chocolate Élite & Muffins
                </h3>
                <p className="mt-2 text-sm text-[#FCECEF]/90 leading-relaxed">
                  Tempered dark chocolate ganache poured over double-cocoa cakes and freshly baked morning muffins.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 4: Quiet Bakery Footer */}
      <footer
        id="order-info"
        className="border-t border-[#3B2118]/12 bg-white text-[#3B2118]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <LavenshineLogo variant="compact" />
            <p className="mt-3 text-sm text-[#6B493D] leading-relaxed max-w-xs">
              Handcrafted 1/2 kg celebration cakes, tea-time loaves, and freshly baked muffins wrapped
              in our signature ribbon finish.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#3B2118]">
              Menu Categories
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#5A3527]">
              {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => selectCategoryAndScroll(c.id)}
                    className="hover:text-[#B55720] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#3B2118]">
              Ordering Notes
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#5A3527]">
              <li>All listed cake prices are for 1/2 kg cakes.</li>
              <li>Ganache &amp; Classic Vanilla Muffins are priced per piece.</li>
              <li>Freshly baked daily · Bakery Pickup &amp; Local COD available.</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#3B2118]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B493D]">
            <span>© {new Date().getFullYear()} Lavenshine Blossom. All rights reserved.</span>
            <span>Lemon Yellow · Blush Pink · Woody Orange · Chocolate Brown</span>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ProductModal
        item={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        entries={cartEntries}
        onUpdateQty={handleUpdateQty}
        onRemoveEntry={handleRemoveEntry}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
