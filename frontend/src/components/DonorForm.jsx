export default function DonorForm({ form, editing, handleChange, handleSubmit }) {
  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-3 gap-4"
    >
      <input
        type="text"
        name="donor"
        placeholder="Donor Name"
        value={form.donor}
        onChange={handleChange}
        required
        className="border p-2 rounded-md"
      />

      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={form.amount}
        onChange={handleChange}
        required
        className="border p-2 rounded-md"
      />

      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        required
        className="border p-2 rounded-md"
      />

      <div className="md:col-span-3 flex justify-end">
        <button
        type="submit"
        className="px-2 w-25 flex-col py-2  bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-all shadow-sm">
        {editing ? "Update" : "Add"}
        </button>
      </div>

    </form>
  );
}
