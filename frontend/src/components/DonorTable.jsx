export default function DonorTable({ donations, startEdit, handleDelete }) {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-3 text-left">Donor</th>
          <th className="border p-3 text-left">Amount</th>
          <th className="border p-3 text-left">Date</th>
          <th className="border p-3 text-center">Actions</th>
        </tr>
      </thead>

      <tbody>
        {donations.length === 0 ? (
          <tr>
            <td colSpan="4" className="text-center p-4 text-gray-500">
              No donors found
            </td>
          </tr>
        ) : (
          donations.map((d) => (
            <tr key={d.id}>
              <td className="border p-3">{d.donor}</td>
              <td className="border p-3">₹{d.amount}</td>
              <td className="border p-3">{d.date}</td>

              <td className="border p-3 text-center space-x-3">
                <button
                  onClick={() => startEdit(d)}
                  className="text-blue-600 font-medium"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(d.id)}
                  className="text-red-600 font-medium"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
