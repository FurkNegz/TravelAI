import React, { useState } from 'react';
import ActivityCard from '../components/ActivityCard';

const interestsOptions = [
  'Müze', 'Doğa', 'Yeme-İçme', 'Alışveriş', 'Tarih', 'Gece Hayatı', 'Spor', 'Sanat'
];

const Dashboard = () => {
  const [city, setCity] = useState('');
  const [date, setDate] = useState('');
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [results, setResults] = useState([]);

  // İlgi alanlarını toggle etme
  const toggleInterest = (interest) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  // Form submit
const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const response = await fetch('http://localhost:3000/places', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ city, interests: selectedInterests })
        });

        const data = await response.json();
        if (data.places) {
            setResults(data.places.map(p => ({
                title: p.name,
                description: p.address,
                icon: '📍',
                tag: p.interest
            })));
        } else {
            setResults([]);
        }
    } catch (err) {
        console.error(err);
        setResults([]);
    }
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">AI Trip Designer</h1>

      {/* Form */}
      <form 
        onSubmit={handleSubmit} 
        className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-6 mb-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Şehir"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 w-full"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 w-full"
          />
        </div>

        {/* İlgi Alanları */}
        <div className="mb-4">
          <p className="font-semibold mb-2">İlgi Alanlarınızı Seçin:</p>
          <div className="flex flex-wrap gap-2">
            {interestsOptions.map((interest) => (
              <button
                type="button"
                key={interest}
                onClick={() => toggleInterest(interest)}
                className={`px-4 py-2 rounded-full border transition ${
                  selectedInterests.includes(interest)
                    ? 'bg-purple-500 text-white border-purple-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-purple-100'
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-purple-600 text-white py-3 rounded-xl font-semibold text-lg hover:bg-purple-700 transition"
        >
          AI Önerilerini Al
        </button>
      </form>

      {/* Sonuçlar */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((res, idx) => (
          <ActivityCard 
            key={idx} 
            title={res.title} 
            description={res.description} 
            icon={res.icon} 
            tag={res.tag} 
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
