export default function StatsCard({ title, value }) {
  return (
    <div className="bg-white shadow-md p-6 rounded-xl">
      <h3 className="text-gray-600 text-sm mb-1">{title}</h3>
      <p className="text-3xl font-bold text-blue-600">{value}</p>
    </div>
  );
}
