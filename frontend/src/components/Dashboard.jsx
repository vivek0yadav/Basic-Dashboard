import { useState } from "react";
import StatsCard from "./StatsCard";
import DonorForm from "./DonorForm";
import DonorTable from "./DonorTable";
import DonationLineChart from "./DonationLineChart";

export default function Dashboard() {
  const [donations, setDonations] = useState([
    { id: 1, donor: "Vivek", amount: 500, date: "2025-01-10" },
    { id: 2, donor: "Aarav", amount: 700, date: "2025-02-15" },
  ]);

  const [form, setForm] = useState({ donor: "", amount: "", date: "" });
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  // -------- FILTER ---------
  const filtered = donations.filter((d) =>
    `${d.donor} ${d.amount} ${d.date}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // -------- TOTALS ---------
  const totalDonations = filtered.reduce(
    (sum, d) => sum + Number(d.amount),
    0
  );

  // -------- FORM HANDLERS ---------
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      // UPDATE DONOR
      setDonations(
        donations.map((d) =>
          d.id === editingId ? { ...d, ...form, amount: Number(form.amount) } : d
        )
      );
      setEditingId(null);
    } else {
      // ADD DONOR
      setDonations([
        ...donations,
        {
          id: Date.now(),
          ...form,
          amount: Number(form.amount),
        },
      ]);
    }

    setForm({ donor: "", amount: "", date: "" });
  };

  const startEdit = (d) => {
    setForm(d);
    setEditingId(d.id);
  };

  const handleDelete = (id) => {
    setDonations(donations.filter((d) => d.id !== id));
  };

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6">Donation Dashboard</h1>

      {/* ------- STAT CARDS ------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatsCard title="Total Donations" value={`₹${totalDonations}`} />
        <StatsCard title="Total Donors" value={filtered.length} />
      </div>

      {/* ------- FORM ------- */}
      <div className="bg-white shadow-md mt-8 p-5 rounded-xl">
        <h2 className="text-xl font-semibold mb-3">
          {editingId ? "Update Donor" : "Add Donor"}
        </h2>

        <DonorForm
          form={form}
          editing={editingId}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
        />
      </div>

      {/* ------- SEARCH BAR ------- */}
      <div className="bg-white shadow-md mt-8 p-5 rounded-xl flex justify-between">
        <h2 className="text-xl font-semibold">Donor List</h2>

        <input
          type="text"
          placeholder="Search donors..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded-md"
        />
      </div>

      {/* ------- TABLE ------- */}
      <div className="bg-white shadow-md mt-4 p-5 rounded-xl">
        <DonorTable
          donations={filtered}
          startEdit={startEdit}
          handleDelete={handleDelete}
        />
      </div>

      {/* ------- LINE CHART ------- */}
      <DonationLineChart donations={donations} />
    </div>
  );
}
