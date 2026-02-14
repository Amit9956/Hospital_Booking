import ImageSlider from "./ImageSlider";
import { useState, useContext } from "react";
import { HospitalContext } from "../context/HospitalContext";

export default function Home() {
  const { hospitals } = useContext(HospitalContext);

  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [show, setShow] = useState(false);

  // Search function (city + hospital name)
  const handleSearch = (value) => {
    setCity(value);

    const filtered = hospitals.filter(
      (h) =>
        h.city.toLowerCase().includes(value.toLowerCase()) ||
        h.name.toLowerCase().includes(value.toLowerCase())
    );

    setSuggestions(filtered.slice(0, 6));
  };

  // Voice search
  const startVoiceSearch = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setCity(text);
      handleSearch(text);
    };
    recognition.start();
  };

  // Filter hospitals
  const filteredHospitals = hospitals.filter(
    (h) =>
      h.city.toLowerCase().includes(city.toLowerCase()) ||
      h.name.toLowerCase().includes(city.toLowerCase())
  );

  return (
    <div>
      {/* IMAGE SLIDER */}
      <ImageSlider />

      {/* 🚨 EMERGENCY BANNER */}
      <div className="bg-red-600 text-white text-center p-4 font-bold text-lg">
        🚑 Emergency? Book Hospital Bed Instantly Near You
      </div>

      {/* 🔍 SEARCH + VOICE */}
      <div className="p-6 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-3xl mx-auto relative">

          <input
            placeholder="Search hospital or city..."
            className="p-3 border rounded w-full mb-2 transition-all duration-300 focus:ring-2 focus:ring-blue-500"
            value={city}
            onChange={(e) => handleSearch(e.target.value)}
          />

          <button
            onClick={startVoiceSearch}
            className="absolute right-2 top-2 bg-red-500 text-white px-3 py-1 rounded"
          >
            🎤
          </button>

          {/* Suggestions */}
          {city && suggestions.length > 0 && (
            <div className="bg-white shadow rounded mt-1 max-h-60 overflow-auto">
              {suggestions.map((s) => (
                <div
                  key={s.id}
                  onClick={() => {
                    setCity(s.name);
                    setSuggestions([]);
                  }}
                  className="p-2 hover:bg-gray-200 cursor-pointer"
                >
                  {s.name} — {s.city}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 🗺️ MAP
      <div className="p-6">
        <h2 className="text-3xl font-bold text-center mb-6">
          All India Hospitals Map
        </h2>
        <HospitalMap />
      </div> */}

      {/* 🏥 STATIC HOSPITAL CARDS */}
      <div className="p-6">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Nearby Hospitals
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
            <img
              src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3"
              className="w-full h-40 object-cover rounded-lg mb-3"
            />
            <h3 className="font-bold text-lg">City Hospital</h3>
            <p>Pune, Maharashtra</p>
            <p className="text-green-600 font-semibold mt-2">
              Beds Available: 12
            </p>
            <button
              onClick={() => setShow(true)}
              className="mt-3 bg-blue-600 text-white px-4 py-2 rounded w-full"
            >
              Book Now
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
            <img
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118"
              className="w-full h-40 object-cover rounded-lg mb-3"
            />
            <h3 className="font-bold text-lg">Apollo Care</h3>
            <p>Mumbai</p>
            <p className="text-green-600 font-semibold mt-2">
              Beds Available: 8
            </p>
            <button
              onClick={() => setShow(true)}
              className="mt-3 bg-blue-600 text-white px-4 py-2 rounded w-full"
            >
              Book Now
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
            <img
              src="https://images.unsplash.com/photo-1538108149393-fbbd81895907"
              className="w-full h-40 object-cover rounded-lg mb-3"
            />
            <h3 className="font-bold text-lg">LifeLine Hospital</h3>
            <p>Delhi</p>
            <p className="text-green-600 font-semibold mt-2">
              Beds Available: 5
            </p>
            <button
              onClick={() => setShow(true)}
              className="mt-3 bg-blue-600 text-white px-4 py-2 rounded w-full"
            >
              Book Now
            </button>
          </div>
        </div>

        {/* 🆕 DYNAMIC HOSPITAL CARDS */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {filteredHospitals.length === 0 ? (
            <p className="text-center text-red-600 font-bold col-span-3">
              No hospital found 😢
            </p>
          ) : (
            filteredHospitals.slice(0, 12).map((h) => (
              <div key={h.id} className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
                <h3 className="font-bold text-lg">{h.name}</h3>
                <p>{h.city}</p>
                <p className="text-green-600 font-semibold mt-2">
                  Beds Available: {h.beds}
                </p>
                <button
                  onClick={() => setShow(true)}
                  className="mt-3 bg-blue-600 text-white px-4 py-2 rounded w-full"
                >
                  Book Now
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* 🛏 BED AVAILABILITY */}
      <div className="p-6 bg-gray-100 dark:bg-gray-900">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Live Bed Availability
        </h2>

        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div className="bg-green-500 text-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold">ICU Beds</h3>
            <p className="text-3xl mt-2">25</p>
          </div>

          <div className="bg-blue-500 text-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold">General Beds</h3>
            <p className="text-3xl mt-2">60</p>
          </div>

          <div className="bg-purple-500 text-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold">Emergency Beds</h3>
            <p className="text-3xl mt-2">14</p>
          </div>

          <div className="bg-red-500 text-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold">Oxygen Beds</h3>
            <p className="text-3xl mt-2">18</p>
          </div>
        </div>
      </div>

      {/* 📋 BOOKING POPUP */}
      {show && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-80">
            <h2 className="text-xl font-bold mb-4">Book Bed</h2>

            <input placeholder="Patient Name" className="border p-2 mb-2 w-full"/>
            <input placeholder="Phone" className="border p-2 mb-2 w-full"/>

            <button
              onClick={() => setShow(false)}
              className="bg-green-600 text-white px-4 py-2 w-full mt-2"
            >
              Confirm Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
