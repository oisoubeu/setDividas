import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import '../App.css';

const Home = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    netBalance: 0,
    fixedExpenses: 0
  });

  // Mock data - in a real app, this would come from your database
  useEffect(() => {
    // Simulate fetching dashboard stats
    setStats({
      totalIncome: 5000,
      totalExpenses: 2500,
      netBalance: 2500,
      fixedExpenses: 1200
    });
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <h1 className="page-title">Dashboard</h1>
        
        <div className="stats-container">
          <div className="stat-card">
            <div>
              <div className="stat-label">Total Income</div>
              <div className="stat-value">R$ {stats.totalIncome.toFixed(2)}</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div>
              <div className="stat-label">Total Expenses</div>
              <div className="stat-value">R$ {stats.totalExpenses.toFixed(2)}</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div>
              <div className="stat-label">Net Balance</div>
              <div className="stat-value">R$ {stats.netBalance.toFixed(2)}</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div>
              <div className="stat-label">Fixed Expenses</div>
              <div className="stat-value">R$ {stats.fixedExpenses.toFixed(2)}</div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <h2>Welcome to SetDívidas!</h2>
          <p>Track your expenses and manage your finances effectively.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;