import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-b from-blue-500 to-purple-600 text-white px-4">
      <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center">
        AI Trip Designer
      </h1>
      <p className="text-lg md:text-xl mb-8 max-w-xl text-center">
        Kendi seyahat planınızı AI ile saniyeler içinde oluşturun. Seyahat deneyiminizi kişiselleştirin ve AI’nin önerileriyle en iyi rotayı keşfedin.
      </p>
      <Link 
        to="/dashboard"
        className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
      >
        Başlayın
      </Link>
    </div>
  );
};

export default Landing;
