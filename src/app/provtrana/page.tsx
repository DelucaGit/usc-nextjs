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
    'Barn och vuxna provtränar gratis två gånger i början av varje termin. Det är drop-in, utan anmälan. Senare på terminen gäller väntelista.',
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

        <p className='mb-8 max-w-2xl text-center text-base leading-relaxed lg:text-lg'>
          I början av varje termin får både barn och vuxna provträna{' '}
          <strong className='text-primary'>gratis två gånger</strong>. Vårterminen börjar i januari och
          höstterminen i augusti.
        </p>

        <div className='grid w-full gap-6 md:grid-cols-2'>
          <Card className='flex flex-col rounded-lg shadow-lg'>
            <CardHeader>
              <CardTitle className='text-2xl font-bold text-secondary-foreground'>I början av terminen</CardTitle>
            </CardHeader>
            <CardContent className='flex flex-1 flex-col gap-4 text-base leading-relaxed'>
              <p>
                Då är det <strong className='text-primary'>drop-in</strong>, så du behöver inte anmäla dig.
              </p>
              <ol className='list-decimal space-y-2 pl-5'>
                <li>Välj ett pass i schemat som passar din ålder. Där står också vilken lokal vi tränar i.</li>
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
              <CardTitle className='text-2xl font-bold text-secondary-foreground'>Senare under terminen</CardTitle>
            </CardHeader>
            <CardContent className='flex flex-1 flex-col gap-4 text-base leading-relaxed'>
              <p>
                Då gäller <strong className='text-primary'>väntelista</strong>, både för barn och vuxna. Du får
                vara med och provträna i början av nästa termin.
              </p>
              <p>Barnbrottningen har ett eget formulär. Vill du börja i en annan grupp, skriv till oss.</p>
              <div className='mt-auto flex flex-col gap-3 sm:flex-row sm:flex-wrap'>
                <Button asChild size='lg' className={buttonClasses}>
                  <a href={WAITLIST_FORM_URL} target='_blank' rel='noopener noreferrer'>
                    Väntelista barnbrottning
                    <ArrowRightIcon className='ml-2 h-4 w-4' />
                  </a>
                </Button>
                <Button asChild size='lg' variant='outline' className='w-full text-secondary-foreground sm:w-auto'>
                  <Link href='/kontakt'>Övriga grupper</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <p className='mt-8 text-center text-muted-foreground'>
          Osäker på om provperioden pågår?{' '}
          <Link href='/kontakt' className='underline underline-offset-2 hover:text-primary'>
            Kontakta oss
          </Link>
        </p>
      </main>
    </>
  );
}
