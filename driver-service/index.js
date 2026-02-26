const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3002;

// Dummy database for driver locations
let driverLocations = [];

app.post('/api/driver/location', (req, res) => {
    const { driverId, lat, lng } = req.body;

    if (!driverId || lat === undefined || lng === undefined) {
        return res.status(400).json({ error: "Missing required fields." });
    }

    // Update location or add new driver
    const existingDriverIndex = driverLocations.findIndex(d => d.driverId === driverId);

    if (existingDriverIndex >= 0) {
        driverLocations[existingDriverIndex] = { driverId, lat, lng, lastUpdated: new Date() };
    } else {
        driverLocations.push({ driverId, lat, lng, lastUpdated: new Date() });
    }

    res.json({ message: "Location updated successfully" });
});

app.get('/api/driver/nearby', (req, res) => {
    // In a real app, calculate distance. Here we just return all active drivers.
    res.json({ drivers: driverLocations });
});

app.listen(PORT, () => {
    console.log(`Driver Service is running on port ${PORT}`);
});
