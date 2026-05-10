// API configuration
// In development, it connects to localhost. After deployment, update this URL if necessary.
const API_URL = 'http://localhost:5000/expenses';

// DOM Elements
const expenseForm = document.getElementById('expense-form');
const titleInput = document.getElementById('title');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const dateInput = document.getElementById('date');
const submitBtn = document.getElementById('submit-btn');
const submitText = submitBtn.querySelector('span');
const spinner = document.getElementById('loading-spinner');
const expensesContainer = document.getElementById('expenses-container');
const totalAmountDisplay = document.getElementById('total-amount');

// Set today's date as default
dateInput.valueAsDate = new Date();

// State
let expenses = [];

// Initialize
document.addEventListener('DOMContentLoaded', fetchExpenses);

// Add event listener for form submission
expenseForm.addEventListener('submit', handleAddExpense);

/**
 * Fetch all expenses from the backend
 */
async function fetchExpenses() {
  try {
    expensesContainer.innerHTML = '<p class="loading-text">Loading expenses...</p>';
    
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error('Failed to fetch expenses');
    }
    
    expenses = await response.json();
    renderExpenses();
    updateTotal();
    
  } catch (error) {
    console.error('Error:', error);
    expensesContainer.innerHTML = `
      <div class="empty-text" style="color: var(--danger)">
        Failed to load expenses. Is the backend server running on port 5000?
      </div>
    `;
  }
}

/**
 * Handle form submission to add a new expense
 */
async function handleAddExpense(e) {
  e.preventDefault();
  
  // Get values from form
  const title = titleInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;
  const date = dateInput.value;
  
  // Basic validation
  if (!title || !amount || !category || !date) {
    alert('Please fill in all fields');
    return;
  }
  
  // Prepare data
  const newExpense = {
    title,
    amount,
    category,
    date
  };
  
  // Update UI to show loading
  setLoadingState(true);
  
  try {
    // Send POST request to backend
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newExpense)
    });
    
    if (!response.ok) {
      throw new Error('Failed to add expense');
    }
    
    const savedExpense = await response.json();
    
    // Add new expense to our local state array
    expenses.unshift(savedExpense); // Add to beginning (newest first)
    
    // Re-render and update UI
    renderExpenses();
    updateTotal();
    
    // Reset form (except date)
    titleInput.value = '';
    amountInput.value = '';
    categoryInput.value = '';
    
  } catch (error) {
    console.error('Error:', error);
    alert('Failed to add expense. Check console for details.');
  } finally {
    // Revert UI loading state
    setLoadingState(false);
  }
}

/**
 * Delete an expense
 */
async function deleteExpense(id) {
  // Confirm deletion
  if (!confirm('Are you sure you want to delete this expense?')) {
    return;
  }
  
  try {
    // Find the card element to show deleting state
    const card = document.getElementById(`expense-${id}`);
    if (card) {
      card.style.opacity = '0.5';
      card.querySelector('.btn-delete').innerHTML = '...';
    }
    
    // Send DELETE request to backend
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete expense');
    }
    
    // Remove from local state
    expenses = expenses.filter(expense => expense._id !== id);
    
    // Animate removal then re-render
    if (card) {
      card.style.transform = 'translateX(100%)';
      setTimeout(() => {
        renderExpenses();
        updateTotal();
      }, 300);
    } else {
      renderExpenses();
      updateTotal();
    }
    
  } catch (error) {
    console.error('Error:', error);
    alert('Failed to delete expense.');
    // Re-render to fix any stuck UI states
    renderExpenses();
  }
}

/**
 * Render expenses to the DOM
 */
function renderExpenses() {
  if (expenses.length === 0) {
    expensesContainer.innerHTML = `
      <div class="empty-text">
        <p>No expenses found.</p>
        <p style="font-size: 0.8rem; margin-top: 0.5rem; opacity: 0.7;">Add one using the form!</p>
      </div>
    `;
    return;
  }
  
  expensesContainer.innerHTML = '';
  
  expenses.forEach(expense => {
    // Format the date
    const dateObj = new Date(expense.date);
    const dateStr = dateObj.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
    
    // Format the amount
    const amountStr = expense.amount.toFixed(2);
    
    // Determine category class for the side border color
    const catClass = `cat-${expense.category.toLowerCase()}`;
    
    // Create card element
    const card = document.createElement('div');
    card.className = `expense-card ${catClass}`;
    card.id = `expense-${expense._id}`;
    
    card.innerHTML = `
      <div class="expense-info">
        <div class="expense-title">${escapeHTML(expense.title)}</div>
        <div class="expense-meta">
          <span class="expense-category">${expense.category}</span>
          <span class="expense-date">${dateStr}</span>
        </div>
      </div>
      <div class="expense-actions">
        <div class="expense-amount">₹${amountStr}</div>
        <button class="btn-delete" onclick="deleteExpense('${expense._id}')" title="Delete Expense">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 6h18"></path>
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    `;
    
    expensesContainer.appendChild(card);
  });
}

/**
 * Calculate and display total amount
 */
function updateTotal() {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  totalAmountDisplay.textContent = '₹' + total.toFixed(2);
}

/**
 * Toggle button loading state
 */
function setLoadingState(isLoading) {
  if (isLoading) {
    submitText.classList.add('hidden');
    spinner.classList.remove('hidden');
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';
  } else {
    submitText.classList.remove('hidden');
    spinner.classList.add('hidden');
    submitBtn.disabled = false;
    submitBtn.style.opacity = '1';
  }
}

/**
 * Utility to prevent XSS when rendering user input
 */
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
