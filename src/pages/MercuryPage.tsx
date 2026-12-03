import { tr, locale } from '../i18n';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, Heart, Star, SlidersHorizontal, X, Plus, Minus, Trash2, Package } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import { useCartStore } from '../store';
import './MercuryPage.css';

export default function MercuryPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(tr("Все"));
  const [sortBy, setSortBy] = useState('popular');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 30000]);
  const [showCart, setShowCart] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);

  const { items: cartItems, favorites, addItem, removeItem, updateQuantity, clearCart, toggleFavorite } = useCartStore();

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === tr("Все") || p.category === category;
      const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      return matchSearch && matchCategory && matchPrice;
    });

    switch (sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      default: result.sort((a, b) => b.reviews - a.reviews);
    }
    return result;
  }, [search, category, sortBy, priceRange]);

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const selected = selectedProduct ? PRODUCTS.find(p => p.id === selectedProduct) : null;

  return (
    <PageWrapper accentColor="#9e9e9e" bgColor="#0c0c14">
      <div className="mercury-page">
        {/* Header */}
        <header className="mercury-header">
          <div className="mercury-header-left">
            <h1 className="mercury-logo">
              <Package size={24} />
              <span>Stellar<span style={{color:'#9e9e9e'}}>Shop</span></span>
            </h1>
          </div>

          <div className="mercury-search">
            <Search size={18} />
            <input
              type="text"
              placeholder={tr("Поиск товаров...")}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="mercury-header-right">
            <button className="mercury-icon-btn" onClick={() => setShowCart(true)} aria-label={tr("Корзина")}>
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className="mercury-badge">{cartCount}</span>}
            </button>
          </div>
        </header>

        {/* Toolbar */}
        <div className="mercury-toolbar">
          <div className="mercury-categories">
            {[tr("Все"), ...PRODUCT_CATEGORIES].map(cat => (
              <button
                key={cat}
                className={`mercury-cat-btn ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="mercury-sort">
            <button className="mercury-filter-btn" onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal size={16} />{tr("Фильтры")}</button>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="mercury-select">
              <option value="popular">{tr("По популярности")}</option>
              <option value="price-asc">{tr("Сначала дешёвые")}</option>
              <option value="price-desc">{tr("Сначала дорогие")}</option>
              <option value="rating">{tr("По рейтингу")}</option>
            </select>
          </div>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              className="mercury-filters-panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              <div className="mercury-price-filter">
                <label>{tr("Цена: ₽")}{priceRange[0].toLocaleString(locale)} — ₽{priceRange[1].toLocaleString(locale)}</label>
                <input
                  type="range" min={0} max={30000} step={500}
                  value={priceRange[1]}
                  onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className="mercury-grid">
          {filteredProducts.length === 0 ? (
            <div className="mercury-empty">
              <Search size={48} />
              <p>{tr("Товары не найдены")}</p>
              <span>{tr("Попробуйте изменить фильтры или поисковый запрос")}</span>
            </div>
          ) : (
            filteredProducts.map(product => (
              <motion.div
                key={product.id}
                className="mercury-card"
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedProduct(product.id)}
              >
                <div className="mercury-card-img">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  {product.oldPrice && (
                    <span className="mercury-card-sale">
                      -{Math.round((1 - product.price / product.oldPrice) * 100)}%
                    </span>
                  )}
                  <button
                    className={`mercury-card-fav ${favorites.includes(product.id) ? 'active' : ''}`}
                    onClick={e => { e.stopPropagation(); toggleFavorite(product.id); }}
                    aria-label={tr("В избранное")}
                  >
                    <Heart size={16} fill={favorites.includes(product.id) ? '#ef4444' : 'none'} />
                  </button>
                </div>
                <div className="mercury-card-body">
                  <h3 className="mercury-card-title">{product.name}</h3>
                  <div className="mercury-card-rating">
                    <Star size={14} fill="#f59e0b" color="#f59e0b" />
                    <span>{product.rating}</span>
                    <span className="mercury-card-reviews">({product.reviews})</span>
                  </div>
                  <div className="mercury-card-price">
                    <span className="mercury-price-current">₽{product.price.toLocaleString(locale)}</span>
                    {product.oldPrice && (
                      <span className="mercury-price-old">₽{product.oldPrice.toLocaleString(locale)}</span>
                    )}
                  </div>
                  <button
                    className="mercury-add-btn"
                    onClick={e => {
                      e.stopPropagation();
                      addItem({ id: product.id, name: product.name, price: product.price, image: product.image, category: product.category });
                    }}
                    disabled={!product.inStock}
                  >
                    {product.inStock ? tr("В корзину") : tr("Нет в наличии")}
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Product Detail Modal */}
        <AnimatePresence>
          {selected && (
            <motion.div
              className="mercury-modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
            >
              <motion.div
                className="mercury-modal"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={e => e.stopPropagation()}
              >
                <button className="mercury-modal-close" onClick={() => setSelectedProduct(null)}>
                  <X size={20} />
                </button>
                <div className="mercury-modal-content">
                  <img src={selected.image} alt={selected.name} className="mercury-modal-img" />
                  <div className="mercury-modal-info">
                    <span className="mercury-modal-category">{selected.category}</span>
                    <h2>{selected.name}</h2>
                    <div className="mercury-card-rating">
                      <Star size={16} fill="#f59e0b" color="#f59e0b" />
                      <span>{selected.rating}</span>
                      <span className="mercury-card-reviews">({selected.reviews}{" " + tr("отзывов)")}</span>
                    </div>
                    <p className="mercury-modal-desc">{selected.description}</p>
                    <div className="mercury-card-price" style={{fontSize:'1.5rem'}}>
                      <span className="mercury-price-current">₽{selected.price.toLocaleString(locale)}</span>
                      {selected.oldPrice && (
                        <span className="mercury-price-old">₽{selected.oldPrice.toLocaleString(locale)}</span>
                      )}
                    </div>
                    <div className="mercury-modal-actions">
                      <button
                        className="mercury-add-btn"
                        style={{flex:1}}
                        onClick={() => addItem({ id: selected.id, name: selected.name, price: selected.price, image: selected.image, category: selected.category })}
                        disabled={!selected.inStock}
                      >
                        <ShoppingCart size={16} />
                        {selected.inStock ? tr("Добавить в корзину") : tr("Нет в наличии")}
                      </button>
                      <button
                        className={`mercury-card-fav-lg ${favorites.includes(selected.id) ? 'active' : ''}`}
                        onClick={() => toggleFavorite(selected.id)}
                      >
                        <Heart size={20} fill={favorites.includes(selected.id) ? '#ef4444' : 'none'} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cart Sidebar */}
        <AnimatePresence>
          {showCart && (
            <>
              <motion.div
                className="mercury-cart-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowCart(false)}
              />
              <motion.aside
                className="mercury-cart"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              >
                <div className="mercury-cart-header">
                  <h2>{tr("Корзина (")}{cartCount})</h2>
                  <button onClick={() => setShowCart(false)}><X size={20} /></button>
                </div>

                {cartItems.length === 0 ? (
                  <div className="mercury-cart-empty">
                    <ShoppingCart size={48} />
                    <p>{tr("Корзина пуста")}</p>
                    <span>{tr("Добавьте товары из каталога")}</span>
                  </div>
                ) : (
                  <>
                    <div className="mercury-cart-items">
                      {cartItems.map(item => (
                        <div key={item.id} className="mercury-cart-item">
                          <img src={PRODUCTS.find(p => p.id === item.id)?.image ?? item.image} alt={PRODUCTS.find(p => p.id === item.id)?.name ?? item.name} />
                          <div className="mercury-cart-item-info">
                            <h4>{PRODUCTS.find(p => p.id === item.id)?.name ?? item.name}</h4>
                            <p>₽{item.price.toLocaleString(locale)}</p>
                            <div className="mercury-cart-qty">
                              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                <Minus size={14} />
                              </button>
                              <span>{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                <Plus size={14} />
                              </button>
                              <button className="mercury-cart-remove" onClick={() => removeItem(item.id)}>
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mercury-cart-footer">
                      <div className="mercury-cart-total">
                        <span>{tr("Итого:")}</span>
                        <span>₽{cartTotal.toLocaleString(locale)}</span>
                      </div>
                      <button className="mercury-checkout-btn">{tr("Оформить заказ (демо)")}</button>
                      <button className="mercury-clear-btn" onClick={clearCart}>{tr("Очистить корзину")}</button>
                    </div>
                  </>
                )}
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
}
