# SetDívidas

SetDívidas is a personal finance tracking application that helps users manage their expenses, income, and fixed costs. Built with React and Supabase, it provides a comprehensive dashboard to visualize your financial situation.

## Features

- **Authentication**: Email-based login and signup using Supabase Auth
- **Dashboard**: Overview of income, expenses, and net balance
- **Bank Statements**: Track all your transactions with categories
- **Fixed Costs Management**: Manage recurring monthly expenses and income (e.g., salary, rent)
- **Settings**: Update account information and password
- **Responsive Design**: Works on both desktop and mobile devices

## Technologies Used

- React 18
- Supabase (Authentication & Database)
- React Router DOM (Navigation)
- CSS (Styling)

## Installation

1. Clone the repository or create the project following the setup below
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a Supabase project at [supabase.com](https://supabase.com)
4. Copy your Supabase URL and Anon Key
5. Create a `.env` file in the root directory with the following:
   ```
   REACT_APP_SUPABASE_URL=your_supabase_project_url
   REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
6. Start the development server:
   ```bash
   npm start
   ```

## Project Structure

```
src/
├── components/           # React components
│   ├── Login.js          # Login/signup form
│   ├── Home.js           # Dashboard/home page
│   ├── Statements.js     # Bank statements/extratos page
│   ├── FixedCosts.js     # Fixed costs management page
│   ├── Settings.js       # Settings page
│   └── Sidebar.js        # Navigation sidebar
├── contexts/             # React contexts
│   └── AuthContext.js    # Authentication context
├── supabaseClient.js     # Supabase client configuration
├── App.js                # Main application component
└── index.js              # Entry point
```

## Database Schema

The application uses the following tables in Supabase:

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

## Pages

### Login Page
- Email-based authentication
- Signup option
- Password reset functionality

### Dashboard/Home
- Financial overview with key metrics
- Visual representation of income vs expenses

### Bank Statements
- View all transactions
- Add new transactions with amount, type, category, and description
- Filter and search capabilities (not yet implemented)

### Fixed Costs
- Manage recurring monthly expenses and income
- Set monthly salary
- Visualize fixed costs impact on finances

### Settings
- Update email address
- Change password
- Account management options

## How to Use

1. Sign up with your email address
2. Verify your email (if required by your Supabase settings)
3. Add your fixed costs (e.g., salary, rent)
4. Start tracking your bank statements
5. Monitor your financial health through the dashboard

## Environment Variables

You'll need to create a `.env` file with the following variables:

- `REACT_APP_SUPABASE_URL` - Your Supabase project URL
- `REACT_APP_SUPABASE_ANON_KEY` - Your Supabase anon key

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.