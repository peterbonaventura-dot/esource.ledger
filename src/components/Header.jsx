import React from 'react';
import styles from './Header.module.css';

export default function Header() {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <span className={styles.date}>{dateStr}</span>
      </div>
      <div className={styles.right}>
        <div className={styles.searchBar}>
          <span className={styles.searchIcon}>🔍</span>
          <input className={styles.searchInput} type="text" placeholder="Quick search..." />
        </div>
        <button className={styles.iconBtn} title="Notifications">
          🔔
          <span className={styles.notifDot} />
        </button>
        <button className={styles.iconBtn} title="Help">❓</button>
      </div>
    </header>
  );
}
