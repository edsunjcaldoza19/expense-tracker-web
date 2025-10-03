// Expense Tracker JavaScript
// Main application logic and functionality

class ExpenseTracker {
    constructor() {
        this.currentPage = 'dashboard';
        this.expenses = [];
        this.income = [];
        this.categories = {
            expenses: [
                { id: 1, name: 'Food & Dining', icon: 'fas fa-utensils', color: 'red' },
                { id: 2, name: 'Transportation', icon: 'fas fa-car', color: 'blue' },
                { id: 3, name: 'Shopping', icon: 'fas fa-shopping-bag', color: 'green' },
                { id: 4, name: 'Entertainment', icon: 'fas fa-film', color: 'purple' },
                { id: 5, name: 'Bills & Utilities', icon: 'fas fa-file-invoice', color: 'yellow' }
            ],
            income: [
                { id: 1, name: 'Employment', icon: 'fas fa-briefcase', color: 'green' },
                { id: 2, name: 'Freelance', icon: 'fas fa-laptop', color: 'blue' },
                { id: 3, name: 'Investment', icon: 'fas fa-chart-line', color: 'purple' },
                { id: 4, name: 'Other', icon: 'fas fa-plus', color: 'gray' }
            ]
        };
        
        this.init();
    }

    init() {
        this.loadDummyData();
        this.setupEventListeners();
        this.initializeCharts();
        this.showPage('dashboard');
    }

    loadDummyData() {
        // Load dummy expense data
        this.expenses = [
            {
                id: 1,
                date: '2023-12-15',
                category: 'Food & Dining',
                description: 'Grocery Shopping',
                amount: 85.50,
                type: 'expense'
            },
            {
                id: 2,
                date: '2023-12-14',
                category: 'Transportation',
                description: 'Gas Station',
                amount: 45.00,
                type: 'expense'
            },
            {
                id: 3,
                date: '2023-12-13',
                category: 'Shopping',
                description: 'Online Shopping',
                amount: 120.00,
                type: 'expense'
            },
            {
                id: 4,
                date: '2023-12-12',
                category: 'Entertainment',
                description: 'Movie Tickets',
                amount: 25.00,
                type: 'expense'
            },
            {
                id: 5,
                date: '2023-12-10',
                category: 'Bills & Utilities',
                description: 'Electric Bill',
                amount: 120.00,
                type: 'expense'
            }
        ];

        // Load dummy income data
        this.income = [
            {
                id: 1,
                date: '2023-12-01',
                source: 'Salary',
                category: 'Employment',
                amount: 3000.00,
                type: 'income'
            },
            {
                id: 2,
                date: '2023-12-05',
                source: 'Freelance Work',
                category: 'Freelance',
                amount: 200.00,
                type: 'income'
            }
        ];
    }

    setupEventListeners() {
        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const sidebar = document.getElementById('sidebar');
        
        mobileMenuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('-translate-x-full');
        });

        // Profile dropdown toggle
        const profileDropdownBtn = document.getElementById('profile-dropdown-btn');
        const profileDropdown = document.getElementById('profile-dropdown');
        
        if (profileDropdownBtn && profileDropdown) {
            profileDropdownBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                profileDropdown.classList.toggle('hidden');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!profileDropdownBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
                    profileDropdown.classList.add('hidden');
                }
            });

            // Handle dropdown menu items
            const profileLink = profileDropdown.querySelector('a[href="#profile"]');
            const settingsLink = profileDropdown.querySelector('a[href="#settings"]');
            const logoutBtn = document.getElementById('logout-btn');

            if (profileLink) {
                profileLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showPage('profile');
                    profileDropdown.classList.add('hidden');
                });
            }

            if (settingsLink) {
                settingsLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showPage('profile');
                    profileDropdown.classList.add('hidden');
                });
            }

            if (logoutBtn) {
                logoutBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.handleLogout();
                    profileDropdown.classList.add('hidden');
                });
            }
        }

        // Navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.getAttribute('href').substring(1);
                this.showPage(page);
                
                // Close mobile menu if open
                sidebar.classList.add('-translate-x-full');
            });
        });

        // Quick action buttons
        const quickActionBtns = document.querySelectorAll('[data-action]');
        quickActionBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = btn.getAttribute('data-action');
                this.handleQuickAction(action);
            });
        });

        // Search functionality
        const searchInput = document.querySelector('input[placeholder="Search transactions..."]');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }

        // Filter functionality
        const filterBtns = document.querySelectorAll('[data-filter]');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = btn.getAttribute('data-filter');
                this.applyFilter(filter);
            });
        });

        // Add transaction buttons - using more specific selectors
        const addExpenseBtns = document.querySelectorAll('button');
        addExpenseBtns.forEach(btn => {
            if (btn.textContent.includes('Add Expense')) {
                btn.addEventListener('click', () => this.showAddTransactionModal('expense'));
            }
            if (btn.textContent.includes('Add Income')) {
                btn.addEventListener('click', () => this.showAddTransactionModal('income'));
            }
        });

        // Mobile FAB button
        const mobileFab = document.querySelector('.fixed.bottom-6.right-6');
        if (mobileFab) {
            mobileFab.addEventListener('click', () => this.showAddTransactionModal('expense'));
        }
    }

    showPage(pageId) {
        // Hide all pages
        const pages = document.querySelectorAll('.page-section');
        pages.forEach(page => page.classList.add('hidden'));

        // Show selected page
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.remove('hidden');
            targetPage.classList.add('page-transition');
        }

        // Update navigation active state
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${pageId}`) {
                link.classList.add('active');
            }
        });

        // Update page title
        const pageTitle = document.getElementById('page-title');
        const titles = {
            dashboard: 'Dashboard',
            expenses: 'Expenses',
            income: 'Income',
            reports: 'Reports & Analytics',
            categories: 'Categories',
            profile: 'Profile & Settings'
        };
        
        if (pageTitle && titles[pageId]) {
            pageTitle.textContent = titles[pageId];
        }

        this.currentPage = pageId;

        // Refresh data for specific pages
        if (pageId === 'reports') {
            this.updateCharts();
        }
    }

    handleQuickAction(action) {
        switch (action) {
            case 'add-expense':
                this.showAddTransactionModal('expense');
                break;
            case 'add-income':
                this.showAddTransactionModal('income');
                break;
            case 'view-reports':
                this.showPage('reports');
                break;
        }
    }

    handleSearch(query) {
        // Implement search functionality
        console.log('Searching for:', query);
        // This would filter the current view based on the search query
    }

    applyFilter(filter) {
        // Implement filter functionality
        console.log('Applying filter:', filter);
        // This would apply filters to the current view
    }

    showAddTransactionModal(type) {
        // Create and show modal for adding transactions
        const modal = this.createTransactionModal(type);
        document.body.appendChild(modal);
        
        // Show modal with animation
        modal.style.opacity = '0';
        modal.style.transform = 'scale(0.9)';
        setTimeout(() => {
            modal.style.opacity = '1';
            modal.style.transform = 'scale(1)';
        }, 10);
    }

    createTransactionModal(type) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'modal-title');
        
        modal.innerHTML = `
            <div class="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
                <div class="flex justify-between items-center mb-4">
                    <h3 id="modal-title" class="text-lg font-semibold">Add ${type === 'expense' ? 'Expense' : 'Income'}</h3>
                    <button class="close-modal text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded" aria-label="Close modal">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <form id="transaction-form">
                    <div class="space-y-4">
                        <div>
                            <label for="amount" class="block text-sm font-medium text-gray-700 mb-2">Amount *</label>
                            <input type="number" id="amount" name="amount" step="0.01" required 
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                   placeholder="0.00">
                        </div>
                        <div>
                            <label for="description" class="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                            <input type="text" id="description" name="description" required 
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                   placeholder="Enter description">
                        </div>
                        <div>
                            <label for="category" class="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                            <select id="category" name="category" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="">Select a category</option>
                                ${this.categories[type === 'expense' ? 'expenses' : 'income'].map(cat => 
                                    `<option value="${cat.name}">${cat.name}</option>`
                                ).join('')}
                            </select>
                        </div>
                        <div>
                            <label for="date" class="block text-sm font-medium text-gray-700 mb-2">Date *</label>
                            <input type="date" id="date" name="date" required 
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                   value="${new Date().toISOString().split('T')[0]}">
                        </div>
                    </div>
                    <div class="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3 mt-6">
                        <button type="button" class="close-modal px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
                            Cancel
                        </button>
                        <button type="submit" class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
                            Add ${type === 'expense' ? 'Expense' : 'Income'}
                        </button>
                    </div>
                </form>
            </div>
        `;

        // Add event listeners
        const closeBtn = modal.querySelector('.close-modal');
        const form = modal.querySelector('#transaction-form');
        
        closeBtn.addEventListener('click', () => {
            this.closeModal(modal);
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleTransactionSubmit(e, type);
            this.closeModal(modal);
        });

        // Close on backdrop click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modal);
            }
        });

        // Close on Escape key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                this.closeModal(modal);
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);

        // Focus on first input
        setTimeout(() => {
            const firstInput = modal.querySelector('input');
            if (firstInput) firstInput.focus();
        }, 100);

        return modal;
    }

    closeModal(modal) {
        modal.style.opacity = '0';
        modal.style.transform = 'scale(0.9)';
        setTimeout(() => {
            modal.remove();
        }, 200);
    }

    handleTransactionSubmit(event, type) {
        const formData = new FormData(event.target);
        const transaction = {
            id: Date.now(),
            amount: parseFloat(formData.get('amount')),
            description: formData.get('description'),
            category: formData.get('category'),
            date: formData.get('date'),
            type: type
        };

        if (type === 'expense') {
            this.expenses.push(transaction);
        } else {
            this.income.push(transaction);
        }

        this.showToast(`${type === 'expense' ? 'Expense' : 'Income'} added successfully!`, 'success');
        this.updateDashboard();
    }

    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} text-${type === 'success' ? 'green' : 'red'}-500 mr-2"></i>
                <span>${message}</span>
            </div>
        `;

        document.body.appendChild(toast);

        // Show toast
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);

        // Hide toast after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }

    updateDashboard() {
        // Update dashboard with current data
        const totalExpenses = this.expenses.reduce((sum, expense) => sum + expense.amount, 0);
        const totalIncome = this.income.reduce((sum, income) => sum + income.amount, 0);
        const balance = totalIncome - totalExpenses;

        // Update balance display
        const balanceElement = document.querySelector('.text-3xl.font-bold');
        if (balanceElement) {
            balanceElement.textContent = `$${balance.toFixed(2)}`;
        }

        // Update monthly totals
        const monthlyExpenses = this.getMonthlyTotal(this.expenses);
        const monthlyIncome = this.getMonthlyTotal(this.income);

        // Update expense total
        const expenseTotalElement = document.querySelector('.text-2xl.font-bold.text-red-600');
        if (expenseTotalElement) {
            expenseTotalElement.textContent = `$${monthlyExpenses.toFixed(2)}`;
        }

        // Update income total
        const incomeTotalElement = document.querySelector('.text-2xl.font-bold.text-green-600');
        if (incomeTotalElement) {
            incomeTotalElement.textContent = `$${monthlyIncome.toFixed(2)}`;
        }

        // Update savings rate
        const savingsRate = monthlyIncome > 0 ? ((monthlyIncome - monthlyExpenses) / monthlyIncome * 100) : 0;
        const savingsElement = document.querySelector('.text-2xl.font-bold.text-blue-600');
        if (savingsElement) {
            savingsElement.textContent = `${Math.round(savingsRate)}%`;
        }
    }

    getMonthlyTotal(transactions) {
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        return transactions
            .filter(transaction => {
                const transactionDate = new Date(transaction.date);
                return transactionDate.getMonth() === currentMonth && 
                       transactionDate.getFullYear() === currentYear;
            })
            .reduce((sum, transaction) => sum + transaction.amount, 0);
    }

    initializeCharts() {
        // Initialize Chart.js charts
        this.initializeCategoryChart();
        this.initializeTrendsChart();
    }

    initializeCategoryChart() {
        const ctx = document.getElementById('categoryChart');
        if (!ctx) return;

        const categoryData = this.getCategoryBreakdown();
        
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: categoryData.labels,
                datasets: [{
                    data: categoryData.data,
                    backgroundColor: [
                        '#ef4444', // red
                        '#3b82f6', // blue
                        '#10b981', // green
                        '#8b5cf6', // purple
                        '#f59e0b'  // yellow
                    ],
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }

    initializeTrendsChart() {
        const ctx = document.getElementById('trendsChart');
        if (!ctx) return;

        const trendsData = this.getTrendsData();
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: trendsData.labels,
                datasets: [{
                    label: 'Expenses',
                    data: trendsData.expenses,
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4
                }, {
                    label: 'Income',
                    data: trendsData.income,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + value;
                            }
                        }
                    }
                },
                plugins: {
                    legend: {
                        position: 'top',
                    }
                }
            }
        });
    }

    getCategoryBreakdown() {
        const categoryTotals = {};
        
        this.expenses.forEach(expense => {
            if (categoryTotals[expense.category]) {
                categoryTotals[expense.category] += expense.amount;
            } else {
                categoryTotals[expense.category] = expense.amount;
            }
        });

        return {
            labels: Object.keys(categoryTotals),
            data: Object.values(categoryTotals)
        };
    }

    getTrendsData() {
        // Generate sample trend data for the last 6 months
        const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const expenses = [1200, 1350, 1100, 1400, 1250, 1000];
        const income = [3000, 3000, 3200, 3000, 3000, 3200];

        return {
            labels: months,
            expenses: expenses,
            income: income
        };
    }

    updateCharts() {
        // Update charts when reports page is viewed
        if (this.currentPage === 'reports') {
            // Re-initialize charts with updated data
            this.initializeCharts();
        }
    }

    handleLogout() {
        // Show confirmation dialog
        if (confirm('Are you sure you want to logout?')) {
            this.showToast('Logged out successfully!', 'success');
            // In a real app, this would redirect to login page
            console.log('User logged out');
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.expenseTracker = new ExpenseTracker();
});

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ExpenseTracker;
}
