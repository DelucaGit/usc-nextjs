'use client';
import background from '/public/img/brottningstraning.webp';
import Image from 'next/image';
import { ArrowRightIcon } from 'lucide-react';
import { Button } from '@/components/shadcn/button';
import GoogleReviewsWidget from '@/components/GoogleReviewsWidget';
import { CarouselComponent } from '@/components/CarouselComponent';
import Link from 'next/link';
import { WAITLIST_FORM_URL } from '@/constants/links';
import { SnapWidget } from '@snapwidget/react';
import logo from '/public/img/round_logo_dark_cropped.webp';
import boxingImg from '/public/img/boxing_img.webp';
import bjjImg from '/public/img/bjj_training.webp';
import brottningskast from '/public/img/brottningskast.webp';
import strengthCondition from '/public/img/fys_kondition.webp';
import provtrana from '/public/img/sparring.webp';
import logoRf from '/public/img/logo_rf.webp';
import logoFryshuset from '/public/img/logo_fryshuset.webp';
import logoFolketsHusby from '/public/img/logo_folkets_husby.webp';
import logoCollectiveImpactHusby from '/public/img/logo_collective_impact_husby.webp'
import logoNobis from '/public/img/Nobis_Initiative_logga.webp'
import logoSbf from '/public/img/logga_sbf.webp'
import logoSvenskaBoxningsForbundet from '/public/img/svenska_boxningsforbundet.webp'
import logoMinorda from '/public/img/Minorda_logo.webp'
import logoStockholmStad from '/public/img/logo_stockholm_stad.webp'

export default function Home() {
  const classesImages = [
    {
      imgSrc: boxingImg,
      alt: 'Boxing',
      label: 'Boxning',
      description:
        'En traditionell kampsport som fokuserar på slagtekniker med händerna. Det handlar om snabbhet, styrka och strategi för att överlista sin motståndare.',
    },
    {
      imgSrc: bjjImg,
      alt: 'BJJ / NoGi',
      label: 'BJJ / Submission Wrestling',
      description:
        'En kampsport som kombinerar tekniker från brottning och brasiliansk jiu-jitsu. Fokuset ligger på att använda kast, positionering och markkontroll för att få motståndaren att ge upp genom ledlås eller strypgrepp.',
    },
    {
      imgSrc: brottningskast,
      alt: 'Brottning',
      label: 'Olympisk brottning',
      description:
        'Olympisk brottning är en fysisk och taktisk kampsport där två utövare tävlar genom kast, grepp och nedtagningar – utan slag och sparkar – med målet att vinna på poäng eller fallseger.',
    },
    {
      imgSrc: strengthCondition,
      alt: 'Fys & Kondition',
      label: 'Fys & Kondition',
      description:
        'Detta träningsprogram är perfekt för dig som vill förbättra din allmänna fysik, styrka, flexibilitet och uthållighet genom olika övningar. Våra träningspass erbjuder en rolig och utmanande träningsmiljö.',
    },
  ];

  return (
    <>
      <div className='relative min-h-screen'>
        <div className='absolute inset-0 z-0 h-full w-full'>
          <Image
            alt='background'
            src={background}
            fill
            style={{
              objectFit: 'cover',
            }}
            quality={100}
            priority
            className='pointer-events-none'
            id='shift-navbar-color'
          />
          <div className='absolute inset-0 bg-black opacity-50'></div>
        </div>

        <div className='relative z-10 flex flex-col items-center justify-center min-h-screen gap-8'>
          <h1 className='mt-12 px-2 text-secondary-foreground text-center drop-shadow-lg text-4xl font-bold  md:text-5xl lg:text-6xl xl:text-7xl'>
            Zenith Kampsport
          </h1>

          <div className='mt-8'>
            <div className='flex flex-row gap-6'>
              <Link href={'/bli-medlem'}>
                <Button
                  size='lg'
                  className='px-9 py-5 rounded-[2px] text-primary-foreground opacity-90 hover:text-secondary-foreground md:min-w-36 md:min-h-12 xl:text-base'
                >
                  Bli medlem
                </Button>
              </Link>
              <Link href={'#our-classes'}>
                <Button
                  size='lg'
                  className='px-9 py-5 rounded-[2px] text-secondary-foreground opacity-90 hover:text-primary md:min-w-36 md:min-h-12 xl:text-base'
                  variant={'outline'}
                >
                  Våra klasser
                </Button>
              </Link>
            </div>
          </div>

          {/* VÄNTELISTA BARNBROTTNING */}
          <Link
            href='#vantelista'
            className='mx-4 inline-flex items-center rounded-full bg-black/50 px-4 py-2 text-center text-sm text-secondary-foreground backdrop-blur-sm transition-colors hover:bg-black/70 hover:text-primary md:text-base'
          >
            Barnbrottningen är populär – skriv upp ditt barn på väntelistan
            <ArrowRightIcon className='ml-2 h-4 w-4 shrink-0' />
          </Link>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <section
        id='main-content'
        className='w-full max-w-full bg-[#0d1420] px-4 py-11 flex flex-col justify-start items-center flex-wrap gap-16 md:flex-row md:min-h-screen self-center xl:min-h-[80vh]'
      >
        <div className='flex flex-col items-center w-full min-w-0 max-w-full gap-8 md:flex-row md:items-center md:gap-16 md:justify-center'>
          <div className='flex flex-col w-full min-w-0 max-w-[22rem] max-h-fit items-start justify-center lg:max-w-xl lg:w-1/2'>
            <h2 className='text-secondary-foreground font-semibold mb-4 lg:text-4xl'>
              Välkommen till Zenith Kampsport
            </h2>
            <p className='text-base leading-relaxed mb-6 max-w-full lg:text-lg'>
              Vi är en kampsportsklubb i Järva där passionerade idrottare och kampsportsälskare kan komma
              samman för att utmana sig själva, växa som individer och uppnå sina träningsmål. På vår klubb
              erbjuder vi en rolig och stödjande miljö som främjar teknisk utveckling, fysisk styrka och ökat
              självförtroende.
            </p>
          </div>

          <div className='relative flex shrink-0 flex-col items-center max-w-full md:w-auto md:items-start'>
            <Image src={logo} alt={'club logo'} width={250} height={250} className='h-auto w-[250px] max-w-full lg:w-80' />
          </div>
        </div>

        <div className='flex flex-col items-center w-full min-w-0 max-w-full'>
          <Link href='/om-oss'>
            <Button
              size={'lg'}
              className='text-primary-foreground hover:text-primary hover:bg-slate-200 md:h-12 md:px-12'
            >
              Läs mer om oss
              <ArrowRightIcon className='ml-2 h-4 w-4' />
            </Button>
          </Link>
        </div>

        <div className='flex w-full min-w-0 max-w-full flex-col items-center gap-y-2'>
          <h2 className='text-secondary-foreground font-semibold mb-4 lg:text-4xl'>Våra samarbetspartners</h2>
          <div className='flex w-full min-w-0 max-w-full flex-wrap flex-col md:flex-row md:justify-evenly items-center gap-y-5'>
            <div className='max-w-fit'>
              <Image className='max-w-56' src={logoRf} alt={'Riksidrottsförbundet'} />
            </div>
            <div className='max-w-fit'>
              <Image className='max-w-56' src={logoFryshuset} alt={'Fryshuset'} />
            </div>
            <div className='max-w-fit'>
              <Image className='max-w-56' src={logoFolketsHusby} alt={'Folkets husby'} />
            </div>
            <div className='max-w-fit'>
              <Image className='max-w-56' src={logoCollectiveImpactHusby} alt={'Collective Impact Husby'} />
            </div>
            <div className='max-w-fit'>
              <Image className='max-w-56 brightness-0 invert' src={logoNobis} alt={'Nobis Initiative'} />
            </div>
            <div className='max-w-fit'>
              <Image className='max-w-56 brightness-0 invert' src={logoSbf} alt={'Svenska Brottningsförbundet'} />
            </div>
            <div className='max-w-fit'>
              <Image className='max-w-56 brightness-0 invert' src={logoSvenskaBoxningsForbundet} alt={'Svenska Boxningsförbundet'} />
            </div>
            <div className='max-w-fit'>
              <Image className='max-w-56 brightness-0 invert' src={logoMinorda} alt={'Minorda'} />
            </div>
            <div className='max-w-fit'>
              <Image className='max-w-56' src={logoStockholmStad} alt={'Stockholms stad'} />
            </div>
          </div>
        </div>
      </section>

      {/* RECENSIONER */}
      <GoogleReviewsWidget />

      {/* VÅRA KLASSER */}
      <section className='relative w-full max-w-full px-4 py-11 flex flex-col justify-center items-center gap-12 md:px-20'>
        {/* <Image src={logoStamps} alt={'logos'} className='absolute h-full w-full object-cover opacity-10' /> */}
        <div className='relative min-h-[400px] flex flex-col justify-evenly items-center gap-3 px-8 z-10'>
          <div className='flex flex-col'>
            <h2 id='our-classes' className='text-white font-semibold text-center lg:text-4xl'>
              Upptäck våra klasser
            </h2>
          </div>

          <p className='mt-4 text-base leading-relaxed mb-1 max-w-[800px] w-full text-center text-white lg:text-lg'>
            Oavsett din ålder eller erfarenhet, har vi träningen för dig. <br />
            Våra träningspass inkluderar för närvarande&nbsp;
            <strong className='text-primary'>boxning, grappling, brottning </strong> samt
            <strong className='text-primary'> fys- och konditionsträningar.</strong>
          </p>
          <p className='text-sm font-semibold leading-relaxed max-w-[800px] w-full text-center text-white lg:text-base'>
            Kom och hitta den perfekta träningsformen som passar just dig!
          </p>

          {/* VÄNTELISTA BARNBROTTNING */}
          <div
            id='vantelista'
            className='my-4 w-full max-w-2xl scroll-mt-28 rounded-lg border border-gray-700/50 bg-card px-6 py-5 text-center shadow-lg shadow-black/25'
          >
            <h3 className='text-lg font-semibold text-white md:text-xl'>
              Väntelista för barnbrottning
            </h3>
            <p className='mt-2 text-sm leading-relaxed text-gray-200 md:text-base'>
              Våra barngrupper i brottning är så populära att de är fulla den här terminen. Skriv upp ditt barn
              på väntelistan för att ha möjlighet till en plats nästa termin.
            </p>
            <p className='mt-2 text-sm leading-relaxed text-gray-200 md:text-base'>
              Boxning, BJJ/Submission Wrestling, brottning för vuxna och fys &amp; kondition har fortfarande
              plats. Vuxna provtränar gratis två gånger, utan anmälan.
            </p>
            <Button
              asChild
              size='lg'
              className='mt-4 text-primary-foreground hover:text-primary hover:bg-slate-200'
            >
              <a
                href={WAITLIST_FORM_URL}
                target='_blank'
                rel='noopener noreferrer'
              >
                Skriv upp ditt barn på väntelistan
                <ArrowRightIcon className='ml-2 h-4 w-4' />
              </a>
            </Button>
          </div>

          <Link href='/schema'>
            <Button size={'lg'} className='text-primary-foreground hover:text-primary hover:bg-slate-200'>
              Schema
              <ArrowRightIcon className='ml-2 h-4 w-4' />
            </Button>
          </Link>
        </div>
        <CarouselComponent images={classesImages} />
      </section>

      {/* INSTAGRAM */}
      <section className='w-full max-w-full bg-[#0d1420] px-4 py-11 flex flex-col items-center gap-8 md:px-20'>
        <div className='flex flex-col items-center gap-3 text-center'>
          <h2 className='text-white font-semibold text-center lg:text-4xl'>Följ oss på Instagram</h2>
          <p className='text-base leading-relaxed text-white max-w-[800px] lg:text-lg'>
            Se vad som händer på mattan just nu
          </p>
        </div>
        <div className='w-full max-w-4xl'>
          <SnapWidget
            widgetId='7603a210-466f-43e1-bd1f-972bf469ccd2'
            style={{ aspectRatio: '960/601', paddingBottom: '22px' }}
          />
        </div>
      </section>

      {/* PROVTRÄNA */}
      <section
        id='provträna-content'
        className='py-12 flex flex-col justify-center items-center gap-8 flex-wrap md:gap-16'
      >
        <div className='flex flex-col items-center w-full gap-16'>
          <div className='relative w-full min-h-[420px] h-[420px] md:h-[600px] lg:h-[500px]'>
            <Image
              src={provtrana}
              alt={'provtrana, by Vladislav Bychkov'}
              className='w-full h-full object-cover opacity-50'
            />
            <div className='absolute inset-0 flex flex-col items-center justify-evenly text-center p-4'>
              <div>
                <h1 className='text-secondary-foreground font-semibold mb-4'>Vill du provträna?</h1>
                <h4 className='text-center font-semibold leading-relaxed w-full '>
                  Att börja på en ny klubb kan vara ett stort steg för många. <br /> Därför får vuxna provträna
                  gratis två gånger. Det är drop-in, så kom bara förbi!
                </h4>
              </div>
              <div>
                <Link href='/provtrana'>
                  <Button
                    size={'lg'}
                    className='text-primary-foreground hover:text-primary hover:bg-slate-200'
                  >
                    Så provtränar du
                    <ArrowRightIcon className='ml-2 h-4 w-4' />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
