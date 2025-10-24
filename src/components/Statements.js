import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Sidebar from './Sidebar';
import '../App.css';

const Statements = () => {
  const { user } = useAuth();
  const [statements, setStatements] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStatement, setNewStatement] = useState({
    amount: '',
    transaction_type: 'expense',
    category: 'market',
    description: ''
  });

  // Mock data for statements - in a real app, this would come from your database
  useEffect(() => {
    setStatements([
      {
        id: 1,
        amount: -150.00,
        transaction_type: 'expense',
        category: 'market',
        description: 'Weekly groceries',
        date: '2023-05-15'
      },
      {
        id: 2,
        amount: 3000.00,
        transaction_type: 'income',
        category: 'salary',
        description: 'Monthly salary',
        date: '2023-05-01'
      },
      {
        id: 3,
        amount: -50.00,
        transaction_type: 'expense',
        category: 'food',
        description: 'Lunch at restaurant',
        date: '2023-05-18'
      }
    ]);
  }, []);

  const handleAddStatement = (e) => {
    e.preventDefault();
    
    // In a real app, this would be an API call to your Supabase database
    const statementToAdd = {
      id: statements.length + 1,
      ...newStatement,
      amount: parseFloat(newStatement.amount),
      date: new Date().toISOString().split('T')[0]
    };
    
    setStatements([statementToAdd, ...statements]);
    setNewStatement({
      amount: '',
      transaction_type: 'expense',
      category: 'market',
      description: ''
    });
    setShowAddForm(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewStatement(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Calculate totals
  const totalIncome = statements
    .filter(stmt => stmt.transaction_type === 'income')
    .reduce((sum, stmt) => sum + parseFloat(stmt.amount || 0), 0);
  
  const totalExpenses = statements
    .filter(stmt => stmt.transaction_type === 'expense')
    .reduce((sum, stmt) => sum + Math.abs(parseFloat(stmt.amount || 0)), 0);
  
  const netBalance = totalIncome - totalExpenses;

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <h1 className="page-title">Bank Statements</h1>
        
        {/* Stats cards */}
        <div className="stats-container">
          <div className="stat-card">
            <div>
              <div className="stat-label">Total Income</div>
              <div className="stat-value">R$ {totalIncome.toFixed(2)}</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div>
              <div className="stat-label">Total Expenses</div>
              <div className="stat-value">R$ {totalExpenses.toFixed(2)}</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div>
              <div className="stat-label">Net Balance</div>
              <div className="stat-value">R$ {netBalance.toFixed(2)}</div>
            </div>
          </div>
        </div>
        
        {/* Add statement button */}
        <div style={{ marginBottom: '1.5rem' }}>
          <button 
            className="btn btn-primary" 
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? 'Cancel' : '+ Add Statement'}
          </button>
        </div>
        
        {/* Add statement form */}
        {showAddForm && (
          <div className="card form-container">
            <h2>Add New Statement</h2>
            <form onSubmit={handleAddStatement}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="amount">Amount:</label>
                  <input
                    type="number"
                    id="amount"
                    name="amount"
                    value={newStatement.amount}
                    onChange={handleInputChange}
                    step="0.01"
                    min="0"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="transaction_type">Type:</label>
                  <select
                    id="transaction_type"
                    name="transaction_type"
                    value={newStatement.transaction_type}
                    onChange={handleInputChange}
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="category">Category:</label>
                  <select
                    id="category"
                    name="category"
                    value={newStatement.category}
                    onChange={handleInputChange}
                  >
                    <option value="market">Market</option>
                    <option value="food">Food</option>
                    <option value="drink">Drink</option>
                    <option value="gym">Gym</option>
                    <option value="transport">Transport</option>
                    <option value="entertainment">Entertainment</option>
                    <option value="salary">Salary</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="description">Description:</label>
                  <input
                    type="text"
                    id="description"
                    name="description"
                    value={newStatement.description}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              
              <button type="submit" className="btn btn-primary">
                Add Statement
              </button>
            </form>
          </div>
        )}
        
        {/* Statements table */}
        <div className="card">
          <h2>Statement History</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {statements.map((statement) => (
                  <tr key={statement.id}>
                    <td>{statement.date}</td>
                    <td>{statement.description}</td>
                    <td>{statement.category}</td>
                    <td>
                      <span className={statement.transaction_type === 'income' ? 'income-tag' : 'expense-tag'}>
                        {statement.transaction_type === 'income' ? 'Income' : 'Expense'}
                      </span>
                    </td>
                    <td className={statement.transaction_type === 'income' ? 'income-amount' : 'expense-amount'}>
                      {statement.transaction_type === 'income' ? '+' : '-'}R$ {Math.abs(statement.amount).toFixed(2)}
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

export default Statements;