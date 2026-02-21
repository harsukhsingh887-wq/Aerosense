import axios from 'axios';
import dotenv from 'dotenv';
import prisma from './utils/prisma';

dotenv.config();

const API_URL = process.env.API_URL || 'http://localhost:5000/api';

const generateRandomValue = (min: number, max: number) => {
  return parseFloat((Math.random() * (max - min) + min).toFixed(2));
};

const simulateDrone = async () => {
  try {
    const industries = await prisma.industry.findMany({ include: { limits: true } });

    if (industries.length === 0) {
      console.log('[Simulator] No industries found in database. Please run seed script first.');
      return;
    }

    for (const industry of industries) {
      if (!industry.limits) continue;

      // Occasionally generate unsafe levels (10% chance)
      const isSpike = Math.random() > 0.9;
      const multiplier = isSpike ? 1.5 : 0.8;

      const payload = {
        industry_id: industry.id,
        timestamp: new Date().toISOString(),
        pm25: generateRandomValue(0, industry.limits.pm25 * multiplier),
        pm10: generateRandomValue(0, industry.limits.pm10 * multiplier),
        no2: generateRandomValue(0, industry.limits.no2 * multiplier),
        so2: generateRandomValue(0, industry.limits.so2 * multiplier),
        co: generateRandomValue(0, industry.limits.co * multiplier),
        co2: generateRandomValue(300, 500),
        o3: generateRandomValue(0, 100),
        vocs: generateRandomValue(0, 50),
        gps_location: {
          // Drone hovering slightly above industry location
          lat: industry.latitude + generateRandomValue(-0.001, 0.001),
          lng: industry.longitude + generateRandomValue(-0.001, 0.001),
        },
      };

      try {
        await axios.post(`${API_URL}/drone/data`, payload);
        console.log(`[Simulator] Pushed data for ${industry.name} (Spike: ${isSpike})`);
      } catch (err) {
        console.error(`[Simulator] Failed to push data for ${industry.name}`);
      }
    }
  } catch (error) {
    console.error('[Simulator] Error:', error);
  }
};

const startSimulation = () => {
  console.log('[Simulator] Starting Drone IoT simulator. Pushing data every 5 seconds.');
  setInterval(simulateDrone, 5000);
};

// Start if run directly
if (require.main === module) {
  startSimulation();
}

export default startSimulation;
