import { createContext, useState, useEffect } from "react";

export const HospitalContext = createContext();

export default function HospitalProvider({ children }) {

  // Major Indian cities
  const cities = [
    "Delhi","Mumbai","Pune","Chennai","Bangalore","Hyderabad",
    "Kolkata","Ahmedabad","Jaipur","Lucknow","Nagpur","Indore",
    "Bhopal","Patna","Surat","Kanpur","Chandigarh","Gurgaon",
    "Noida","Varanasi"
  ];

  // Hospital name words
  const prefixes = [
    "City","Apollo","Care","Global","Metro","LifeLine",
    "Sunrise","Unity","Hope","Fortis","Medico","Prime"
  ];

  const types = [
    "Hospital","Medical Center","Clinic","Health Care",
    "MultiSpeciality","Trauma Center"
  ];

  // Generate 200+ hospitals
  const generateHospitals = () => {
    const data = [];

    for (let i = 1; i <= 220; i++) {
      const city = cities[Math.floor(Math.random() * cities.length)];
      const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
      const type = types[Math.floor(Math.random() * types.length)];

      data.push({
        id: i,
        name: `${prefix} ${type} ${i}`,
        city: city,
        beds: Math.floor(Math.random() * 100) + 10,
        lat: 20 + Math.random() * 10,
        lng: 72 + Math.random() * 10,
      });
    }

    return data;
  };

  const [hospitals, setHospitals] = useState(generateHospitals());

  // Live bed update every 5 sec (real feel)
  useEffect(() => {
    const interval = setInterval(() => {
      setHospitals(prev =>
        prev.map(h => ({
          ...h,
          beds: Math.floor(Math.random() * 100) + 5
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <HospitalContext.Provider value={{ hospitals, setHospitals }}>
      {children}
    </HospitalContext.Provider>
  );
}
