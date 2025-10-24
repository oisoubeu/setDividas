import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Sidebar from './Sidebar';
import '../App.css';

const FixedCosts = () => {
  const { user } = useAuth();
  const [fixedCosts, setFixedCosts] = useState([]);
  const [monthlySalary, setMonthlySalary] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newFixedCost, setNewFixedCost] = useState({
    name: '',
    amount: '',
    category: 'other',
    is_income: false
  });

  // Mock data for fixed costs and salary - in a real app, this would come from your database
  useEffect(() => {
    setFixedCosts([
      {
        id: 1,
        name: 'Rent',
        amount: 1200,
        category: 'housing',
        is_income: false
      },
      {
        id: 2,
        name: 'Internet',
        amount: 80,
        category: 'utilities',
        is_income: false
      },
      {
        id: 3,
        name: 'Salary',
        amount: 3000,
        category: 'income',
        is_income: true
      }
    ]);
    setMonthlySalary(3000);
  }, []);

  const handleAddFixedCost = (e) => {
    e.preventDefault();
    
    // In a real app, this would be an API call to your Supabase database
    const costToAdd = {
      id: fixedCosts.length + 1,
      ...newFixedCost,
      amount: parseFloat(newFixedCost.amount)
    };
    
    setFixedCosts([...fixedCosts, costToAdd]);
    setNewFixedCost({
      name: '',
      amount: '',
      category: 'other',
      is_income: false
    });
    setShowAddForm(false);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewFixedCost(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSalaryChange = (e) => {
    setMonthlySalary(parseFloat(e.target.value));
  };

  const handleDeleteFixedCost = (id) => {
    setFixedCosts(fixedCosts.filter(cost => cost.id !== id));
  };

  // Calculate totals
  const totalFixedIncomes = fixedCosts
    .filter(cost => cost.is_income)
    .reduce((sum, cost) => sum + parseFloat(cost.amount || 0), 0);
  
  const totalFixedExpenses = fixedCosts
    .filter(cost => !cost.is_income)
    .reduce((sum, cost) => sum + parseFloat(cost.amount || 0), 0);
  
  const netFixedBalance = totalFixedIncomes - totalFixedExpenses;

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <h1 className="page-title">Fixed Costs Management</h1>
        
        {/* Stats cards */}
        <div className="stats-container">
          <div className="stat-card">
            <div>
              <div className="stat-label">Total Fixed Income</div>
              <div className="stat-value">R$ {totalFixedIncomes.toFixed(2)}</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div>
              <div className="stat-label">Total Fixed Expenses</div>
              <div className="stat-value">R$ {totalFixedExpenses.toFixed(2)}</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div>
              <div className="stat-label">Net Fixed Balance</div>
              <div className="stat-value">R$ {netFixedBalance.toFixed(2)}</div>
            </div>
          </div>
        </div>
        
        {/* Monthly salary section */}
        <div className="card">
          <h2>Monthly Salary</h2>
          <div className="form-group" style={{ maxWidth: '300px' }}>
            <label htmlFor="monthly-salary">Monthly Salary (R$):</label>
            <input
              type="number"
              id="monthly-salary"
              value={monthlySalary}
              onChange={handleSalaryChange}
              step="0.01"
              min="0"
            />
          </div>
        </div>
        
        {/* Add fixed cost button */}
        <div style={{ marginBottom: '1.5rem' }}>
          <button 
            className="btn btn-primary" 
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? 'Cancel' : '+ Add Fixed Cost'}
          </button>
        </div>
        
        {/* Add fixed cost form */}
        {showAddForm && (
          <div className="card form-container">
            <h2>Add New Fixed Cost</h2>
            <form onSubmit={handleAddFixedCost}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name:</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={newFixedCost.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="amount">Amount (R$):</label>
                  <input
                    type="number"
                    id="amount"
                    name="amount"
                    value={newFixedCost.amount}
                    onChange={handleInputChange}
                    step="0.01"
                    min="0"
                    required
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="category">Category:</label>
                  <select
                    id="category"
                    name="category"
                    value={newFixedCost.category}
                    onChange={handleInputChange}
                  >
                    <option value="housing">Housing (Rent)</option>
                    <option value="utilities">Utilities</option>
                    <option value="transport">Transport</option>
                    <option value="insurance">Insurance</option>
                    <option value="subscription">Subscription</option>
                    <option value="loan">Loan</option>
                    <option value="income">Income</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>
                    <input
                      type="checkbox"
                      name="is_income"
                      checked={newFixedCost.is_income}
                      onChange={handleInputChange}
                    />
                    &nbsp;Is Income?
                  </label>
                </div>
              </div>
              
              <button type="submit" className="btn btn-primary">
                Add Fixed Cost
              </button>
            </form>
          </div>
        )}
        
        {/* Fixed costs table */}
        <div className="card">
          <h2>Fixed Costs List</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {fixedCosts.map((cost) => (
                  <tr key={cost.id}>
                    <td>{cost.name}</td>
                    <td>{cost.category}</td>
                    <td>
                      <span className={cost.is_income ? 'income-tag' : 'expense-tag'}>
                        {cost.is_income ? 'Income' : 'Expense'}
                      </span>
                    </td>
                    <td className={cost.is_income ? 'income-amount' : 'expense-amount'}>
                      {cost.is_income ? '+' : '-'}R$ {Math.abs(cost.amount).toFixed(2)}
                    </td>
                    <td>
                      <button 
                        className="btn btn-danger"
                        onClick={() => handleDeleteFixedCost(cost.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FixedCosts;