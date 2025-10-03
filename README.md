# Expense Tracker Web Application

A modern, responsive expense tracking web application built with HTML, CSS, and JavaScript. This application helps users manage their personal finances by tracking expenses, income, and providing detailed analytics.

## Features

### 🏠 Dashboard
- **Balance Overview**: Current balance with visual indicators
- **Quick Stats**: Monthly income, expenses, and savings rate
- **Recent Transactions**: Latest expense entries with category labels
- **Quick Actions**: Fast access to add expenses/income and view reports

### 💳 Expense Management
- **Transaction List**: Comprehensive table view of all expenses
- **Advanced Filtering**: Filter by date range, category, and search terms
- **Category Management**: Visual category indicators with icons
- **CRUD Operations**: Add, edit, and delete expense entries

### 💰 Income Tracking
- **Income Records**: Track all income sources
- **Source Categorization**: Employment, freelance, investments, etc.
- **Monthly Summaries**: Total income calculations

### 📊 Reports & Analytics
- **Interactive Charts**: Pie charts for category breakdown
- **Trend Analysis**: Line charts showing monthly income vs expenses
- **Summary Statistics**: Highest spending categories, net balance, average daily spending
- **Export Options**: Ready for PDF/CSV export implementation

### 🏷️ Category Management
- **Expense Categories**: Food & Dining, Transportation, Shopping, etc.
- **Income Categories**: Employment, Freelance, Investment, etc.
- **Visual Indicators**: Color-coded categories with icons
- **CRUD Operations**: Add, edit, and delete categories

### 👤 Profile & Settings
- **User Profile**: Personal information management
- **Preferences**: Theme selection, currency settings, default views
- **Account Actions**: Password change, logout functionality

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **CSS Framework**: TailwindCSS for responsive design
- **Charts**: Chart.js for data visualization
- **Icons**: Font Awesome for UI icons
- **Architecture**: Vanilla JavaScript with class-based structure

## Responsive Design

The application is fully responsive and optimized for:

- **Desktop** (1024px+): Full sidebar navigation, multi-column layouts
- **Tablet** (768px - 1023px): Collapsible sidebar, mixed layouts
- **Mobile** (320px - 767px): Bottom tab navigation, single-column layout, floating action button

## File Structure

```
expense-tracker/
├── index.html          # Main HTML file
├── styles.css          # Custom CSS styles
├── script.js           # JavaScript application logic
├── README.md           # Project documentation
└── UI_STRUCTURE.md     # UI design reference
```

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required (uses CDN resources)

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start tracking your expenses!

### Usage
1. **Dashboard**: View your financial overview and quick stats
2. **Add Transactions**: Use the "Add Expense" or "Add Income" buttons
3. **View Reports**: Navigate to Reports for detailed analytics
4. **Manage Categories**: Customize your expense and income categories
5. **Update Profile**: Modify your personal information and preferences

## Key Features Implementation

### Navigation System
- **Desktop**: Fixed sidebar with full navigation
- **Mobile**: Hamburger menu with slide-out navigation
- **Active States**: Visual indicators for current page

### Data Management
- **Local Storage**: All data stored in browser's local storage
- **Dummy Data**: Pre-loaded with sample transactions for demonstration
- **Real-time Updates**: Dashboard updates immediately when data changes

### Chart Integration
- **Category Breakdown**: Doughnut chart showing expense distribution
- **Monthly Trends**: Line chart comparing income vs expenses
- **Responsive Charts**: Charts adapt to different screen sizes

### Form Handling
- **Modal Dialogs**: Clean modal interfaces for adding transactions
- **Form Validation**: Client-side validation for required fields
- **User Feedback**: Toast notifications for successful actions

## Customization

### Adding New Categories
1. Navigate to the Categories section
2. Click "Add Category" for expenses or income
3. Provide category name, icon, and color

### Modifying Chart Data
The charts automatically update based on your transaction data. To modify the data structure, update the `loadDummyData()` method in `script.js`.

### Styling Customization
- **Colors**: Modify the TailwindCSS classes in HTML
- **Layout**: Adjust the grid and flexbox classes
- **Custom Styles**: Add new styles in `styles.css`

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Future Enhancements

- **Data Persistence**: Backend integration for data storage
- **User Authentication**: Login/logout functionality
- **Data Export**: PDF and CSV export features
- **Recurring Transactions**: Automatic recurring expense/income
- **Budget Management**: Set and track budget limits
- **Dark Mode**: Complete dark theme implementation
- **Mobile App**: React Native or PWA version

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or support, please open an issue in the repository or contact the development team.

---

**Note**: This is a frontend-only application. For production use, consider implementing backend services for data persistence, user authentication, and data security.
