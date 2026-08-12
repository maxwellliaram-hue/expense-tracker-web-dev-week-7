# Expense Tracker - Fully Interactive Application

A breakthrough web application that demonstrates core JavaScript fundamentals: arrays, objects, functions, event listeners, and DOM manipulation. This tracker stores expenses properly, renders them dynamically, and makes the form fully functional—all without page refreshes.

## 🎯 Project Overview

This is the week your tracker becomes a *real, working application*. You'll replace static HTML with dynamic, data-driven rendering. The form actually functions. The table updates live. Everything is wired with events.

### What You'll Learn

- **Arrays of Objects** — Store structured data properly
- **Array Looping & Math Methods** — Calculate totals accurately
- **Dynamic DOM Rendering** — Build HTML from data, not hard code it
- **Event Listeners** — Wire up user interactions
- **Form Validation** — Ensure quality data before storing

## 📋 The Four Breakthrough Parts

### Part 1: Store Expenses as an Array of Objects

**The Problem:** Separate variables are messy and don't scale.

**The Solution:** A single array where each expense is an object.

```javascript
const expenses = [
  { name: "Coffee", amount: 4.50, category: "Food" },
  { name: "Bus fare", amount: 2.75, category: "Transport" },
  { name: "Movie ticket", amount: 12.00, category: "Entertainment" }
];
```

**Why This Matters:**
- Keeps related data together
- Easy to loop through
- Scales to hundreds of expenses
- Each object has the same shape

**Key Properties:**
- `name` — What the expense is for
- `amount` — How much it cost (in dollars)
- `category` — Which category it belongs to (Food, Transport, Entertainment, Other)

---

### Part 2: Write a Function to Calculate the Total

**The Problem:** You need to add up all amounts, but floating-point math in JavaScript is tricky.

**The Solution:** Loop through the array, sum the amounts, format to 2 decimal places.

```javascript
function calculateTotal(arr) {
  let total = 0;
  
  // Loop through every expense
  for (let i = 0; i < arr.length; i++) {
    total += arr[i].amount;
  }
  
  // Round to 2 decimal places using Math.round()
  // Multiply by 100, round, then divide by 100
  return Math.round(total * 100) / 100;
}
```

**Why the Math.round() Trick?**

JavaScript floats leak artifacts:
```javascript
0.1 + 0.2                    // Returns 0.30000000000000004 ❌
Math.round(0.30000000000000004 * 100) / 100  // Returns 0.3 ✅

7 * 1.1                      // Returns 7.700000000000001 ❌
Math.round(7.7 * 100) / 100  // Returns 7.7 ✅
```

**Usage:**
```javascript
const total = calculateTotal(expenses);
console.log(total); // 19.25 (formatted correctly)
```

---

### Part 3: Render the Table to the DOM

**The Problem:** Hardcoding HTML means your table doesn't reflect the actual data.

**The Solution:** Build the table dynamically from the array every time data changes.

```javascript
function renderTable(arr) {
  const container = document.getElementById('tableContainer');
  
  // Handle empty state
  if (arr.length === 0) {
    container.innerHTML = '<p class="empty-state">No expenses yet</p>';
    return;
  }
  
  // Build the table from scratch
  let html = '<table><thead><tr>';
  html += '<th>Expense</th><th>Category</th><th>Amount</th><th></th>';
  html += '</tr></thead><tbody>';
  
  // Loop through array and add a row for each expense
  arr.forEach((expense, index) => {
    html += `
      <tr>
        <td>${expense.name}</td>
        <td><span class="badge">${expense.category}</span></td>
        <td class="amount">$${expense.amount.toFixed(2)}</td>
        <td><button onclick="deleteExpense(${index})">×</button></td>
      </tr>
    `;
  });
  
  html += '</tbody></table>';
  container.innerHTML = html; // Replaces old content with new
}
```

**Why This Matters:**
- Table is always in sync with the data
- Add an expense → table updates automatically
- Delete an expense → table updates automatically
- No manual HTML editing
- This pattern scales to thousands of rows

**Key Concepts:**
- `container.innerHTML = html` clears and rebuilds the table
- `forEach()` loops through the array
- Template literals (backticks) make building strings easy
- `.toFixed(2)` formats amounts to 2 decimals for display

---

### Part 4: Wire Up the Form with Event Listeners

**The Problem:** The form doesn't do anything when you click "Add expense".

**The Solution:** Add an event listener that reads the form, validates it, updates the array, and re-renders.

```javascript
document.getElementById('addBtn').addEventListener('click', () => {
  // Step 1: Read form values
  const name = document.getElementById('expenseName').value.trim();
  const amount = parseFloat(document.getElementById('expenseAmount').value);
  const category = document.getElementById('expenseCategory').value;
  
  // Step 2: Validate (prevent bad data)
  if (!name || !amount || !category || amount <= 0) {
    alert('Please fill in all fields with valid values');
    return; // Exit early if validation fails
  }
  
  // Step 3: Create object and add to array
  expenses.push({ name, amount, category });
  
  // Step 4: Re-render the table (no page refresh!)
  renderTable(expenses);
  
  // Step 5: Update statistics
  updateStats();
  
  // Step 6: Clear the form for next entry
  clearForm();
});
```

**The Flow (Every Time You Click "Add Expense"):**
```
User fills form & clicks button
         ↓
Event listener fires
         ↓
Read form inputs (name, amount, category)
         ↓
Validate data (is it complete? Is amount positive?)
         ↓
Create new expense object
         ↓
Push to expenses array
         ↓
Call renderTable() — updates the table on screen
         ↓
Call updateStats() — updates totals and counts
         ↓
Clear form inputs
         ↓
User can add another expense immediately
```

**No Page Refresh!** This is the breakthrough. Traditional forms would reload the page. Event listeners keep you on the same page and update just the parts that changed.

---

## 🛠️ How to Use

### Adding an Expense

1. Enter an expense name (e.g., "Coffee")
2. Enter the amount (e.g., 4.50)
3. Select a category from the dropdown
4. Click "Add expense" (or press Enter)
5. The table updates immediately with your new expense
6. The total and count update automatically

### Deleting an Expense

- Click the `×` button next to any expense
- It removes from the array
- Table re-renders automatically

### Viewing Statistics

- **Total Expenses** — Sum of all amounts (rounded to 2 decimals)
- **Number of Expenses** — Count of items in the array

---

## 📊 Data Structure

Every expense is an object with three properties:

```javascript
{
  name: string,        // What it's for: "Coffee", "Uber", etc.
  amount: number,      // Cost in dollars: 4.50, 12.00, etc.
  category: string     // One of: "Food", "Transport", "Entertainment", "Other"
}
```

The entire dataset is a single array:

```javascript
const expenses = [
  { name: "Coffee", amount: 4.50, category: "Food" },
  { name: "Bus fare", amount: 2.75, category: "Transport" },
  { name: "Movie ticket", amount: 12.00, category: "Entertainment" }
];
```

---

## 🔧 Core Functions

### `calculateTotal(arr)`
Loops through array, sums amounts, formats to 2 decimals.
- **Input:** Array of expense objects
- **Output:** Number formatted to 2 decimal places
- **Example:** `calculateTotal(expenses)` → `19.25`

### `renderTable(arr)`
Clears table container, builds table dynamically from array.
- **Input:** Array of expense objects
- **Output:** Updates DOM (no return value)
- **Side Effect:** Replaces table HTML on page

### `updateStats()`
Updates the total and count displays.
- **Input:** None (reads from `expenses` array)
- **Output:** Updates DOM
- **Calls:** `calculateTotal()` and `.toFixed()`

### `addExpense()`
Event handler for the "Add expense" button.
- **Input:** Form values (reads from DOM)
- **Output:** Updates array and page
- **Steps:** Validate → Push → Re-render → Update stats → Clear form

### `deleteExpense(index)`
Removes an expense from the array and re-renders.
- **Input:** Index of expense to remove
- **Output:** Updates array and page

### `clearForm()`
Resets all form inputs to empty.
- **Input:** None
- **Output:** Clears form, sets focus to first input

---

## ✅ What You're Being Assessed On

1. **Array-of-Objects Structure** ✓
   - Data is stored in a single array
   - Each item is an object with name, amount, category
   - No separate variables for each expense

2. **Accurate Total Calculation** ✓
   - Uses loop to sum all amounts
   - Uses `Math.round()` to format to 2 decimal places
   - Handles edge cases (empty array, negative numbers)

3. **Dynamic DOM Rendering** ✓
   - Table is built from array, not hardcoded
   - Table updates when array changes
   - Empty state when no expenses
   - Each row shows correct data

4. **Working Add-Expense Flow** ✓
   - Form input values are read
   - Data is validated before storing
   - New object is created and pushed to array
   - Table re-renders without page refresh
   - Stats update automatically
   - Form clears for next entry

---

## 🎓 Key JavaScript Concepts Demonstrated

| Concept | Used For | Example |
|---------|----------|---------|
| **Arrays** | Storing multiple expenses | `const expenses = [...]` |
| **Objects** | Grouping related properties | `{ name, amount, category }` |
| **for loop** | Iterating through array | `for (let i = 0; i < arr.length; i++)` |
| **forEach()** | Looping cleaner syntax | `arr.forEach(exp => {...})` |
| **Math.round()** | Formatting decimals | `Math.round(total * 100) / 100` |
| **String methods** | Cleaning input | `name.trim()` |
| **Template literals** | Building HTML strings | `` `<tr>...</tr>` `` |
| **DOM methods** | Updating page | `getElementById()`, `innerHTML` |
| **Event listeners** | User interactions | `addEventListener('click', ...)` |
| **Form validation** | Ensuring quality data | `if (!name || !amount) {...}` |
| **Arrow functions** | Concise function syntax | `() => { ... }` |

---

## 🚀 How to Run

1. Open the interactive widget (click "Expand" if needed)
2. Fill in the form fields:
   - Expense name
   - Amount (number with decimals)
   - Category (dropdown)
3. Click "Add expense"
4. Watch the table and stats update instantly
5. Try adding several expenses
6. Delete one to see the total update
7. Try leaving a field blank and clicking "Add" — validation prevents bad data

---

## 💡 Pro Tips

**Validation is crucial:**
- The form checks that all fields are filled
- Prevents negative amounts
- Prevents empty names
- This keeps bad data out of your array

**Why re-render the entire table?**
- Simpler than finding and updating one row
- No bugs from partial updates
- Always guaranteed to match the array
- In a real app with thousands of rows, you'd optimize, but this approach is bulletproof

**The event listener is the bridge:**
- User action (click) → Event fires
- Event reads form → Creates object → Updates array
- Array change → Function re-renders
- Page updates instantly
- This is how all interactive apps work

---

## 🔄 The Loop: Data → Function → Event

This project demonstrates the core loop of interactive applications:

```
┌─────────────────────┐
│   User Action       │
│   (click button)    │
└──────────┬──────────┘
           │
           ↓
┌─────────────────────┐
│   Event Listener    │
│   (read form)       │
└──────────┬──────────┘
           │
           ↓
┌─────────────────────┐
│   Update Data       │
│   (push to array)   │
└──────────┬──────────┘
           │
           ↓
┌─────────────────────┐
│   Call Function     │
│   (renderTable)     │
└──────────┬──────────┘
           │
           ↓
┌─────────────────────┐
│   Update Page       │
│   (DOM changes)     │
└──────────┬──────────┘
           │
           ↓
       User sees
       new table
       (no refresh!)
```

Every interactive app follows this pattern. Master it here, and you can build anything.

---

## 📝 Summary

| Part | Concept | Outcome |
|------|---------|---------|
| 1 | Array of objects | One data structure for all expenses |
| 2 | Calculate total | Sum amounts, format to 2 decimals |
| 3 | Render to DOM | Table always matches data |
| 4 | Event listeners | Form works, no page refresh |

You now have a **fully interactive application** that stores data properly, displays it dynamically, and responds to user input in real time.

---

## 🎉 You've Built:

✅ A real data model (array of objects)
✅ A calculation function with proper formatting
✅ Dynamic DOM rendering that scales
✅ An event-driven form that works
✅ Validation to prevent bad data
✅ A complete interactive application

**This is no longer a static HTML page. This is a working application.**

---

## Next Steps

Once you master this pattern:

1. **Add more features** — Edit expenses, sort by category, filter by date
2. **Persist data** — Save to `localStorage` so expenses survive page refresh
3. **Add charts** — Visualize spending by category
4. **Build a backend** — Store expenses on a server instead of in memory
5. **Scale it up** — Add users, authentication, real database

But first, make sure you deeply understand Parts 1-4. They're the foundation of everything that comes next.

---

## 🙋 Troubleshooting

**Form doesn't add expenses?**
- Check that the button has `onclick="addExpense()"` OR a working event listener
- Verify form input IDs match the JavaScript (`getElementById` calls)

**Table doesn't update?**
- Make sure `renderTable()` is called after adding an expense
- Check that `container.innerHTML = html` is actually replacing the old table

**Total shows wrong amount?**
- Verify `calculateTotal()` is looping through all items
- Check that `Math.round()` is formatting correctly
- Use browser console to log the array: `console.log(expenses)`

**Validation not working?**
- Make sure the `if` statement checks all three fields
- Verify `amount <= 0` is being caught
- Check `.trim()` on the name to remove whitespace

---

**Built to understand. Built to scale. Built to inspire.**

</html>
