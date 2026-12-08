'use client';
import React, { useState, useEffect } from 'react';
import { ArrowRightIcon, Star } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/shadcn/carousel';
import { Button } from '@/components/shadcn/button';

// Googles officiella Maps URLs-format. Det öppnar rätt plats både i Google Maps-appen och i webbläsaren.
// Det gamla formatet "?q=place_id:..." fungerade bara i webbläsaren, och appen hittade ingenting.
const GOOGLE_PLACE_URL =
  'https://www.google.com/maps/search/?api=1&query=Zenith%20Kampsport&query_place_id=ChIJqa_Kn5SfX0YRjTfHS0vP_Ig';

type Review = {
  id: number;
  name: string;
  date: string;
  rating: number;
  text: string;
  initial: string;
};

type PlaceData = {
  rating: number;
  totalReviews: number;
};

function Stars({ rating, className }: { rating: number; className: string }) {
  const filled = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <div className='flex gap-1' role='img' aria-label={`${filled} av 5 stjärnor`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`${className} ${i < filled ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}`}
        />
      ))}
    </div>
  );
}

const GoogleReviewsWidget = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [placeData, setPlaceData] = useState<PlaceData | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');

  useEffect(() => {
    const fetchGoogleReviews = async () => {
      try {
        const response = await fetch('/api/reviews');
        const data = await response.json();

        if (data.status !== 'OK' || !data.result) {
          throw new Error(`Google svarade ${data.status ?? response.status}`);
        }

        const formattedReviews: Review[] = (data.result.reviews ?? [])
          .filter((review: any) => review.text?.trim())
          .map((review: any, index: number) => ({
            id: index,
            name: review.author_name,
            date: review.relative_time_description,
            rating: review.rating,
            text: review.text.trim(),
            initial: review.author_name.charAt(0).toUpperCase(),
          }));

        if (formattedReviews.length === 0) {
          throw new Error('Inga recensioner med text');
        }

        setPlaceData({ rating: data.result.rating, totalReviews: data.result.user_ratings_total });
        setReviews(formattedReviews);
        setStatus('ready');
      } catch (err: any) {
        // Besökare ska aldrig se ett felmeddelande, sektionen döljs i stället.
        console.error('Kunde inte hämta recensioner:', err.message);
        setStatus('failed');
      }
    };

    fetchGoogleReviews();
  }, []);

  if (status === 'failed') {
    return null;
  }

  return (
    <section
      id='recensioner'
      className='w-full max-w-full px-4 py-11 flex flex-col items-center gap-8 md:px-20'
      aria-label='Recensioner från Google'
    >
      <div className='flex flex-col items-center gap-3 text-center'>
        <h2 className='text-white font-semibold text-center lg:text-4xl'>Vad våra medlemmar säger</h2>
        {placeData && (
          <div className='flex flex-col items-center gap-2 sm:flex-row sm:gap-3'>
            <span className='text-2xl font-semibold text-white'>
              {placeData.rating.toLocaleString('sv-SE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
            </span>
            <Stars rating={placeData.rating} className='h-6 w-6' />
            <span className='text-sm text-gray-300'>
              baserat på {placeData.totalReviews} recensioner på Google
            </span>
          </div>
        )}
      </div>

      {status === 'loading' ? (
        <div className='flex w-full max-w-[1280px] gap-4' aria-hidden='true'>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-64 flex-1 animate-pulse rounded-lg bg-card ${i > 0 ? 'hidden' : ''} ${i === 1 ? 'md:block' : ''} ${i === 2 ? 'lg:block' : ''}`}
            />
          ))}
        </div>
      ) : (
        <Carousel className='w-full max-w-[1280px] px-1' opts={{ align: 'start', loop: true }}>
          <CarouselContent className='-ml-4'>
            {reviews.map((review) => (
              <CarouselItem key={review.id} className='pl-4 md:basis-1/2 lg:basis-1/3'>
                <figure className='flex h-full flex-col gap-4 rounded-lg border border-gray-700/50 bg-card p-6 shadow-lg shadow-black/25'>
                  <Stars rating={review.rating} className='h-5 w-5' />
                  <blockquote className='flex-1'>
                    <p className='line-clamp-6 whitespace-pre-line text-base leading-relaxed text-gray-200'>
                      {review.text}
                    </p>
                  </blockquote>
                  <figcaption className='flex items-center gap-3'>
                    <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground'>
                      {review.initial}
                    </div>
                    <div>
                      <div className='font-semibold text-white'>{review.name}</div>
                      <div className='text-sm text-gray-400'>{review.date}</div>
                    </div>
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className='max-xl:hidden' />
          <CarouselNext className='max-xl:hidden' />
          <CarouselDots className='mt-6' />
        </Carousel>
      )}

      <Button asChild size='lg' className='text-primary-foreground hover:text-primary hover:bg-slate-200'>
        <a href={GOOGLE_PLACE_URL} target='_blank' rel='noopener noreferrer'>
          Läs alla recensioner på Google
          <ArrowRightIcon className='ml-2 h-4 w-4' />
        </a>
      </Button>
    </section>
  );
};

export default GoogleReviewsWidget;
