import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <Routes>
      <Route path="/AdminDashboard" element={<AdminDashboard />} />
      <Route path="/" element={<Navigate to="/AdminDashboard" replace />} />
    </Routes>
  );
}
