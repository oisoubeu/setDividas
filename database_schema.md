# SetDívidas - Database Schema

## Tables

### 1. Users
- `id` (UUID) - Primary key, references auth.users.id
- `email` (TEXT) - User's email address
- `created_at` (TIMESTAMP) - Account creation timestamp
- `updated_at` (TIMESTAMP) - Last update timestamp

### 2. Bank Statements (Extratos)
- `id` (UUID) - Primary key
- `user_id` (UUID) - Foreign key to users table
- `amount` (NUMERIC) - Transaction amount (positive for income, negative for expenses)
- `transaction_type` (TEXT) - 'income' or 'expense'
- `category` (TEXT) - Category of the transaction (e.g., 'market', 'food', 'drink', 'gym')
- `description` (TEXT) - Optional description of the transaction
- `date` (DATE) - Date of the transaction
- `created_at` (TIMESTAMP) - Record creation timestamp
- `updated_at` (TIMESTAMP) - Last update timestamp

### 3. Fixed Costs
- `id` (UUID) - Primary key
- `user_id` (UUID) - Foreign key to users table
- `name` (TEXT) - Name of the fixed cost (e.g., 'rent', 'subscription')
- `amount` (NUMERIC) - Amount of the fixed cost
- `category` (TEXT) - Category of the fixed cost
- `is_income` (BOOLEAN) - Whether this is a fixed income (e.g., salary) or expense
- `created_at` (TIMESTAMP) - Record creation timestamp
- `updated_at` (TIMESTAMP) - Last update timestamp

### 4. User Settings
- `id` (UUID) - Primary key, references auth.users.id
- `monthly_salary` (NUMERIC) - User's monthly salary/income
- `currency` (TEXT) - Currency code (e.g., 'BRL')
- `created_at` (TIMESTAMP) - Record creation timestamp
- `updated_at` (TIMESTAMP) - Last update timestamp