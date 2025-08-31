import React from "react";
import ExpenseItem from "./ExpenseItem";

// Helpers to group by recency
function startOfDay(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}
function daysDiff(a, b) {
  const DAY = 24 * 60 * 60 * 1000;
  return Math.floor((startOfDay(a) - startOfDay(b)) / DAY);
}
function sectionTitle(dateStr) {
  const d = new Date(dateStr);
  const today = new Date();
  const diff = daysDiff(today, d);

  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  if (diff <= 7) return "Last 7 Days";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function groupByDate(expenses) {
  const map = new Map();
  for (const e of expenses) {
    const key = sectionTitle(e.date);
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(e);
  }
  // Ensure each group's items are recent-first
  for (const [k, arr] of map.entries()) {
    arr.sort((a, b) => new Date(b.date) - new Date(a.date) || b.amount - a.amount);
    map.set(k, arr);
  }
  // Order groups by most recent date contained
  const entries = Array.from(map.entries()).sort((a, b) => {
    const da = new Date(a[1][0].date);
    const db = new Date(b[1][0].date);
    return db - da;
  });
  return entries;
}

function ExpenseList({ expenses, onDelete }) {
  if (!expenses.length) {
    return <p className="text-gray-500">No expenses yet.</p>;
  }

  const groups = groupByDate(expenses);

  return (
    <div>
      {groups.map(([title, items]) => (
        <div key={title} className="mb-4">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">{title}</h3>
          <ul className="bg-white rounded border">
            {items.map((exp) => (
              <ExpenseItem key={exp.id} expense={exp} onDelete={onDelete} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;
