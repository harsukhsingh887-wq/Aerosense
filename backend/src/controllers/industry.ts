import { Request, Response } from 'express';
import prisma from '../utils/prisma';

export const getIndustries = async (req: Request, res: Response) => {
  try {
    const industries = await prisma.industry.findMany({
      include: {
        limits: true,
        readings: {
          orderBy: { timestamp: 'desc' },
          take: 1, // Get the latest reading
        },
      },
    });
    res.json(industries);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch industries' });
  }
};

export const createIndustry = async (req: Request, res: Response) => {
  try {
    const { name, type, latitude, longitude, limits } = req.body;
    
    // Limits: pm25, pm10, no2, so2, co, co2, o3, vocs
    const industry = await prisma.industry.create({
      data: {
        name,
        type,
        latitude,
        longitude,
        limits: {
          create: limits,
        },
      },
      include: { limits: true },
    });

    res.status(201).json(industry);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create industry' });
  }
};

export const getIndustryById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const industry = await prisma.industry.findUnique({
      where: { id },
      include: {
        limits: true,
        readings: {
          orderBy: { timestamp: 'desc' },
          take: 50,
        },
        comments: {
          include: { admin: { select: { name: true } } },
          orderBy: { createdAt: 'desc' },
        },
        actions: {
          include: { subordinate: { select: { name: true } } },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!industry) {
      return res.status(404).json({ error: 'Industry not found' });
    }

    res.json(industry);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch industry details' });
  }
};
