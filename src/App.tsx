import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { BusinessBuilder } from './pages/BusinessBuilder';
import { Agents } from './pages/Agents';
import { Content } from './pages/Content';
import { Billing } from './pages/Billing';
import { Automation } from './pages/Automation';
import { GrowthDashboard } from './pages/GrowthDashboard';
import { ExperimentsLab } from './pages/ExperimentsLab';
import { Referrals } from './pages/Referrals';
import { ControlTower } from './pages/ControlTower';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="founder/control-tower" element={<ControlTower />} />
          <Route path="founder/growth" element={<GrowthDashboard />} />
          <Route path="founder/experiments" element={<ExperimentsLab />} />
          <Route path="referrals" element={<Referrals />} />
          <Route path="businesses" element={<BusinessBuilder />} />
          <Route path="agents" element={<Agents />} />
          <Route path="automation" element={<Automation />} />
          <Route path="content" element={<Content />} />
          <Route path="billing" element={<Billing />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
