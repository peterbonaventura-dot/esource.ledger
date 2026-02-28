import React, { useState, useMemo } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import MetricCard from '../components/MetricCard';
import TransactionsTable from '../components/TransactionsTable';
import styles from './AdminDashboard.module.css';

// --- Mock data ---
const volumeData = [
  { month: 'Aug', inflow: 420000, outflow: 310000 },
  { month: 'Sep', inflow: 560000, outflow: 420000 },
  { month: 'Oct', inflow: 490000, outflow: 380000 },
  { month: 'Nov', inflow: 680000, outflow: 510000 },
  { month: 'Dec', inflow: 730000, outflow: 560000 },
  { month: 'Jan', inflow: 810000, outflow: 620000 },
  { month: 'Feb', inflow: 950000, outflow: 710000 },
];

const categoryData = [
  { name: 'Transfers', value: 38 },
  { name: 'Deposits', value: 27 },
  { name: 'Withdrawals', value: 21 },
  { name: 'Settlements', value: 14 },
];

const PIE_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#6366f1'];

const dailyActivity = [
  { day: 'Mon', transactions: 142 },
  { day: 'Tue', transactions: 187 },
  { day: 'Wed', transactions: 163 },
  { day: 'Thu', transactions: 210 },
  { day: 'Fri', transactions: 241 },
  { day: 'Sat', transactions: 98 },
  { day: 'Sun', transactions: 76 },
];

const TRANSACTIONS = [
  { id: 'TXN-2024-0891', date: '2026-02-28 09:14', user: 'Alice Romero', amount: 12500.0, type: 'Transfer', status: 'Pending' },
  { id: 'TXN-2024-0890', date: '2026-02-28 08:57', user: 'Marcus Webb', amount: 4200.75, type: 'Deposit', status: 'Completed' },
  { id: 'TXN-2024-0889', date: '2026-02-27 17:33', user: 'Sandra Liu', amount: 8900.0, type: 'Withdrawal', status: 'Completed' },
  { id: 'TXN-2024-0888', date: '2026-02-27 15:21', user: 'James Okafor', amount: 31000.0, type: 'Settlement', status: 'Pending' },
  { id: 'TXN-2024-0887', date: '2026-02-27 14:05', user: 'Elena Vasquez', amount: 2750.5, type: 'Transfer', status: 'Rejected' },
  { id: 'TXN-2024-0886', date: '2026-02-27 11:49', user: 'Robert Chen', amount: 18200.0, type: 'Deposit', status: 'Completed' },
  { id: 'TXN-2024-0885', date: '2026-02-26 16:30', user: 'Priya Nair', amount: 5600.0, type: 'Withdrawal', status: 'Pending' },
  { id: 'TXN-2024-0884', date: '2026-02-26 10:12', user: 'David Osei', amount: 9100.25, type: 'Transfer', status: 'Completed' },
];

const formatCurrency = (val) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className={styles.tooltip}>
      <p className={styles.tooltipLabel}>{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: {typeof p.value === 'number' && p.value > 1000 ? formatCurrency(p.value) : p.value}
        </p>
      ))}
    </div>
  );
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [txnFilter, setTxnFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = useMemo(() => {
    return TRANSACTIONS.filter((t) => {
      const matchStatus = txnFilter === 'All' || t.status === txnFilter;
      const q = searchQuery.toLowerCase();
      const matchSearch =
        !q ||
        t.id.toLowerCase().includes(q) ||
        t.user.toLowerCase().includes(q) ||
        t.type.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [txnFilter, searchQuery]);

  const pendingCount = TRANSACTIONS.filter((t) => t.status === 'Pending').length;

  return (
    <div className={styles.layout}>
      <Sidebar activeItem="dashboard" />

      <div className={styles.main}>
        <Header />

        <div className={styles.content}>
          {/* Page title */}
          <div className={styles.pageHeader}>
            <div>
              <h1 className={styles.pageTitle}>Admin Dashboard</h1>
              <p className={styles.pageSubtitle}>Overview of ledger activity and trust flow operations</p>
            </div>
            <div className={styles.headerActions}>
              <button className={styles.btnSecondary}>Export Report</button>
              <button className={styles.btnPrimary}>+ New Transaction</button>
            </div>
          </div>

          {/* Tabs */}
          <div className={styles.tabs}>
            {['overview', 'transactions', 'analytics'].map((tab) => (
              <button
                key={tab}
                className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {tab === 'transactions' && pendingCount > 0 && (
                  <span className={styles.badge}>{pendingCount}</span>
                )}
              </button>
            ))}
          </div>

          {/* ── Overview Tab ── */}
          {activeTab === 'overview' && (
            <>
              {/* Metric cards */}
              <div className={styles.metricsGrid}>
                <MetricCard
                  title="Total Volume (Feb)"
                  value={formatCurrency(950000)}
                  change="+17.3%"
                  positive
                  icon="💰"
                  sub="vs last month"
                />
                <MetricCard
                  title="Pending Approvals"
                  value={pendingCount}
                  change="+2 today"
                  positive={false}
                  icon="⏳"
                  sub="require action"
                  urgent
                />
                <MetricCard
                  title="Completed Transactions"
                  value="1,284"
                  change="+8.1%"
                  positive
                  icon="✅"
                  sub="this month"
                />
                <MetricCard
                  title="Active Accounts"
                  value="347"
                  change="+12 new"
                  positive
                  icon="👥"
                  sub="this month"
                />
              </div>

              {/* Charts row */}
              <div className={styles.chartsRow}>
                {/* Volume chart */}
                <div className={`${styles.card} ${styles.chartCardLg}`}>
                  <div className={styles.cardHeader}>
                    <h2 className={styles.cardTitle}>Transaction Volume</h2>
                    <span className={styles.cardMeta}>Last 7 months</span>
                  </div>
                  <ResponsiveContainer width="100%" height={240}>
                    <AreaChart data={volumeData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="inflowGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="outflowGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                      <YAxis
                        tick={{ fontSize: 12, fill: '#94a3b8' }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend iconType="circle" iconSize={8} />
                      <Area type="monotone" dataKey="inflow" name="Inflow" stroke="#3b82f6" strokeWidth={2} fill="url(#inflowGrad)" />
                      <Area type="monotone" dataKey="outflow" name="Outflow" stroke="#10b981" strokeWidth={2} fill="url(#outflowGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Pie chart */}
                <div className={`${styles.card} ${styles.chartCardSm}`}>
                  <div className={styles.cardHeader}>
                    <h2 className={styles.cardTitle}>By Category</h2>
                    <span className={styles.cardMeta}>Feb 2026</span>
                  </div>
                  <ResponsiveContainer width="100%" height={240}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="45%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {categoryData.map((_, i) => (
                          <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => `${v}%`} />
                      <Legend iconType="circle" iconSize={8} formatter={(v) => <span style={{ fontSize: 12, color: '#64748b' }}>{v}</span>} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Recent transactions preview */}
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <h2 className={styles.cardTitle}>Recent Transactions</h2>
                  <button className={styles.linkBtn} onClick={() => setActiveTab('transactions')}>
                    View all →
                  </button>
                </div>
                <TransactionsTable transactions={TRANSACTIONS.slice(0, 5)} compact />
              </div>
            </>
          )}

          {/* ── Transactions Tab ── */}
          {activeTab === 'transactions' && (
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h2 className={styles.cardTitle}>All Transactions</h2>
                <div className={styles.tableControls}>
                  <input
                    className={styles.searchInput}
                    type="text"
                    placeholder="Search by ID, user, type..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <div className={styles.filterGroup}>
                    {['All', 'Pending', 'Completed', 'Rejected'].map((f) => (
                      <button
                        key={f}
                        className={`${styles.filterBtn} ${txnFilter === f ? styles.filterBtnActive : ''}`}
                        onClick={() => setTxnFilter(f)}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <TransactionsTable transactions={filteredTransactions} />
              <div className={styles.tableFooter}>
                Showing {filteredTransactions.length} of {TRANSACTIONS.length} transactions
              </div>
            </div>
          )}

          {/* ── Analytics Tab ── */}
          {activeTab === 'analytics' && (
            <>
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <h2 className={styles.cardTitle}>Daily Transaction Activity</h2>
                  <span className={styles.cardMeta}>Current week</span>
                </div>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={dailyActivity} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="transactions" name="Transactions" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className={styles.analyticsGrid}>
                <div className={styles.card}>
                  <div className={styles.cardHeader}>
                    <h2 className={styles.cardTitle}>Approval Rate</h2>
                  </div>
                  <div className={styles.statBlock}>
                    <span className={styles.bigStat}>89.3%</span>
                    <span className={styles.statLabel}>of transactions approved this month</span>
                    <div className={styles.progressBar}>
                      <div className={styles.progressFill} style={{ width: '89.3%' }} />
                    </div>
                  </div>
                </div>

                <div className={styles.card}>
                  <div className={styles.cardHeader}>
                    <h2 className={styles.cardTitle}>Avg. Processing Time</h2>
                  </div>
                  <div className={styles.statBlock}>
                    <span className={styles.bigStat}>2.4h</span>
                    <span className={styles.statLabel}>average time from submission to completion</span>
                    <div className={styles.statChange} style={{ color: '#10b981' }}>
                      ↓ 18 min faster than last month
                    </div>
                  </div>
                </div>

                <div className={styles.card}>
                  <div className={styles.cardHeader}>
                    <h2 className={styles.cardTitle}>Rejection Rate</h2>
                  </div>
                  <div className={styles.statBlock}>
                    <span className={styles.bigStat} style={{ color: '#ef4444' }}>3.7%</span>
                    <span className={styles.statLabel}>of transactions rejected this month</span>
                    <div className={styles.progressBar}>
                      <div className={styles.progressFill} style={{ width: '3.7%', background: '#ef4444' }} />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
