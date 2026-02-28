import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: '⊞', path: '/AdminDashboard' },
  { id: 'transactions', label: 'Transactions', icon: '↔', path: '/transactions' },
  { id: 'accounts', label: 'Accounts', icon: '👤', path: '/accounts' },
  { id: 'reports', label: 'Reports', icon: '📊', path: '/reports' },
  { id: 'audit', label: 'Audit Log', icon: '📋', path: '/audit' },
  { id: 'settings', label: 'Settings', icon: '⚙', path: '/settings' },
];

export default function Sidebar({ activeItem }) {
  return (
    <aside className={styles.sidebar}>
      {/* Logo */}
      <div className={styles.logoArea}>
        <div className={styles.logoIcon}>eL</div>
        <div>
          <div className={styles.logoName}>eSource</div>
          <div className={styles.logoSub}>Ledger Admin</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.navSection}>
          <span className={styles.navSectionLabel}>Management</span>
          {NAV_ITEMS.slice(0, 4).map((item) => (
            <SidebarItem key={item.id} item={item} active={activeItem === item.id} />
          ))}
        </div>
        <div className={styles.navSection}>
          <span className={styles.navSectionLabel}>System</span>
          {NAV_ITEMS.slice(4).map((item) => (
            <SidebarItem key={item.id} item={item} active={activeItem === item.id} />
          ))}
        </div>
      </nav>

      {/* User */}
      <div className={styles.userArea}>
        <div className={styles.userAvatar}>A</div>
        <div className={styles.userInfo}>
          <div className={styles.userName}>Admin User</div>
          <div className={styles.userRole}>Super Admin</div>
        </div>
        <button className={styles.logoutBtn} title="Logout">⏻</button>
      </div>
    </aside>
  );
}

function SidebarItem({ item, active }) {
  return (
    <NavLink
      to={item.path}
      className={`${styles.navItem} ${active ? styles.navItemActive : ''}`}
    >
      <span className={styles.navIcon}>{item.icon}</span>
      <span className={styles.navLabel}>{item.label}</span>
    </NavLink>
  );
}
