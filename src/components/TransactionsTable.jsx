import React, { useState } from 'react';
import styles from './TransactionsTable.module.css';

const STATUS_STYLES = {
  Completed: styles.statusCompleted,
  Pending: styles.statusPending,
  Rejected: styles.statusRejected,
};

const TYPE_COLORS = {
  Transfer: '#6366f1',
  Deposit: '#10b981',
  Withdrawal: '#f59e0b',
  Settlement: '#3b82f6',
};

export default function TransactionsTable({ transactions, compact }) {
  const [approving, setApproving] = useState(null);

  const handleApprove = (id) => {
    setApproving(id);
    setTimeout(() => setApproving(null), 1000);
  };

  if (!transactions.length) {
    return (
      <div className={styles.empty}>
        <span>No transactions match the current filter.</span>
      </div>
    );
  }

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Date & Time</th>
            <th>Account</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Status</th>
            {!compact && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {transactions.map((txn) => (
            <tr key={txn.id} className={styles.row}>
              <td className={styles.txnId}>{txn.id}</td>
              <td className={styles.date}>{txn.date}</td>
              <td className={styles.user}>{txn.user}</td>
              <td>
                <span
                  className={styles.typePill}
                  style={{ background: `${TYPE_COLORS[txn.type]}18`, color: TYPE_COLORS[txn.type] }}
                >
                  {txn.type}
                </span>
              </td>
              <td className={styles.amount}>
                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(txn.amount)}
              </td>
              <td>
                <span className={`${styles.status} ${STATUS_STYLES[txn.status]}`}>
                  {txn.status}
                </span>
              </td>
              {!compact && (
                <td className={styles.actions}>
                  {txn.status === 'Pending' ? (
                    <>
                      <button
                        className={`${styles.actionBtn} ${styles.approveBtn}`}
                        onClick={() => handleApprove(txn.id)}
                        disabled={approving === txn.id}
                      >
                        {approving === txn.id ? '...' : 'Approve'}
                      </button>
                      <button className={`${styles.actionBtn} ${styles.rejectBtn}`}>Reject</button>
                    </>
                  ) : (
                    <button className={`${styles.actionBtn} ${styles.viewBtn}`}>View</button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
