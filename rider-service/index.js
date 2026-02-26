const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Dummy database for rides
const rides = [];

app.post('/api/rider/book', (req, res) => {
    const { riderId, pickupLocation, dropoffLocation } = req.body;

    // Simple validation
    if (!riderId || !pickupLocation || !dropoffLocation) {
        return res.status(400).json({ error: "Missing required fields." });
    }

    const newRide = {
        rideId: `RIDE-${Math.floor(Math.random() * 10000)}`,
        riderId,
        pickupLocation,
        dropoffLocation,
        status: 'Booking Pending',
        createdAt: new Date()
    };

    rides.push(newRide);

    // Ideally, here we would communicate with Driver Service and Pricing Service
    // For this simple version, we just return the booking details
    res.status(201).json({ message: "Ride booking initiated", ride: newRide });
});

app.get('/api/rider/status/:rideId', (req, res) => {
    const { rideId } = req.params;
    const ride = rides.find(r => r.rideId === rideId);

    if (!ride) {
        return res.status(404).json({ error: "Ride not found" });
    }

    res.json({ rideId: ride.rideId, status: ride.status });
});

app.listen(PORT, () => {
    console.log(`Rider Service is running on port ${PORT}`);
});
