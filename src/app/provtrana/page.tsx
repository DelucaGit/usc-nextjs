import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';
import { Button } from '@/components/shadcn/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/shadcn/card';
import { WAITLIST_FORM_URL } from '@/constants/links';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata({
  path: '/provtrana',
  title: 'Provträna gratis – Zenith Kampsport',
  description:
    'Vuxna provtränar gratis två gånger hos Zenith Kampsport i Järva. Det är drop-in, så kom förbi utan anmälan. Barn skrivs upp på väntelistan.',
});

const buttonClasses = 'w-full text-primary-foreground hover:text-primary hover:bg-slate-200 sm:w-auto';

export default function TrialSession() {
  return (
    <>
      <span id='shift-navbar-color'>{/* Triggering change of navbar */}</span>
      <main className='mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center px-4 pb-16 pt-36 sm:px-6 lg:px-8'>
        <h1 className='mb-8 text-center font-extrabold tracking-tight text-secondary-foreground lg:text-5xl'>
          Provträna hos oss
        </h1>

        <div className='grid w-full gap-6 md:grid-cols-2'>
          <Card className='flex flex-col rounded-lg shadow-lg'>
            <CardHeader>
              <CardTitle className='text-2xl font-bold text-secondary-foreground'>Vuxna</CardTitle>
            </CardHeader>
            <CardContent className='flex flex-1 flex-col gap-4 text-base leading-relaxed'>
              <p>
                Du får provträna <strong className='text-primary'>gratis två gånger</strong>. Det är drop-in, så
                du behöver inte anmäla dig.
              </p>
              <ol className='list-decimal space-y-2 pl-5'>
                <li>Välj ett pass för vuxna i schemat. Där står också vilken lokal vi tränar i.</li>
                <li>Ta med vattenflaska och träningskläder.</li>
                <li>Kom förbi och säg till tränaren att du vill provträna.</li>
              </ol>
              <Button asChild size='lg' className={`mt-auto self-start ${buttonClasses}`}>
                <Link href='/schema'>
                  Se schemat
                  <ArrowRightIcon className='ml-2 h-4 w-4' />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className='flex flex-col rounded-lg shadow-lg'>
            <CardHeader>
              <CardTitle className='text-2xl font-bold text-secondary-foreground'>Barn</CardTitle>
            </CardHeader>
            <CardContent className='flex flex-1 flex-col gap-4 text-base leading-relaxed'>
              <p>
                Barn behöver stå på vår <strong className='text-primary'>väntelista</strong> innan de kan börja.
                Våra barngrupper är populära och drop-in gäller bara för vuxna.
              </p>
              <Button asChild size='lg' className={`mt-auto self-start ${buttonClasses}`}>
                <a href={WAITLIST_FORM_URL} target='_blank' rel='noopener noreferrer'>
                  Skriv upp ditt barn
                  <ArrowRightIcon className='ml-2 h-4 w-4' />
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>

        <p className='mt-8 text-center text-muted-foreground'>
          Har du frågor?{' '}
          <Link href='/kontakt' className='underline underline-offset-2 hover:text-primary'>
            Kontakta oss
          </Link>
        </p>
      </main>
    </>
  );
}
