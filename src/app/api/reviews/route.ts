import { NextResponse } from 'next/server';

// Hämta recensionerna från Google högst en gång per dygn i stället för vid varje sidvisning.
export const revalidate = 86400;

const PRODUCTION_REVIEWS_URL = 'https://www.zenithkampsport.se/api/reviews';

export async function GET() {
  try {
    const PLACE_ID = process.env.GOOGLE_PLACE_ID;
    const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

    // Lokalt finns oftast ingen API-nyckel. Då lånas recensionerna från den publicerade sajten,
    // så att sektionen går att se och testa under utveckling.
    if (!GOOGLE_API_KEY && process.env.NODE_ENV === 'development') {
      const response = await fetch(PRODUCTION_REVIEWS_URL);
      return NextResponse.json(await response.json());
    }

    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${PLACE_ID}&fields=name,rating,user_ratings_total,reviews&language=sv&key=${GOOGLE_API_KEY}`;

    const response = await fetch(url, { next: { revalidate } });

    const data = await response.json();

    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Error message:', error.message);
    return NextResponse.json(
      { error: 'Failed to fetch reviews', details: error.message },
      { status: 500 }
    );
  }
}
