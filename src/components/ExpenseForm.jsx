import React, { useState } from "react";

function ExpenseForm({ onAdd }) {
  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(today);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;

    onAdd({
      id: Date.now(),
      amount: parseFloat(amount),
      category,
      note,
      date,
    });

    // Reset form
    setAmount("");
    setCategory("Food");
    setNote("");
    setDate(today);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded shadow mb-4  static md:sticky top-4 self-start"
    >
      <div className="grid grid-cols-1 md:grid-cols-1 gap-3">
        {/* Amount */}
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border p-2 rounded"
          min="1"
          required
        />

        {/* Category */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 rounded"
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Bills</option>
          <option>Others</option>
        </select>

        {/* Date */}
        <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border p-2 rounded"
        required
        onFocus={(e) => e.target.showPicker?.()}
      />


        {/* Note */}
        <input
          type="text"
          placeholder="Note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="border p-2 rounded"
        />
      </div>

      <button
        type="submit"
        className="mt-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition cursor-pointer"
      >
        Add Expense
      </button>
    </form>
  );
}

export default ExpenseForm;
