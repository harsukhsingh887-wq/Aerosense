import { Request, Response } from 'express';
import prisma from '../utils/prisma';

export const ingestDroneData = async (req: Request, res: Response) => {
  try {
    const {
      industry_id,
      timestamp,
      pm25,
      pm10,
      no2,
      so2,
      co,
      co2,
      o3,
      vocs,
      gps_location,
    } = req.body;

    const limit = await prisma.pollutionLimit.findUnique({
      where: { industryId: industry_id },
    });

    if (!limit) {
      return res.status(404).json({ error: 'Industry limits not found' });
    }

    // Safe Limit Engine
    let isUnsafe = false;
    let isWarning = false;

    type PollutantKey = 'pm25' | 'pm10' | 'no2' | 'so2' | 'co';
    const pollutants: PollutantKey[] = ['pm25', 'pm10', 'no2', 'so2', 'co'];
    
    // Logic: exceeding > 100% of limit is unsafe. Exceeding > 80% is warning.
    for (const key of pollutants) {
      const val = req.body[key];
      const limitVal = limit[key];
      
      if (val !== undefined && limitVal !== undefined) {
        if (val > limitVal) {
          isUnsafe = true;
          break; // Optimization: If any is unsafe, overall is unsafe
        } else if (val > limitVal * 0.8) {
          isWarning = true;
        }
      }
    }

    let status = 'SAFE';
    if (isUnsafe) status = 'UNSAFE';
    else if (isWarning) status = 'WARNING';

    // Save to Database
    const reading = await prisma.droneReading.create({
      data: {
        industryId: industry_id,
        timestamp: timestamp ? new Date(timestamp) : new Date(),
        pm25,
        pm10,
        no2,
        so2,
        co,
        co2,
        o3,
        vocs,
        latitude: gps_location.lat,
        longitude: gps_location.lng,
        status,
      },
    });

    // Push updates using WebSockets instantly
    const io = req.app.get('io');
    if (io) {
      io.to(`industry_${industry_id}`).emit('new_drone_reading', reading);
      // Also emit to all admins monitoring the global dashboard
      io.emit('global_drone_update', reading);
    }

    res.status(201).json({ success: true, reading });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to process drone data' });
  }
};
