'use client';
import { Button } from '@/components/shadcn/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/shadcn/card';
import { Form } from '@/components/shadcn/form';
import { useToast } from '@/components/shadcn/use-toast';
import { personAbove18 } from '@/functions/personAbove18';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { FieldErrors, UseFormReturn, useForm } from 'react-hook-form';
import * as z from 'zod';
import AddressField from './formFields/AddressField';
import CommentsCheckbox from './formFields/CommentCheckbox';
import CommentsForm from './formFields/CommentsForm';
import DiseaseField from './formFields/DiseaseField';
import EmailAdressField from './formFields/EmailAdressField';
import HasDiscountCode from './formFields/HasDiscountCode';
import DiscountCodeField from './formFields/DiscountCodeField';
import GenderField from './formFields/GenderField';
import GuardianNameField from './formFields/GuardianNameField';
import GuardianTelephoneField from './formFields/GuardianTelephone';
import HasDiseaseCheckbox from './formFields/HasDiseaseCheckbox';
import NameField from './formFields/NameField';
import PersonNumberField from './formFields/PersonNumberField';
import PostalCodeField from './formFields/PostalCodeField';
import SportsField from './formFields/SportsField';
import TelephoneField from './formFields/TelephoneField';
import TrainingFrequencyField from './formFields/TrainingFrequencyField';
import { formSchema } from './schema/formSchema';
import ConditionsField from './formFields/ConditionsField';
import { listOfSports } from '@/constants/sports';

export type FormFieldProps = {
  form: UseFormReturn<z.infer<typeof formSchema>>;
};

function BecomeMember() {
  const [hasComments, setHasComments] = useState(false);
  const [hasDiseases, setHasDiseases] = useState(false);
  const [needsGuardian, setNeedsGuardian] = useState(false);
  const [hasDiscountCode, setHasDiscountCode] = useState(false);
  const { toast } = useToast();
  const listOfSportsMen = ['Boxning', 'Olympisk brottning', 'BJJ', 'Fys & Kondition träningar'];

  const listOfSportsWomen = ['Boxning'];

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      emailAddress: '',
      address: '',
      postalCode: '',
      personnumber: '',
      telephone: '',
      gender: 'man',
      sport: 'Boxning',
      diseases: '',
      trainingFrequency: '1-2',
      comments: '',
      guardianName: '',
      guardianTelephone: '',
      hasDiscountCode: false,
      discountCode: '',
      conditions: false,
    },
  });

  const formDataObject = form.getValues();
  const { isDirty, isSubmitting, isSubmitSuccessful, errors } = form.formState;
  console.log(formDataObject)
  const postEmail = async () => {
    try {
      const response = await fetch('/api/becomeMemberEmail', {
        method: 'POST',
        body: JSON.stringify(formDataObject),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Check the api endpoint, status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        toast({
          title: 'Tack för din registrering!',
          description: 'Ditt meddelande har skickats',
          variant: 'success',
        });

        // Trigger Google Ads conversion tracking
        (window as any).gtag('event', 'conversion', {
          send_to: 'AW-11515902602/QvJlCNvJrfwZEIr1mvMq',
        });
      } else {
        throw new Error(data.message || 'Unknown error');
      }
    } catch (error) {
      toast({
        title: 'Något blev fel!',
        description: 'Vi kunde tyvärr inte skicka ditt meddelande',
        variant: 'destructive',
      });
      console.error('Error:', error);
    }
  };

  const onSubmit = async () => {
    await postEmail();
  };

  const onError = (errors: FieldErrors) => {
    if (errors) {
      toast({
        title: 'Något blev fel!',
        description: 'Vänligen fyll i alla obligatoriska fält',
        variant: 'destructive',
      });
    }
  };

  const handlePersonNumber = (value: string) => {
    form.setValue('personnumber', value);
    const isAbove18 = personAbove18(value);
    setNeedsGuardian(!isAbove18);
  };

  useEffect(() => {
    if (isSubmitSuccessful) {
      form.reset();
    }
  }, [form, isSubmitSuccessful, isSubmitting, errors]);

  return (
    <>
      <span id='shift-navbar-color'>{/* Triggering change of navbar */}</span>
      <div className='mt-32 flex min-h-screen min-w-80 w-full flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8'>
        <div className='w-full max-w-3xl mb-8'>
          <h1 className='text-center font-extrabold tracking-tight lg:text-5xl text-secondary-foreground'>
            Ansökan om medlemskap
          </h1>
        </div>

        <Form {...form}>
          <Card className='w-full max-w-3xl shadow-lg rounded-lg'>
            <CardHeader className='bg-secondary text-primary-foreground rounded-t-lg p-6'>
              <CardTitle className='text-secondary-foreground text-2xl font-bold'>Registrera dig</CardTitle>
              <CardDescription className='text-secondary-foreground space-y-3 pt-1'>
                <span className='block'>
                  Barn och ungdomar behöver först stå på{' '}
                  <a
                    href='https://docs.google.com/forms/d/e/1FAIpQLSc_EvIQG3qGegatsWhPYlKzIwwjxF_gMNob6CgporVfjV2euQ/viewform'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='underline hover:opacity-80'
                  >
                    väntelistan
                  </a>
                  . När de får en plats sker provträningen i början av nästa termin. Då gäller två provträningar.
                </span>
                <span className='block'>
                  Vuxna kan droppa in utan anmälan. De två första passen är gratis provträningar.
                </span>
                <span className='block'>
                  När du fyllt i formuläret får du en faktura inom en vecka till din mejladress. 
                  Du har <strong>30 dagar</strong> på dig att betala — annars avslutas medlemskapet automatiskt. 
                  Behöver du kvitto? Svara bara på mejlet så skickar vi det till dig. Självklart kan du använda ditt friskvårdsbidrag hos oss.
                </span>
                <span className='block'>
                  Vill du avsluta ditt medlemskap? Mejla{' '}
                  <a href='mailto:ekonomi@zenithkampsport.se' className='underline hover:opacity-80'>
                    ekonomi@zenithkampsport.se
                  </a>.
                </span>
              </CardDescription>
            </CardHeader>
            <CardContent className='p-6'>
              <form className='flex flex-col gap-5' onSubmit={form.handleSubmit(onSubmit, onError)}>
                {/* Name Field */}
                <NameField form={form} />

                {/* Personnumber field */}
                <PersonNumberField handlePersonNumber={handlePersonNumber} form={form} />

                {/* Guardian fields */}
                {form.watch('personnumber').length > 9 && needsGuardian && (
                  <>
                    <GuardianNameField form={form} />
                    <GuardianTelephoneField form={form} />
                  </>
                )}

                {/* Email address field */}
                <EmailAdressField form={form} />

                {/* Telephone field */}
                <TelephoneField form={form} />

                {/* Address field */}
                <AddressField form={form} />

                {/* Postal code field */}
                <PostalCodeField form={form} />

                {/* Gender field */}
                <GenderField form={form} needsGuardian={needsGuardian} />

                {/* Sports field */}
                <SportsField
                  form={form}
                  sports={form.watch('gender') === 'man' ? listOfSports.men : listOfSports.women}
                  needsGuardian={needsGuardian}
                />

                {/* Training Frequency */}
                <TrainingFrequencyField form={form} />

                {/* FriendReferal Checkbox */}
                <HasDiscountCode form={form} setHasDiscountCode={setHasDiscountCode} />
                {/* FriendReferal Field */}
                {hasDiscountCode && <DiscountCodeField form={form} />}

                {/* HasDisease checkbox */}
                <HasDiseaseCheckbox
                  hasDiseases={hasDiseases}
                  setHasDiseases={(checked) => setHasDiseases(checked)}
                />
                {/* Disease field */}
                {hasDiseases && <DiseaseField form={form} />}

                {/* Comments field */}
                <CommentsCheckbox hasComments={hasComments} setHasComments={setHasComments} />
                {hasComments && <CommentsForm form={form} />}

                {/* Conditions field */}
                <ConditionsField form={form}/>

                <CardFooter className='flex justify-end p-6'>
                  <Button
                    disabled={!isDirty || isSubmitting}
                    className='w-full md:w-auto bg-primary text-primary-foreground hover:bg-secondary-foreground hover:text-primary'
                    type='submit'
                  >
                    {form.formState.isSubmitting ? (
                      <>
                        <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                        Skickar..
                      </>
                    ) : (
                      'Skicka in'
                    )}
                  </Button>
                </CardFooter>
              </form>
            </CardContent>
          </Card>
        </Form>
      </div>
    </>
  );
}

export default BecomeMember;
