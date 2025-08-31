import React, { useMemo, useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import TotalSummary from "./components/TotalSummary";
import Chart from "./components/Chart";
import FilterBar from "./components/FilterBar";

function App() {
  const [expenses, setExpenses] = useLocalStorage("expenses", []);
  const [filters, setFilters] = useState({
    search: "",
    category: "All",
    dateFrom: "",
    dateTo: "",
    minAmount: "",
    maxAmount: "",
    sortBy: "recent",
  });

  const addExpense = (exp) => setExpenses([exp, ...expenses]);
  const deleteExpense = (id) => setExpenses(expenses.filter((e) => e.id !== id));

  const filtered = useMemo(() => {
    let list = [...expenses];

    // Search (note or amount string)
    if (filters.search) {
      const s = filters.search.toLowerCase();
      list = list.filter(
        (e) =>
          (e.note || "").toLowerCase().includes(s) || String(e.amount).includes(s)
      );
    }

    // Category
    if (filters.category && filters.category !== "All") {
      list = list.filter((e) => e.category === filters.category);
    }

    // Date range
    if (filters.dateFrom) list = list.filter((e) => e.date >= filters.dateFrom);
    if (filters.dateTo) list = list.filter((e) => e.date <= filters.dateTo);

    // Amount range
    if (filters.minAmount) list = list.filter((e) => e.amount >= Number(filters.minAmount));
    if (filters.maxAmount) list = list.filter((e) => e.amount <= Number(filters.maxAmount));

    // Sort
    if (filters.sortBy === "recent") {
      list.sort((a, b) => new Date(b.date) - new Date(a.date) || b.amount - a.amount);
    } else if (filters.sortBy === "amount_desc") {
      list.sort((a, b) => b.amount - a.amount || new Date(b.date) - new Date(a.date));
    } else if (filters.sortBy === "amount_asc") {
      list.sort((a, b) => a.amount - b.amount || new Date(b.date) - new Date(a.date));
    }

    return list;
  }, [expenses, filters]);

  return (
    <div className="min-h-screen w-full bg-[antiquewhite] p-6 font-display">
  <h1 className="text-3xl font-medium mb-8 text-center mt-2">
    Smart Expenses Tracker
  </h1>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-7xl mx-auto">
    {/* Left side: Form */}
    <ExpenseForm onAdd={addExpense} />

    {/* Right side: List + Summary */}
    <div className="flex flex-col gap-4">
      <FilterBar onChange={setFilters} />

      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-lg font-semibold mb-2">Expenses</h2>
        <ExpenseList expenses={filtered} onDelete={deleteExpense} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 bg-white p-4 rounded shadow">
        <TotalSummary expenses={filtered} />
        <Chart expenses={filtered} />
      </div>
    </div>
  </div>
</div>

  );
}

export default App;
