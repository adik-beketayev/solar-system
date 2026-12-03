import { tr, locale } from '../i18n';
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, TrendingDown, ShoppingCart, Users, Percent, Search, Bell, Settings, Download, ChevronDown, LayoutDashboard, Package, UserCog } from 'lucide-react';
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import PageWrapper from '../components/PageWrapper';
import { DASHBOARD_KPIS, REVENUE_DATA, SALES_BY_CATEGORY, DASHBOARD_ORDERS, DASHBOARD_USERS, NOTIFICATIONS } from '../data/dashboard';
import './MarsPage.css';

export default function MarsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('overview');
  const [period, setPeriod] = useState('month');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderSort, setOrderSort] = useState<'date' | 'total'>('date');
  const [showNotifications, setShowNotifications] = useState(false);

  const statusColors: Record<string, string> = { delivered: '#22c55e', processing: '#3b82f6', shipped: '#f59e0b', cancelled: '#ef4444' };
  const statusLabels: Record<string, string> = { delivered: tr("Доставлен"), processing: tr("В обработке"), shipped: tr("Отправлен"), cancelled: tr("Отменён") };

  const filteredOrders = useMemo(() => {
    let result = DASHBOARD_ORDERS.filter(o => o.customer.toLowerCase().includes(orderSearch.toLowerCase()) || o.id.toLowerCase().includes(orderSearch.toLowerCase()));
    result.sort((a, b) => orderSort === 'total' ? b.total - a.total : b.date.localeCompare(a.date));
    return result;
  }, [orderSearch, orderSort]);

  const exportCSV = () => {
    const headers = tr("ID,Клиент,Email,Сумма,Статус,Дата,Товаров") + "\n";
    const rows = DASHBOARD_ORDERS.map(o => `${o.id},${o.customer},${o.email},${o.total},${statusLabels[o.status]},${o.date},${o.items}`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'orders.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  const kpiIcons: Record<string, React.ReactNode> = {
    'trending-up': <TrendingUp size={20} />,
    'shopping-cart': <ShoppingCart size={20} />,
    'users': <Users size={20} />,
    'percent': <Percent size={20} />,
  };

  const menuItems = [
    { id: 'overview', icon: <LayoutDashboard size={18} />, label: tr("Обзор") },
    { id: 'orders', icon: <Package size={18} />, label: tr("Заказы") },
    { id: 'users', icon: <UserCog size={18} />, label: tr("Пользователи") },
    { id: 'settings', icon: <Settings size={18} />, label: tr("Настройки") },
  ];

  return (
    <PageWrapper accentColor="#ef5350" bgColor="#0b0d12">
      <div className="mars-page">
        {/* Sidebar */}
        <aside className={`mars-sidebar ${sidebarOpen ? 'open' : 'collapsed'}`}>
          <div className="mars-sidebar-logo">
            <BarChart3 size={24} color="#ef5350" />
            {sidebarOpen && <span>{tr("AdminPanel")}</span>}
          </div>
          <nav className="mars-sidebar-nav">
            {menuItems.map(item => (
              <button key={item.id} className={`mars-nav-item ${activeSection === item.id ? 'active' : ''}`} onClick={() => setActiveSection(item.id)}>
                {item.icon}
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            ))}
          </nav>
          <button className="mars-nav-item mars-nav-bottom" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <ChevronDown size={18} style={{ transform: sidebarOpen ? 'rotate(0)' : 'rotate(-90deg)', transition: 'transform 0.3s' }} />
            {sidebarOpen && <span>{tr("Свернуть")}</span>}
          </button>
        </aside>

        {/* Main Content */}
        <main className="mars-main">
          {/* Top Bar */}
          <header className="mars-topbar">
            <h1 className="mars-page-title">
              {menuItems.find(m => m.id === activeSection)?.label || tr("Обзор")}
            </h1>
            <div className="mars-topbar-right">
              <div className="mars-notification-wrap">
                <button className="mars-topbar-btn" onClick={() => setShowNotifications(!showNotifications)}>
                  <Bell size={18} />
                  <span className="mars-notif-dot" />
                </button>
                {showNotifications && (
                  <div className="mars-notif-dropdown">
                    <h4>{tr("Уведомления")}</h4>
                    {NOTIFICATIONS.map(n => (
                      <div key={n.id} className="mars-notif-item">
                        <p>{n.text}</p>
                        <span>{n.time}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="mars-user-badge">
                <div className="mars-user-avatar">{tr("АД")}</div>
                {sidebarOpen && <span>{tr("Админ")}</span>}
              </div>
            </div>
          </header>

          {/* Overview */}
          {activeSection === 'overview' && (
            <div className="mars-content">
              {/* KPIs */}
              <div className="mars-kpi-grid">
                {DASHBOARD_KPIS.map((kpi, i) => (
                  <motion.div key={kpi.title} className="mars-kpi-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                    <div className="mars-kpi-icon" style={{ background: `${kpi.color}15`, color: kpi.color }}>{kpiIcons[kpi.icon]}</div>
                    <div className="mars-kpi-info">
                      <span className="mars-kpi-label">{kpi.title}</span>
                      <span className="mars-kpi-value">{kpi.value}</span>
                      <span className={`mars-kpi-change ${kpi.change >= 0 ? 'positive' : 'negative'}`}>
                        {kpi.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                        {kpi.change > 0 ? '+' : ''}{kpi.change}%
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Charts */}
              <div className="mars-charts-grid">
                <div className="mars-chart-card">
                  <div className="mars-chart-header">
                    <h3>{tr("Выручка")}</h3>
                    <div className="mars-period-btns">
                      {['week', 'month', 'year'].map(p => (
                        <button key={p} className={period === p ? 'active' : ''} onClick={() => setPeriod(p)}>
                          {p === 'week' ? tr("Неделя") : p === 'month' ? tr("Месяц") : tr("Год")}
                        </button>
                      ))}
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={260}>
                    <AreaChart data={REVENUE_DATA}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="month" stroke="#555570" fontSize={12} />
                      <YAxis stroke="#555570" fontSize={12} tickFormatter={v => `${(v/1000000).toFixed(1)}M`} />
                      <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#e8e8f0' }} />
                      <Area type="monotone" dataKey="revenue" name={tr("Выручка")} stroke="#6366f1" fill="url(#colorRev)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="mars-chart-card">
                  <h3>{tr("Продажи по категориям")}</h3>
                  <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                      <Pie data={SALES_BY_CATEGORY} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} innerRadius={50} paddingAngle={3}>
                        {SALES_BY_CATEGORY.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#e8e8f0' }} />
                      <Legend wrapperStyle={{ fontSize: 12, color: '#8888a8' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="mars-chart-card">
                <div className="mars-chart-header">
                  <h3>{tr("Последние заказы")}</h3>
                  <button className="mars-export-btn" onClick={exportCSV}><Download size={14} /> CSV</button>
                </div>
                <div className="mars-table-wrap">
                  <table className="mars-table">
                    <thead>
                      <tr>
                        <th>ID</th><th>{tr("Клиент")}</th><th>{tr("Сумма")}</th><th>{tr("Статус")}</th><th>{tr("Дата")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DASHBOARD_ORDERS.slice(0, 5).map(o => (
                        <tr key={o.id}>
                          <td className="mars-td-mono">{o.id}</td>
                          <td>{o.customer}</td>
                          <td>₽{o.total.toLocaleString(locale)}</td>
                          <td><span className="mars-status" style={{ background: `${statusColors[o.status]}15`, color: statusColors[o.status] }}>{statusLabels[o.status]}</span></td>
                          <td className="mars-td-muted">{o.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Orders */}
          {activeSection === 'orders' && (
            <div className="mars-content">
              <div className="mars-chart-card">
                <div className="mars-chart-header">
                  <div className="mars-search">
                    <Search size={16} />
                    <input placeholder={tr("Поиск заказов...")} value={orderSearch} onChange={e => setOrderSearch(e.target.value)} />
                  </div>
                  <div style={{display:'flex', gap:'0.5rem'}}>
                    <select className="mars-select" value={orderSort} onChange={e => setOrderSort(e.target.value as any)}>
                      <option value="date">{tr("По дате")}</option>
                      <option value="total">{tr("По сумме")}</option>
                    </select>
                    <button className="mars-export-btn" onClick={exportCSV}><Download size={14} />{" " + tr("Экспорт CSV")}</button>
                  </div>
                </div>
                <div className="mars-table-wrap">
                  <table className="mars-table">
                    <thead><tr><th>ID</th><th>{tr("Клиент")}</th><th>{tr("Email")}</th><th>{tr("Сумма")}</th><th>{tr("Товаров")}</th><th>{tr("Статус")}</th><th>{tr("Дата")}</th></tr></thead>
                    <tbody>
                      {filteredOrders.map(o => (
                        <tr key={o.id}>
                          <td className="mars-td-mono">{o.id}</td>
                          <td>{o.customer}</td>
                          <td className="mars-td-muted">{o.email}</td>
                          <td>₽{o.total.toLocaleString(locale)}</td>
                          <td>{o.items}</td>
                          <td><span className="mars-status" style={{ background: `${statusColors[o.status]}15`, color: statusColors[o.status] }}>{statusLabels[o.status]}</span></td>
                          <td className="mars-td-muted">{o.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Users */}
          {activeSection === 'users' && (
            <div className="mars-content">
              <div className="mars-chart-card">
                <h3>{tr("Управление пользователями")}</h3>
                <div className="mars-table-wrap">
                  <table className="mars-table">
                    <thead><tr><th>{tr("Имя")}</th><th>{tr("Email")}</th><th>{tr("Роль")}</th><th>{tr("Статус")}</th><th>{tr("Последний вход")}</th><th>{tr("Заказов")}</th></tr></thead>
                    <tbody>
                      {DASHBOARD_USERS.map(u => (
                        <tr key={u.id}>
                          <td>{u.name}</td>
                          <td className="mars-td-muted">{u.email}</td>
                          <td><span className="mars-role">{tr(`Роль: ${u.role}`)}</span></td>
                          <td><span className="mars-status" style={{ background: u.status === 'active' ? '#22c55e15' : '#ef444415', color: u.status === 'active' ? '#22c55e' : '#ef4444' }}>{u.status === 'active' ? tr("Активен") : tr("Неактивен")}</span></td>
                          <td className="mars-td-muted">{u.lastLogin}</td>
                          <td>{u.orders}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Settings */}
          {activeSection === 'settings' && (
            <div className="mars-content">
              <div className="mars-chart-card">
                <h3>{tr("Настройки")}</h3>
                <p style={{color:'#8888a8', marginTop:'0.5rem'}}>{tr("Это демонстрационная панель администратора. Настройки работают в режиме предпросмотра.")}</p>
                <div className="mars-settings-grid">
                  <div className="mars-setting-item">
                    <label>{tr("Название магазина")}</label>
                    <input type="text" defaultValue="StellarShop" className="mars-input" />
                  </div>
                  <div className="mars-setting-item">
                    <label>{tr("Email уведомлений")}</label>
                    <input type="email" defaultValue="admin@demo.ru" className="mars-input" />
                  </div>
                  <div className="mars-setting-item">
                    <label>{tr("Валюта")}</label>
                    <select className="mars-input"><option>RUB (₽)</option><option>USD ($)</option></select>
                  </div>
                  <div className="mars-setting-item">
                    <label>{tr("Часовой пояс")}</label>
                    <select className="mars-input"><option>{tr("UTC+3 (Москва)")}</option><option>{tr("UTC+5 (Екатеринбург)")}</option></select>
                  </div>
                </div>
                <button className="mars-save-btn" onClick={() => alert(tr("Настройки сохранены (демо)"))}>{tr("Сохранить настройки")}</button>
              </div>
            </div>
          )}
        </main>
      </div>
    </PageWrapper>
  );
}
