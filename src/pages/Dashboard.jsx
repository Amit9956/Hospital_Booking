export default function Dashboard() {
  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-blue-500 text-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold">Total Bookings</h3>
          <p className="text-3xl mt-2">120</p>
        </div>

        <div className="bg-green-500 text-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold">Available Beds</h3>
          <p className="text-3xl mt-2">58</p>
        </div>

        <div className="bg-purple-500 text-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold">Hospitals</h3>
          <p className="text-3xl mt-2">35</p>
        </div>
      </div>
    </div>
  );
}
