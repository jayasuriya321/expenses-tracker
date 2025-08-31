import React, { useEffect, useState } from "react";

const CATEGORIES = ["All", "Food", "Travel", "Bills", "Shopping", "Entertainment", "Others"];
const SORTS = [
  { value: "recent", label: "Most Recent" },
  { value: "amount_desc", label: "Highest Amount" },
  { value: "amount_asc", label: "Lowest Amount" },
];

function FilterBar({ onChange }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const [sortBy, setSortBy] = useState("recent");

  useEffect(() => {
    onChange({ search, category, dateFrom, dateTo, minAmount, maxAmount, sortBy });
  }, [search, category, dateFrom, dateTo, minAmount, maxAmount, sortBy, onChange]);

  const reset = () => {
    setSearch("");
    setCategory("All");
    setDateFrom("");
    setDateTo("");
    setMinAmount("");
    setMaxAmount("");
    setSortBy("recent");
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
        <input
          className="border p-2 rounded"
          placeholder="Search note or amount"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="border p-2 rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input
          type="date"
          className="border p-2 rounded"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          placeholder="From"
        />
        <input
          type="date"
          className="border p-2 rounded"
          value={dateTo}
          onChange={(e) => setDateTo(e.target.value)}
          placeholder="To"
        />
        <input
          type="number"
          className="border p-2 rounded"
          placeholder="Min ₹"
          value={minAmount}
          onChange={(e) => setMinAmount(e.target.value)}
        />
        <input
          type="number"
          className="border p-2 rounded"
          placeholder="Max ₹"
          value={maxAmount}
          onChange={(e) => setMaxAmount(e.target.value)}
        />
      </div>

      <div className="mt-3 flex items-center gap-3">
        <select
          className="border p-2 rounded"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>

        <button onClick={reset} className="px-5 py-2 rounded text-white bg-red-500 cursor-pointer">
          Reset
        </button>
      </div>
    </div>
  );
}

export default FilterBar;
