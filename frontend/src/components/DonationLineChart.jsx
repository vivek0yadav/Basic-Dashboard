import React, { useMemo } from "react";

export default function DonationLineChart({ donations }) {
  // Process Donations → Monthly Totals
  const { months, values, points } = useMemo(() => {
    const monthlyTotals = {};

    donations.forEach((d) => {
      if (!d.date) return;

      const date = new Date(d.date);
      const key = `${date.getFullYear()}-${date.getMonth() + 1}`; // YYYY-M

      monthlyTotals[key] = (monthlyTotals[key] || 0) + Number(d.amount);
    });

    const sortedKeys = Object.keys(monthlyTotals).sort(
      (a, b) => new Date(a + "-01") - new Date(b + "-01")
    );

    const months = sortedKeys.map((key) =>
      new Date(key + "-01").toLocaleString("default", { month: "short" })
    );

    const values = sortedKeys.map((key) => monthlyTotals[key]);
    const maxValue = Math.max(...values, 1);

    const points = values
      .map((value, index) => {
        const x = (index / (values.length - 1 || 1)) * 100;
        const y = 100 - (value / maxValue) * 100;
        return `${x},${y}`;
      })
      .join(" ");

    return { months, values, points };
  }, [donations]); // Re-runs every time donations update!

  return (
    <div className="bg-white p-6 mt-10 rounded-xl shadow-lg w-full max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4">📈 Donation Trend</h2>

      <div className="w-full h-64">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Trend Line */}
          <polyline
            fill="none"
            stroke="blue"
            strokeWidth="2"
            points={points}
          />

          {/* Data Points */}
          {points.split(" ").map((p, i) => {
            const [x, y] = p.split(",");
            return (
              <circle key={i} cx={x} cy={y} r="1.4" fill="red" />
            );
          })}
        </svg>
      </div>

      {/* Month Labels */}
      <div className="flex justify-between mt-3 text-sm font-medium">
        {months.map((m, i) => (
          <span key={i}>{m}</span>
        ))}
      </div>
    </div>
  );
}
