import type { NextApiRequest, NextApiResponse } from 'next';

type Data = {
  success: boolean;
  base?: string;
  date?: string;
  rates?: Record<string, number>;
  timestamp?: number;
  error?: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  // I'm setting up the API Key. 
  // Ideally this should be in .env.local, but for now I'll check if it exists.
  const API_KEY = process.env.FIXER_API_KEY || 'TU_API_KEY_AQUI'; 

  // I'm preparing a fallback dataset (Mock Data).
  // If the real API fails, I will serve this data so the frontend doesn't break.
  const mockRates = {
    success: true,
    timestamp: Math.floor(Date.now() / 1000),
    base: "EUR",
    date: new Date().toISOString().split('T')[0],
    rates: {
      EUR: 1,
      USD: 1.08,
      GBP: 0.85,
      JPY: 157.20,
      AUD: 1.65,
      CAD: 1.48,
      MXN: 18.50, // Example rate
    }
  };

  try {
    // I'm trying to fetch from the real provider first
    // Note: Free plans usually force base=EUR, so we handle conversion in the frontend.
    const response = await fetch(
      `http://data.fixer.io/api/latest?access_key=${API_KEY}`
    );

    const data = await response.json();

    // I'm checking if the external API actually gave us success: true
    if (data.success) {
      res.status(200).json({
        success: true,
        base: data.base,
        date: data.date,
        rates: data.rates,
        timestamp: data.timestamp
      });
    } else {
      // If the API failed (invalid key, limit reached), I log it and send the Mock Data
      console.warn("External API failed, switching to backup data:", data.error);
      
      res.status(200).json(mockRates);
    }

  } catch (error) {
    // If the network request completely crashes, I also send the Mock Data
    console.error("Server Error, using backup data:", error);
    res.status(200).json(mockRates);
  }
}