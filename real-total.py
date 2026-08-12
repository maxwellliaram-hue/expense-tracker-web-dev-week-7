def total_amounts(expenses):
    total = 0
    for expense in expenses:
        total += expense[1]
    return total


expenses = [
    ("Groceries", 42.50),
    ("Train Ticket", 18.75),
    ("Office Supplies", 31.20),
]

print(f"Total Amount: ${total_amounts(expenses):.2f}")
