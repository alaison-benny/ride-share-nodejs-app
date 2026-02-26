const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3003;

// Base fare is ₹50 and ₹15 per km
const BASE_FARE = 50;
const PER_KM_RATE = 15;

app.post('/api/pricing/calculate', (req, res) => {
    const { distanceKm } = req.body;

    if (distanceKm === undefined || distanceKm < 0) {
        return res.status(400).json({ error: "Valid distance in km is required" });
    }

    const totalFare = BASE_FARE + (distanceKm * PER_KM_RATE);

    res.json({
        distanceKm,
        baseFare: BASE_FARE,
        perKmRate: PER_KM_RATE,
        totalFare
    });
});

app.listen(PORT, () => {
    console.log(`Pricing Service is running on port ${PORT}`);
});
