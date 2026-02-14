export default function Admin() {
  return (
    <div className="p-6 max-w-xl mx-auto">
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-4">Add Hospital</h2>

        <input placeholder="Hospital Name" className="w-full p-3 border rounded mb-3" />
        <input placeholder="City" className="w-full p-3 border rounded mb-3" />
        <input placeholder="Beds Available" className="w-full p-3 border rounded mb-3" />

        <button className="w-full bg-red-600 text-white p-3 rounded-lg">
          Add Hospital
        </button>
      </div>
    </div>
  );
}
