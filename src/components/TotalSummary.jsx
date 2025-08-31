import React from "react";

function TotalSummary({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const categories = ["Food", "Travel", "Bills", "Others"];
  const categoryTotals = categories.map((c) =>
    expenses
      .filter((e) => e.category === c)
      .reduce((sum, e) => sum + e.amount, 0)
  );

  const maxCategory = categories[categoryTotals.indexOf(Math.max(...categoryTotals))];

  return (
    <div className="p-4 mt-4">
      <h2 className="text-lg font-semibold mb-2">Expense Summary</h2>
      
      {/* Total */}
      <p className="text-2xl font-medium mb-4">₹{total.toFixed(2)}</p>

      {/* Category */}
      <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
        {categories.map((c, i) => (
          <div
            key={c}
            className="p-3 bg-gray-50 rounded border"
          >
            <p className="font-medium">{c}</p>
            <p className="text-blue-600 font-bold">₹{categoryTotals[i].toFixed(2)}</p>
          </div>
        ))}
      </div>

      {/* Spending */}
      {total > 0 && (
        <p className="mt-4 text-sm text-gray-600">
          Biggest spending in: <span className="font-semibold">{maxCategory}</span>
        </p>
      )}
    </div>
  );
}

export default TotalSummary;
