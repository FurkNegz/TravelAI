require('dotenv').config();
const express = require('express');
const cors = require('cors');      // <-- CORS ekledik
const axios = require('axios');
const app = express();
const PORT = 3000;

// ---------- MIDDLEWARE ----------
app.use(cors());                  // <-- tüm origin'lere izin
app.use(express.json());

// İlgi alanı → Google Places "type" map
const interestTypeMap = {
    'Müze': 'museum',
    'Doğa': 'park',
    'Yeme-İçme': 'restaurant',
    'Alışveriş': 'shopping_mall',
    'Tarih': 'tourist_attraction',
    'Gece Hayatı': 'night_club',
    'Spor': 'stadium',
    'Sanat': 'art_gallery'
};

// ---------- /places ENDPOINT ----------
app.post('/places', async (req, res) => {
    const { city, interests } = req.body;
    if (!city || !interests || !interests.length) {
        return res.status(400).json({ error: "Şehir veya ilgi alanları eksik" });
    }

    try {
        // 1️⃣ Geocoding API ile şehir koordinatlarını al
        const geoResponse = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json`, {
            params: { address: city, key: process.env.GOOGLE_API_KEY }
        });

        if (!geoResponse.data.results.length)
            return res.status(404).json({ error: "Şehir bulunamadı" });

        const location = geoResponse.data.results[0].geometry.location; // { lat, lng }

        const allPlaces = [];

        // 2️⃣ Her ilgi alanı için Places API çağrısı
        for (const interest of interests) {
            const type = interestTypeMap[interest];
            if (!type) continue;

            const placesResponse = await axios.get(`https://maps.googleapis.com/maps/api/place/nearbysearch/json`, {
                params: {
                    location: `${location.lat},${location.lng}`,
                    radius: 222000, // metre
                    type,
                    key: process.env.GOOGLE_API_KEY
                }
            });

            const places = placesResponse.data.results
                .filter(p => p.user_ratings_total >= 20) // minimum 20 yorumlu
                .map(p => ({
                    name: p.name,
                    address: p.vicinity,
                    rating: p.rating || "N/A",
                    user_ratings_total: p.user_ratings_total || 0,
                    interest
                }));

            allPlaces.push(...places);
        }

        res.json({ city, places: allPlaces });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "API isteği sırasında bir hata oluştu" });
    }
});

// ---------- SERVER START ----------
app.listen(PORT, () => {
    console.log(`Server ${PORT} portunda çalışıyor`);
});
