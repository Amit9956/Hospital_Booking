import { useEffect, useState } from "react";

export default function ImageSlider() {
  const images = [
    "https://images.unsplash.com/photo-1586773860418-d37222d8fce3",
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118",
    "https://images.unsplash.com/photo-1538108149393-fbbd81895907",
    "https://images.unsplash.com/photo-1519494080410-f9aa76cb4283"
  ];

  const [index, setIndex] = useState(0);

  // Auto slide every 3 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-[350px] overflow-hidden">
      <img
        src={images[index]}
        className="w-full h-full object-cover transition-all duration-700"
      />
    </div>
  );
}
