import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Chart({ expenses }) {
  // Extract unique categories from expenses
  const categories = [...new Set(expenses.map((e) => e.category))];

  // Calculate totals per category
  const totals = categories.map(
    (c) =>
      expenses
        .filter((e) => e.category === c)
        .reduce((sum, e) => sum + e.amount, 0)
  );


  const hasData = categories.length > 0;

  const data = {
    labels: hasData ? categories : ["No Data"],
    datasets: [
      {
        data: hasData ? totals : [1], 
        backgroundColor: hasData
          ? [
              "#4CAF50",
              "#FF9800",
              "#2196F3",
              "#9C27B0",
              "#E91E63",
              "#795548",
            ]
          : ["#E0E0E0"], // gray placeholder
      },
    ],
  };

  return (
    <div className="p-4 mt-4">
      <h2 className="text-lg font-semibold mb-4">Spending by Category</h2>

      <div>
        {/* Pie Chart */}
        <Pie className="cursor-pointer" data={data} />

        {/* Text Summary */}
        <div>
          <h3 className="font-semibold mb-2 mt-4">Category Totals</h3>
          {hasData ? (
            <ul className="space-y-1">
              {categories.map((c, i) => (
                <li key={c} className="flex justify-between border-b pb-1">
                  <span>{c}</span>
                  <span className="font-medium">₹{totals[i]}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No expenses recorded yet</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Chart;
