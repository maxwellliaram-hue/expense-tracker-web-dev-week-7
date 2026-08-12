const expenses = [
  { name: 'Groceries', amount: 42.5, category: 'Food' },
  { name: 'Train Ticket', amount: 18.75, category: 'Transport' },
  { name: 'Office Supplies', amount: 31.2, category: 'Other' }
];

function calculateTotal() {
  let total = 0;

  for (let i = 0; i < expenses.length; i++) {
    total += expenses[i].amount;
  }

  return (Math.round(total * 100) / 100).toFixed(2);
}

function renderExpenses() {
  const tableBody = document.getElementById('expenseTableBody');
  const totalAmount = document.getElementById('totalAmount');

  tableBody.innerHTML = '';

  for (let i = 0; i < expenses.length; i++) {
    const expense = expenses[i];
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${expense.name}</td>
      <td>$${Number(expense.amount).toFixed(2)}</td>
      <td>${expense.category}</td>
    `;

    tableBody.appendChild(row);
  }

  totalAmount.textContent = `$${calculateTotal()}`;
}

const addExpenseBtn = document.getElementById('addExpenseBtn');

addExpenseBtn.addEventListener('click', function (event) {
  event.preventDefault();

  const nameInput = document.getElementById('expenseName');
  const amountInput = document.getElementById('expenseAmount');
  const categoryInput = document.getElementById('expenseCategory');

  const name = nameInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  if (!name || !amount || amount <= 0) {
    alert('Please enter a valid expense name and amount.');
    return;
  }

  expenses.push({
    name: name,
    amount: amount,
    category: category
  });

  renderExpenses();
  document.getElementById('expenseForm').reset();
  nameInput.focus();
});

renderExpenses();
