import React from 'react';
import styles from './MetricCard.module.css';

export default function MetricCard({ title, value, change, positive, icon, sub, urgent }) {
  return (
    <div className={`${styles.card} ${urgent ? styles.urgent : ''}`}>
      <div className={styles.top}>
        <span className={styles.title}>{title}</span>
        <span className={styles.icon}>{icon}</span>
      </div>
      <div className={styles.value}>{value}</div>
      <div className={styles.bottom}>
        <span className={`${styles.change} ${positive ? styles.positive : styles.negative}`}>
          {positive ? '↑' : '↓'} {change}
        </span>
        <span className={styles.sub}>{sub}</span>
      </div>
    </div>
  );
}
