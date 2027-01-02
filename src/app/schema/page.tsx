import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/shadcn/card';
import { FaMapPin as LocationPinIcon, FaVideo } from 'react-icons/fa';
import ScheduleTable from '@/components/ScheduleTable';
import { ScheduleCards } from '@/components/ScheduleCards';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata({
  path: '/schema',
  title: 'Schema och träningstider – Zenith Kampsport',
  description:
    'Se veckans tider för boxning, brottning, BJJ och fys, med pass för barn, vuxna och kvinnor. Här står också var vi tränar.',
});

const TrainingSchedule = () => {
  return (
    <>
      <span id='shift-navbar-color'>{/* Triggering change of navbar */}</span>
      <main className='pt-36 flex flex-col items-center min-w-full py-8 px-4 mt-0 sm:px-6 lg:px-8 min-h-screen'>
        <h1 className='font-extrabold tracking-tight text-secondary-foreground lg:text-5xl mb-8'>
          Träningstider
        </h1>
        <Card className='w-full max-w-6xl shadow-xl rounded-lg'>
          <CardHeader className='bg-secondary text-secondary-foreground rounded-t-lg p-6'>
            <CardTitle className='text-3xl font-bold'>Veckoschema</CardTitle>
            <CardDescription className='mt-2 text-inherit'>
              Här är vårt nuvarande träningsschema för veckan. (OBS, tider kan variera!)
            </CardDescription>
            <p className='mt-2 text-sm'>
              Barn och ungdomar börjar med väntelistan. Vuxna kan droppa in utan anmälan.
            </p>
            <p></p>
            <div className='flex gap-2'>
              <div className='flex flex-row md:items-center mt-1 md:mt-0'>
                <LocationPinIcon color='red' />
              </div>
              <strong>Boxning: Kottbygatan 7</strong>
            </div>
            <div className='flex gap-2'>
              <div className='flex flex-row md:items-center mt-1 md:mt-0'>
                <LocationPinIcon color='red' />
              </div>
              <strong>Brottning &amp; BJJ: Fryshuset Husby (Lofotengatan 36, 164 33 Kista)</strong>
            </div>
            <div className='flex gap-2'>
              <div className='flex flex-row md:items-center mt-1 md:mt-0'>
                <FaVideo color='white' />
              </div>
              <a
                href='https://youtube.com/shorts/SvbEShRUId4?feature=share'
                target='_blank'
                rel='noopener noreferrer'
                className='underline hover:opacity-80'
              >
                <strong>Hitta till Lofotengatan (brottning &amp; BJJ) – se vägbeskrivning från Husby T-bana</strong>
              </a>
            </div>
          </CardHeader>
          <CardContent className='p-6'>
            <ScheduleCards />
            <ScheduleTable />
          </CardContent>
        </Card>
      </main>
    </>
  );
};

export default TrainingSchedule;
