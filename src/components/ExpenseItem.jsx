import React from "react";

function ExpenseItem({ expense, onDelete }) {
  const formatAmount = (amt) =>
    amt.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
    });

  const formatDate = (d) =>
    new Date(d).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <li className="flex justify-between items-center border-b py-4 px-4">
      <div className="flex flex-col">
        <span className="font-semibold">{formatAmount(expense.amount)}</span>
        <span className="text-sm text-gray-600">
          {expense.category} · {formatDate(expense.date)}
          {expense.note && ` · ${expense.note}`}
        </span>
      </div>

      <button
        onClick={() => onDelete(expense.id)}
        className="text-red-600 bg-red-100 hover:bg-red-200 px-3 py-1 rounded-lg text-sm transition cursor-pointer"
      >
        Delete
      </button>
    </li>
  );
}

export default ExpenseItem;
